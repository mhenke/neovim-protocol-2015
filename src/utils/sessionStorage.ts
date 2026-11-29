import { CURRICULUM } from '../data/constants.ts';
import { VimMode, type EditorSession, type GameState, type Task } from '../types/index.ts';

const SESSION_KEY = 'neovim-protocol-2015-session-v1';
const STATUSES = new Set(['LANDING', 'BOOT', 'BRIEFING', 'PLAYING', 'SUCCESS', 'GAMEOVER', 'EPISODE_COMPLETE']);
const MODES = new Set<string>(Object.values(VimMode));

interface SavedLevel {
  id: number;
  tasks: Task[];
  observed?: string[];
}

interface StoredSession {
  version: 1;
  gameState: GameState;
  level: SavedLevel | null;
  editor: EditorSession | null;
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const isStringMap = (value: unknown): value is Record<string, string> =>
  isRecord(value) && Object.values(value).every(item => typeof item === 'string');

const isStringArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every(item => typeof item === 'string');

const isTask = (value: unknown): value is Task =>
  isRecord(value) && typeof value.type === 'string' && typeof value.description === 'string' && typeof value.completed === 'boolean';

const isDraftOutcome = (value: unknown): value is EditorSession['draft'] =>
  value === null || (isRecord(value)
    && typeof value.ready === 'boolean'
    && typeof value.feedback === 'string'
    && Array.isArray(value.steps));

const isGameState = (value: unknown): value is GameState => {
  if (!isRecord(value)) return false;
  const cursor = value.cursor;
  return Number.isSafeInteger(value.attemptId)
    && Number.isSafeInteger(value.currentLevelIndex)
    && (value.currentLevelIndex as number) >= 0
    && (value.currentLevelIndex as number) <= CURRICULUM.length
    && MODES.has(String(value.mode))
    && STATUSES.has(String(value.status))
    && isRecord(cursor)
    && typeof cursor.x === 'number'
    && typeof cursor.y === 'number'
    && typeof value.message === 'string'
    && (value.timeLeft === null || typeof value.timeLeft === 'number')
    && typeof value.keystrokeCount === 'number';
};

const isEditorSession = (value: unknown): value is EditorSession => {
  if (!isRecord(value) || !isRecord(value.files)) return false;
  return Number.isSafeInteger(value.attemptId)
    && Number.isSafeInteger(value.levelId)
    && isStringMap(value.files.saved)
    && isStringMap(value.files.buffers)
    && typeof value.mainFile === 'string'
    && typeof value.mainText === 'string'
    && (value.splitFile === null || typeof value.splitFile === 'string')
    && (value.splitText === null || typeof value.splitText === 'string')
    && isStringArray(value.keys)
    && isStringArray(value.observed)
    && isRecord(value.guideProgress)
    && Object.values(value.guideProgress).every(step => Number.isSafeInteger(step))
    && isDraftOutcome(value.draft)
    && isDraftOutcome(value.outcome)
    && Array.isArray(value.tasks)
    && value.tasks.every(isTask);
};

const isStoredSession = (value: unknown): value is StoredSession => {
  if (!isRecord(value) || value.version !== 1 || !isGameState(value.gameState)) return false;
  const { level, editor, gameState } = value;
  if (level === null) return editor === null;
  if (!isRecord(level) || !Number.isSafeInteger(level.id)
    || !Array.isArray(level.tasks) || !level.tasks.every(isTask)
    || (level.observed !== undefined && !isStringArray(level.observed))) return false;
  const config = CURRICULUM[gameState.currentLevelIndex];
  return (editor === null || (isEditorSession(editor)
    && editor.attemptId === gameState.attemptId
    && editor.levelId === level.id))
    && (!config || editor === null || (isEditorSession(editor) && editor.levelId === config.id));
};

export function loadSession(): StoredSession | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const saved: unknown = JSON.parse(raw);
    return isStoredSession(saved) ? saved : null;
  } catch {
    return null;
  }
}

export function saveSession(session: StoredSession): void {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch {
    // Storage can be blocked; gameplay continues in memory.
  }
}
