import type { Task } from '../types';

interface TaskSnapshot {
  text: string[];
  cursor: { x: number; y: number };
  keys: string[];
  command?: string;
}

interface ValidationContext extends TaskSnapshot {
  buffer: string;
  line: string;
}

type Validators = {
  [K in Task['type']]: (task: Task<K>, context: ValidationContext) => boolean;
};

function endsWithKeys(keys: string[], expected: string[]): boolean {
  return expected.length > 0 && expected.length <= keys.length &&
    expected.every((key, index) => keys[keys.length - expected.length + index] === key);
}

function values(value: string | string[]): string[] {
  return Array.isArray(value) ? value : [value];
}

function onTarget(value: string, context: ValidationContext): boolean {
  const start = context.line.lastIndexOf(value, context.cursor.x);
  return value.length > 0 && start >= 0 && context.cursor.x < start + value.length;
}

function matchesSequenceTarget(target: Task<'verify_key_sequence'>['target'], context: ValidationContext): boolean {
  if (!target) return true;
  if (target.kind === 'line') return context.line === target.text;
  return values(target.value).some(value => onTarget(value, context));
}

const validators: Validators = {
  contains: (task, context) => {
    const expected = values(task.value);
    return expected.length > 0 && expected.every(value => context.buffer.includes(value));
  },
  missing: (task, context) => {
    const expected = values(task.value);
    return expected.length > 0 && expected.every(value => !context.buffer.includes(value));
  },
  cursor_on: (task, context) => values(task.value).some(value => onTarget(value, context)),
  run_command: (task, context) => values(task.value).some(value =>
    value.startsWith(':') || value.startsWith('Ctrl-')
      ? context.command === value
      : endsWithKeys(context.keys, Array.from(value))),
  command_and_cursor_on: (task, context) =>
    values(task.command).includes(context.command) &&
    values(task.value).some(value => onTarget(value, context)),
  verify_key_sequence: (task, context) =>
    endsWithKeys(context.keys, task.expectedKeySequence) && matchesSequenceTarget(task.target, context),
};

function matchesObjective<K extends Task['type']>(task: Task<K>, context: ValidationContext): boolean {
  return validators[task.type](task, context);
}

export function validateTasks(tasks: Task[], snapshot: TaskSnapshot): Task[] {
  const context = {
    ...snapshot,
    buffer: snapshot.text.join('\n'),
    line: snapshot.text[snapshot.cursor.y] ?? '',
  };
  let changed = false;
  const next = tasks.slice();
  for (let index = 0; index < next.length; index++) {
    const task = next[index];
    if (task.completed) continue;
    if (!matchesObjective(task, context)) break;
    next[index] = { ...task, completed: true };
    changed = true;
  }
  return changed ? next : tasks;
}
