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

type TaskValidator = (task: Task, context: ValidationContext) => boolean;

function endsWithKeys(keys: string[], expected: string[]): boolean {
  return expected.length > 0 && expected.length <= keys.length &&
    expected.every((key, index) => keys[keys.length - expected.length + index] === key);
}

function values(task: Task): string[] {
  return task.value === undefined ? [] : Array.isArray(task.value) ? task.value : [task.value];
}

function onTarget(value: string, context: ValidationContext): boolean {
  const start = context.line.lastIndexOf(value, context.cursor.x);
  return value.length > 0 && start >= 0 && context.cursor.x < start + value.length;
}

const validators: Record<Task['type'], TaskValidator> = {
  contains: (task, context) => {
    const expected = values(task);
    return expected.length > 0 && expected.every(value => context.buffer.includes(value));
  },
  missing: (task, context) => {
    const expected = values(task);
    return expected.length > 0 && expected.every(value => !context.buffer.includes(value));
  },
  cursor_on: (task, context) => values(task).some(value => onTarget(value, context)),
  run_command: (task, context) => values(task).some(value =>
    value.startsWith(':') || value.startsWith('Ctrl-')
      ? context.command === value
      : endsWithKeys(context.keys, Array.from(value))),
  command_and_cursor_on: (task, context) =>
    (Array.isArray(task.command) ? task.command : [task.command]).includes(context.command) &&
    values(task).some(value => onTarget(value, context)),
  verify_key_sequence: (task, context) => {
    const expected = values(task);
    return endsWithKeys(context.keys, task.expectedKeySequence ?? []) &&
      (expected.length === 0 || expected.some(value => onTarget(value, context)));
  },
};

export function validateTasks(tasks: Task[], snapshot: TaskSnapshot): Task[] {
  const context = {
    ...snapshot,
    buffer: snapshot.text.join('\n'),
    line: snapshot.text[snapshot.cursor.y] ?? '',
  };
  return tasks.map(task => task.completed
    ? task
    : validators[task.type](task, context) ? { ...task, completed: true } : task);
}
