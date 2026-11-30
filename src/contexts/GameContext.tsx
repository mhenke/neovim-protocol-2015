import React, { createContext, useContext, useState, useEffect } from 'react';
import type { CaseFileEntry, EditorSession, GameState, Mission, GameContextType } from '../types';
import { fileMission } from '../utils/caseFile';
import { createInitialGameState, resolveMissionLoad } from '../utils/missions';
import { loadSession, saveSession } from '../utils/sessionStorage';
import { parseUrlParams } from '../utils/urlParams';

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const urlParams = React.useMemo(parseUrlParams, []);
  const savedSession = React.useMemo(loadSession, []);
  const [gameState, setGameState] = useState<GameState>(() => {
    const base = savedSession?.gameState ?? createInitialGameState();
    if (urlParams.missionIndex !== null) {
      const result = resolveMissionLoad(urlParams.missionIndex, urlParams.skipIntro);
      if (result.kind === 'ready') {
        return { ...result.state, attemptId: base.attemptId };
      }
    }
    if (urlParams.skipIntro && base.status === 'BRIEFING') {
      return { ...base, status: 'PLAYING' as const };
    }
    return base;
  });
  const [editorSession, setEditorSession] = useState<EditorSession | null>(() => savedSession?.editor ?? null);
  const [caseFile, setCaseFile] = useState<CaseFileEntry[]>(() => savedSession?.caseFile ?? []);
  const filedAttempt = React.useRef<number | null>(null);

  const [currentMission, setCurrentMission] = useState<Mission | null>(() => {
    const targetIndex = urlParams.missionIndex !== null ? urlParams.missionIndex : savedSession?.gameState.currentMissionIndex;
    if (targetIndex === undefined || targetIndex === null) return null;
    const result = resolveMissionLoad(targetIndex);
    if (result.kind !== 'ready') return null;
    const saved = savedSession?.mission;
    if (saved && saved.id === result.mission.id && urlParams.missionIndex === null) {
      return { ...result.mission, tasks: saved.tasks, observed: saved.observed };
    }
    return result.mission;
  });

  // A Mission Submission files the evidence once per attempt; replay replaces that Mission's entry.
  useEffect(() => {
    if (gameState.status !== 'SUCCESS' || !currentMission || filedAttempt.current === gameState.attemptId) return;
    filedAttempt.current = gameState.attemptId;
    setCaseFile(previous => fileMission(previous, currentMission));
  }, [gameState.status, gameState.attemptId, currentMission]);

  useEffect(() => {
    saveSession({
      version: 1,
      gameState,
      mission: currentMission ? {
        id: currentMission.id,
        tasks: currentMission.tasks,
        observed: currentMission.observed,
      } : null,
      editor: editorSession,
      caseFile,
    });
  }, [gameState, currentMission, editorSession, caseFile]);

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

  const loadMission = (index: number, startUntimed = false) => {
    setEditorSession(null);
    const result = resolveMissionLoad(index, startUntimed);
    if (result.kind !== 'ready') {
      setGameState(previous => ({
        ...previous,
        status: result.kind === 'complete' ? 'CHAPTER_COMPLETE' : 'GAMEOVER',
        message: result.message,
      }));
      return;
    }
    const { mission, state } = result;
    setCurrentMission(mission);
    setGameState(previous => ({ ...state, attemptId: previous.attemptId + 1 }));
  };

  const contextValue = {
    gameState,
    setGameState,
    currentMission,
    setCurrentMission,
    editorSession,
    setEditorSession,
    caseFile,
    loadMission,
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
