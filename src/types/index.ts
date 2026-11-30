import type React from 'react';

export const VimMode = {
  NORMAL: 'NORMAL',
  INSERT: 'INSERT',
  VISUAL: 'VISUAL',
  VISUAL_LINE: 'VISUAL_LINE',
  COMMAND: 'COMMAND',
} as const;

export type VimMode = keyof typeof VimMode;

export type GuidedEdit = 'dd' | 'r' | 'x';

interface GuideActionStep {
  commands: string[];
  hint: string;
}

export interface GuideAction {
  id: string;
  description: string;
  steps: GuideActionStep[];
  message: string;
  observed: string;
}

interface Cursor {
  x: number;
  y: number;
}

export interface MissionConfig {
  id: number;
  chapter: number;
  chapterTitle: string;
  filename: string; // e.g. "syslog.conf"
  objective: string;
  newKeys: string[];
  mechanics: string[];
  targetFile?: string; // For :e command mechanic
  guidedEdit?: GuidedEdit;
  guideActions?: GuideAction[];
  timeLimit?: number; // Seconds (Chapter 2)
  maxKeystrokes?: number; // Count (Chapter 3)
}

type TaskValues = string | string[];

type SequenceTarget =
  | { kind: 'cursor'; value: TaskValues }
  | { kind: 'line'; text: string };

type TaskPayloads = {
  contains: { value: TaskValues };
  missing: { value: TaskValues };
  cursor_on: { value: TaskValues };
  run_command: { value: TaskValues };
  command_and_cursor_on: { value: TaskValues; command: TaskValues };
  verify_key_sequence: { expectedKeySequence: string[]; target?: SequenceTarget };
};

type TaskDefinition<K extends keyof TaskPayloads = keyof TaskPayloads> = {
  [P in K]: {
    type: P;
    description: string;
    loreFragment?: string;
    keyHint?: string;
    requiresNormalMode?: boolean;
  } & TaskPayloads[P];
}[K];

export type Task<K extends keyof TaskPayloads = keyof TaskPayloads> =
  TaskDefinition<K> & { completed: boolean };

export interface Mission extends Omit<StaticMissionContent, 'tasks'> {
  id: number;
  config: MissionConfig;
  tasks: Task[];
  observed?: string[];
}

interface GuideStep {
  description: string;
  keyHint?: string;
  completed: boolean;
}

export interface DraftOutcome {
  ready: boolean;
  feedback: string;
  steps: GuideStep[];
}

export interface CaseFileEntry {
  missionId: number;
  objective: string;
  evidence: string[];
  lead?: string;
}

export interface EditorSession {
  attemptId: number;
  missionId: number;
  files: { saved: Record<string, string>; buffers: Record<string, string> };
  mainFile: string;
  mainText: string;
  splitFile: string | null;
  splitText: string | null;
  keys: string[];
  observed: string[];
  guideProgress: Record<string, number>;
  draft: DraftOutcome | null;
  outcome: DraftOutcome | null;
  tasks: Task[];
}

export interface StaticMissionContent {
  briefing: string;
  initialText: string[];
  inspectDraft?: (text: string) => DraftOutcome;
  files?: Record<string, string>;
  targetText: string[];
  loreReveal: string;
  hints: string[];
  tasks: TaskDefinition[];
}

export interface MissionMessageData {
  classification: string;
  explanation: string;
  recovery?: string;
}

export interface GameState {
  attemptId: number;
  currentMissionIndex: number;
  mode: VimMode;
  cursor: Cursor;
  message: string | MissionMessageData;
  status: 'LANDING' | 'BOOT' | 'BRIEFING' | 'PLAYING' | 'SUCCESS' | 'GAMEOVER' | 'CHAPTER_COMPLETE';
  timeLeft: number | null;
  keystrokeCount: number;
}

export interface GameContextType {
  gameState: GameState;
  setGameState: React.Dispatch<React.SetStateAction<GameState>>;
  currentMission: Mission | null;
  setCurrentMission: React.Dispatch<React.SetStateAction<Mission | null>>;
  editorSession: EditorSession | null;
  setEditorSession: React.Dispatch<React.SetStateAction<EditorSession | null>>;
  caseFile: CaseFileEntry[];
  loadMission: (index: number, startUntimed?: boolean) => void;
}
