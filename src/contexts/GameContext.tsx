import React, { createContext, useContext, useState, useEffect } from 'react';
import type { GameState, Level, GameContextType } from '../types';
import { createInitialGameState, resolveLevelLoad } from '../utils/levels';

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [gameState, setGameState] = useState<GameState>(createInitialGameState);

  const [currentLevel, setCurrentLevel] = useState<Level | null>(null);

  const timerRunning = gameState.status === 'PLAYING' && gameState.timeLeft !== null;
  useEffect(() => {
    if (!timerRunning) return;
    const timer = window.setInterval(() => {
      setGameState(prev => {
        if (prev.status !== 'PLAYING' || prev.timeLeft === null) return prev;
        if (prev.timeLeft <= 1) {
          return { ...prev, timeLeft: 0, status: 'GAMEOVER', message: 'CONNECTION TIMEOUT' };
        }
        return { ...prev, timeLeft: prev.timeLeft - 1 };
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [timerRunning]);

  const loadLevel = (index: number, startUntimed = false) => {
    const result = resolveLevelLoad(index, startUntimed);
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
    setGameState(state);
  };

  const contextValue = {
    gameState,
    setGameState,
    currentLevel,
    setCurrentLevel,
    loadLevel,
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