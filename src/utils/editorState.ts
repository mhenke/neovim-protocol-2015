import type { EditorView } from '@codemirror/view';
import type { Text } from '@codemirror/state';
import type { Pos } from '@replit/codemirror-vim';
import type { DraftOutcome, GameState, GuidedEdit, Task, VimMode } from '../types';

interface EditorSnapshot {
  doc: Text;
  cursor: { x: number; y: number };
}

interface VimState {
  insertMode?: boolean;
  visualMode?: boolean;
  visualLine?: boolean;
}

type KeyEvent = Pick<KeyboardEvent, 'key' | 'ctrlKey' | 'metaKey' | 'altKey'>;

const INCOMPLETE_WRITE = 'Draft saved.';

export function isWindowCommand(event: KeyEvent, insert: boolean, dialog: boolean): boolean {
  return !insert && !dialog && event.ctrlKey && event.key.toLowerCase() === 'w';
}

export function recordNormalKey(keys: string[], event: KeyEvent, insert: boolean, dialog: boolean): void {
  if (insert || dialog || event.metaKey || event.altKey) return;
  keys.push(event.ctrlKey ? `Ctrl-${event.key.toLowerCase()}` : event.key);
  if (keys.length > 100) keys.shift();
}

export function getEditorSnapshot(view: Pick<EditorView, 'state'>, visualHead?: Pos): EditorSnapshot {
  const { doc, selection } = view.state;
  if (visualHead) return { doc, cursor: { x: visualHead.ch, y: visualHead.line } };
  const position = selection.main.head;
  const line = doc.lineAt(position);
  return {
    doc,
    cursor: { x: position - line.from, y: line.number - 1 },
  };
}

export function getVimModeName(dialog: boolean, vimState?: VimState): keyof typeof VimMode {
  if (dialog) return 'COMMAND';
  if (vimState?.insertMode) return 'INSERT';
  if (vimState?.visualMode) return vimState.visualLine ? 'VISUAL_LINE' : 'VISUAL';
  return 'NORMAL';
}

export function recordKeystroke(previous: GameState, maximum?: number): GameState {
  const keystrokeCount = previous.keystrokeCount + 1;
  return maximum !== undefined && keystrokeCount > maximum
    ? { ...previous, keystrokeCount, status: 'GAMEOVER', message: 'KEYSTROKE LIMIT EXCEEDED' }
    : { ...previous, keystrokeCount };
}

export function updateGameState(
  previous: GameState,
  cursor: EditorSnapshot['cursor'],
  mode: VimMode,
  command: string | undefined,
  nextObjective: string | undefined,
  objectiveAdvanced: boolean,
): GameState {
  if (previous.status !== 'PLAYING') return previous;
  if (command === ':w') {
    return nextObjective === undefined
      ? { ...previous, cursor, mode, status: 'SUCCESS', message: '' }
      : { ...previous, cursor, mode, message: `${INCOMPLETE_WRITE} ${nextObjective}` };
  }
  const message = objectiveAdvanced && typeof previous.message === 'string' && previous.message.startsWith(INCOMPLETE_WRITE) ? '' : previous.message;
  return { ...previous, cursor, mode, message };
}

export function missingEditFor(requiredEdit: GuidedEdit | undefined, observed: ReadonlySet<string>): string | undefined {
  if (!requiredEdit) return undefined;
  if (!observed.has(requiredEdit)) return requiredEdit;
  if (requiredEdit === 'r' && !observed.has('insert')) return 'Insert mode';
  return undefined;
}

export function nextObjectiveFor(
  command: string | undefined,
  outcome: DraftOutcome | undefined,
  tasks: Task[],
  missingEdit: string | undefined,
  missingAction: string | undefined,
): string | undefined {
  if (command !== ':w') return undefined;
  if (!outcome) return tasks.find(task => !task.completed)?.description;
  if (!outcome.ready) return 'Keep editing the current draft, then write again.';
  if (missingEdit) return `AETHELGARD: demonstrate ${missingEdit} on the designated edit before submitting.`;
  if (missingAction) return missingAction;
  return undefined;
}

export function newlyCompletedTasks(previous: Task[], next: Task[]): Task[] {
  return next.filter((task, index) => task.completed && !previous[index].completed);
}
