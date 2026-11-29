import { CURRICULUM } from '../data/constants.ts';
import { STATIC_MISSIONS } from '../data/constants_static.ts';
import { VimMode, type GameState, type Mission } from '../types/index.ts';

type MissionLoadResult =
  | { kind: 'complete' | 'unavailable'; message: string }
  | { kind: 'ready'; mission: Mission; state: GameState };

export function createInitialGameState(): GameState {
  return {
    attemptId: 0,
    currentMissionIndex: 0,
    mode: VimMode.NORMAL,
    cursor: { x: 0, y: 0 },
    message: '',
    status: 'LANDING',
    timeLeft: null,
    keystrokeCount: 0,
  };
}

export function resolveMissionLoad(index: number, startUntimed = false): MissionLoadResult {
  if (index >= CURRICULUM.length) {
    return { kind: 'complete', message: 'SYSTEM RESTORED' };
  }
  const config = CURRICULUM[index];
  const content = config && STATIC_MISSIONS[config.id];
  if (!config || !content) {
    return { kind: 'unavailable', message: `MISSION ${index + 1} UNAVAILABLE` };
  }
  const mission: Mission = {
    id: config.id,
    config,
    ...content,
    tasks: content.tasks.map(task => ({ ...task, completed: false })),
  };
  return {
    kind: 'ready',
    mission,
    state: {
      ...createInitialGameState(),
      currentMissionIndex: index,
      status: startUntimed ? 'PLAYING' : 'BRIEFING',
      timeLeft: startUntimed ? null : config.timeLimit ?? null,
    },
  };
}
