import { CURRICULUM } from '../data/constants.ts';
import { STATIC_LEVELS } from '../data/constants_static.ts';
import { VimMode, type GameState, type Level } from '../types/index.ts';

type LevelLoadResult =
  | { kind: 'complete' | 'unavailable'; message: string }
  | { kind: 'ready'; level: Level; state: GameState };

export function createInitialGameState(): GameState {
  return {
    attemptId: 0,
    currentLevelIndex: 0,
    mode: VimMode.NORMAL,
    cursor: { x: 0, y: 0 },
    message: '',
    status: 'LANDING',
    timeLeft: null,
    keystrokeCount: 0,
  };
}

export function resolveLevelLoad(index: number, startUntimed = false): LevelLoadResult {
  if (index >= CURRICULUM.length) {
    return { kind: 'complete', message: 'SYSTEM RESTORED' };
  }
  const config = CURRICULUM[index];
  const content = config && STATIC_LEVELS[config.id];
  if (!config || !content) {
    return { kind: 'unavailable', message: `LEVEL ${index + 1} UNAVAILABLE` };
  }
  const level: Level = {
    id: config.id,
    config,
    ...content,
    tasks: content.tasks.map(task => ({ ...task, completed: false })),
  };
  return {
    kind: 'ready',
    level,
    state: {
      ...createInitialGameState(),
      currentLevelIndex: index,
      status: startUntimed ? 'PLAYING' : 'BRIEFING',
      timeLeft: startUntimed ? null : config.timeLimit ?? null,
    },
  };
}
