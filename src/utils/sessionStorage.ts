import { CURRICULUM } from '../data/constants.ts';
import { VimMode, type CaseFileEntry, type EditorSession, type GameState, type Task } from '../types/index.ts';

const SESSION_KEY = 'neovim-protocol-2015-session-v1';
const STATUSES = new Set(['LANDING', 'BOOT', 'BRIEFING', 'PLAYING', 'SUCCESS', 'GAMEOVER', 'CHAPTER_COMPLETE']);
const MODES = new Set<string>(Object.values(VimMode));

interface SavedMission {
  id: number;
  tasks: Task[];
  observed?: string[];
}

interface StoredSession {
  version: 1;
  gameState: GameState;
  mission: SavedMission | null;
  editor: EditorSession | null;
  caseFile?: CaseFileEntry[];
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const isStringMap = (value: unknown): value is Record<string, string> =>
  isRecord(value) && Object.values(value).every(item => typeof item === 'string');

const isStringArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every(item => typeof item === 'string');

const isTask = (value: unknown): value is Task =>
  isRecord(value) && typeof value.type === 'string' && typeof value.description === 'string' && typeof value.completed === 'boolean';

const isCaseFileEntry = (value: unknown): value is CaseFileEntry =>
  isRecord(value) && Number.isSafeInteger(value.missionId)
  && typeof value.objective === 'string'
  && isStringArray(value.evidence);

const isDraftOutcome = (value: unknown): value is EditorSession['draft'] =>
  value === null || (isRecord(value)
    && typeof value.ready === 'boolean'
    && typeof value.feedback === 'string'
    && Array.isArray(value.steps));

const isGameState = (value: unknown): value is GameState => {
  if (!isRecord(value)) return false;
  const cursor = value.cursor;
  return Number.isSafeInteger(value.attemptId)
    && Number.isSafeInteger(value.currentMissionIndex)
    && (value.currentMissionIndex as number) >= 0
    && (value.currentMissionIndex as number) <= CURRICULUM.length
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
    && Number.isSafeInteger(value.missionId)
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
  if (value.caseFile !== undefined
    && (!Array.isArray(value.caseFile) || !value.caseFile.every(isCaseFileEntry))) return false;
  const { mission, editor, gameState } = value;
  if (mission === null) return editor === null;
  if (!isRecord(mission) || !Number.isSafeInteger(mission.id)
    || !Array.isArray(mission.tasks) || !mission.tasks.every(isTask)
    || (mission.observed !== undefined && !isStringArray(mission.observed))) return false;
  const config = CURRICULUM[gameState.currentMissionIndex];
  return (editor === null || (isEditorSession(editor)
    && editor.attemptId === gameState.attemptId
    && editor.missionId === mission.id))
    && (!config || editor === null || (isEditorSession(editor) && editor.missionId === config.id));
};

// v1 saves used level/episode keys; keep existing resumes working after the rename.
const migrateSession = (value: unknown): unknown => {
  if (!isRecord(value)) return value;
  const gameState = isRecord(value.gameState) ? {
    ...value.gameState,
    currentMissionIndex: value.gameState.currentMissionIndex ?? value.gameState.currentLevelIndex,
    status: value.gameState.status === 'EPISODE_COMPLETE' ? 'CHAPTER_COMPLETE' : value.gameState.status,
  } : value.gameState;
  const editor = isRecord(value.editor) ? {
    ...value.editor,
    missionId: value.editor.missionId ?? value.editor.levelId,
  } : value.editor;
  return { ...value, mission: value.mission ?? value.level, gameState, editor };
};

export function loadSession(): StoredSession | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const saved = migrateSession(JSON.parse(raw) as unknown);
    if (!isRecord(saved)) return null;
    const normalized = { ...saved };
    if (!Array.isArray(saved.caseFile) || !saved.caseFile.every(isCaseFileEntry)) delete normalized.caseFile;
    return isStoredSession(normalized) ? normalized : null;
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
