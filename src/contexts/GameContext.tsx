import React, { createContext, useContext, useState, useEffect } from 'react';
import type { GameState, Level, NarrativeState, GameContextType } from '../types';
import { createInitialGameState, resolveLevelLoad } from '../utils/levels';

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [gameState, setGameState] = useState<GameState>(createInitialGameState);

  const [currentLevel, setCurrentLevel] = useState<Level | null>(null);
  const [narrativeState, setNarrativeState] = useState<NarrativeState>({
    currentEpisode: null,
    storyBeatsCompleted: [],
    eventsDiscovered: [],
    charactersMet: [],
    loreFragments: [],
    narrativeFlags: {}
  });

  useEffect(() => {
    if (gameState.status !== 'PLAYING') return;
    const timer = window.setInterval(() => {
      setGameState(prev => {
        if (prev.timeLeft === null) return prev;
        if (prev.timeLeft <= 1) {
          return { ...prev, timeLeft: 0, status: 'GAMEOVER', message: 'CONNECTION TIMEOUT' };
        }
        return { ...prev, timeLeft: prev.timeLeft - 1 };
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [gameState.status]);

  const loadLevel = (index: number) => {
    const result = resolveLevelLoad(index, gameState.status);
    if (result.kind !== 'ready') {
      setGameState(previous => ({
        ...previous,
        status: result.kind === 'complete' ? 'EPISODE_COMPLETE' : 'GAMEOVER',
        message: result.message,
      }));
      return;
    }
    const { level, state } = result;
    setCurrentLevel(level);
    if (state.status === 'EPISODE_INTRO') {
      setNarrativeState(previous => ({ ...previous, currentEpisode: level.config.episode }));
    }
    setGameState(state);
  };

  const contextValue = {
    gameState,
    setGameState,
    currentLevel,
    setCurrentLevel,
    loadLevel,
    narrativeState,
  };

  return (
    <GameContext.Provider value={contextValue}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};