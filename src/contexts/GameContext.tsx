import React, { createContext, useContext, useState, useEffect } from 'react';
import type { EditorSession, GameState, Level, GameContextType } from '../types';
import { createInitialGameState, resolveLevelLoad } from '../utils/levels';
import { loadSession, saveSession } from '../utils/sessionStorage';

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const savedSession = React.useMemo(loadSession, []);
  const [gameState, setGameState] = useState<GameState>(() => savedSession?.gameState ?? createInitialGameState());
  const [editorSession, setEditorSession] = useState<EditorSession | null>(savedSession?.editor ?? null);

  const [currentLevel, setCurrentLevel] = useState<Level | null>(() => {
    const saved = savedSession?.level;
    if (!savedSession || !saved) return null;
    const result = resolveLevelLoad(savedSession.gameState.currentLevelIndex);
    return result.kind === 'ready' && result.level.id === saved.id
      ? { ...result.level, tasks: saved.tasks, observed: saved.observed }
      : null;
  });

  useEffect(() => {
    saveSession({
      version: 1,
      gameState,
      level: currentLevel ? {
        id: currentLevel.id,
        tasks: currentLevel.tasks,
        observed: currentLevel.observed,
      } : null,
      editor: editorSession,
    });
  }, [gameState, currentLevel, editorSession]);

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
    setEditorSession(null);
    const result = resolveLevelLoad(index, startUntimed);
    if (result.kind !== 'ready') {
      setGameState(previous => ({
        ...previous,
        status: result.kind === 'complete' ? 'CHAPTER_COMPLETE' : 'GAMEOVER',
        message: result.message,
      }));
      return;
    }
    const { level, state } = result;
    setCurrentLevel(level);
    setGameState(previous => ({ ...state, attemptId: previous.attemptId + 1 }));
  };

  const contextValue = {
    gameState,
    setGameState,
    currentLevel,
    setCurrentLevel,
    editorSession,
    setEditorSession,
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
