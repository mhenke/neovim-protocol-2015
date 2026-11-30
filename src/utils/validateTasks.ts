import type { Text } from '@codemirror/state';
import type { Task, VimMode } from '../types';

interface TaskSnapshot {
  doc: Text;
  cursor: { x: number; y: number };
  mode: VimMode;
  keys: string[];
  command?: string;
}

interface ValidationContext extends TaskSnapshot {
  buffer?: string;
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

function bufferContains(context: ValidationContext, value: string): boolean {
  return (context.buffer ??= context.doc.toString()).includes(value);
}

const validators: Validators = {
  contains: (task, context) => {
    const expected = values(task.value);
    return expected.length > 0 && expected.every(value => bufferContains(context, value));
  },
  missing: (task, context) => {
    const expected = values(task.value);
    return expected.length > 0 && expected.every(value => !bufferContains(context, value));
  },
  cursor_on: (task, context) => values(task.value).some(value => onTarget(value, context)),
  run_command: (task, context) => values(task.value).some(value =>
    value.startsWith(':') || value.startsWith('Ctrl-')
      ? context.command === value
      : endsWithKeys(context.keys, Array.from(value))),
  command_and_cursor_on: (task, context) =>
    context.command !== undefined && values(task.command).includes(context.command) &&
    values(task.value).some(value => onTarget(value, context)),
  verify_key_sequence: (task, context) =>
    endsWithKeys(context.keys, task.expectedKeySequence) && matchesSequenceTarget(task.target, context),
};

function matchesObjective<K extends Task['type']>(task: Task<K>, context: ValidationContext): boolean {
  return (!task.requiresNormalMode || context.mode === 'NORMAL') && validators[task.type](task, context);
}

export function validateTasks(tasks: Task[], snapshot: TaskSnapshot): Task[] {
  const firstIncomplete = tasks.findIndex(task => !task.completed);
  if (firstIncomplete === -1) return tasks;
  const row = snapshot.cursor.y + 1;
  const context: ValidationContext = {
    ...snapshot,
    line: row >= 1 && row <= snapshot.doc.lines ? snapshot.doc.line(row).text : '',
  };
  let next = tasks;
  for (let index = firstIncomplete; index < tasks.length; index++) {
    const task = tasks[index];
    if (task.completed) continue;
    if (!matchesObjective(task, context)) break;
    if (next === tasks) next = tasks.slice();
    next[index] = { ...task, completed: true };
  }
  return next;
}
