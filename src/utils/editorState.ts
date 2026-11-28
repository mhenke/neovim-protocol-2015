import type { EditorView } from '@codemirror/view';
import type { Pos } from '@replit/codemirror-vim';
import type { GameState, VimMode } from '../types';

interface EditorSnapshot {
  text: string[];
  cursor: { x: number; y: number };
}

interface VimState {
  insertMode?: boolean;
  visualMode?: boolean;
  visualLine?: boolean;
}

type KeyEvent = Pick<KeyboardEvent, 'key' | 'ctrlKey' | 'metaKey' | 'altKey'>;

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
  const text = doc.toString().split('\n');
  if (visualHead) return { text, cursor: { x: visualHead.ch, y: visualHead.line } };
  const position = selection.main.head;
  const line = doc.lineAt(position);
  return {
    text,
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
  allDone: boolean,
): GameState {
  const writing = command === ':w';
  const message = writing
    ? allDone ? '' : 'OBJECTIVES INCOMPLETE — FINISH THE TASKS AND WRITE AGAIN'
    : allDone && previous.message.startsWith('OBJECTIVES INCOMPLETE') ? '' : previous.message;
  return {
    ...previous,
    cursor,
    mode,
    message,
    status: writing && allDone && previous.status === 'PLAYING' ? 'SUCCESS' : previous.status,
  };
}
