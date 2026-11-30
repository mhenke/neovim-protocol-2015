import React, { createContext, useContext, useState, useEffect } from 'react';
import type { CaseFileEntry, EditorSession, GameState, Mission, GameContextType } from '../types';
import { fileMission } from '../utils/caseFile';
import { createInitialGameState, resolveMissionLoad } from '../utils/missions';
import { loadSession, saveSession } from '../utils/sessionStorage';
import { parseUrlParams, buildMissionUrl } from '../utils/urlParams';

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const urlParams = React.useMemo(parseUrlParams, []);
  const savedSession = React.useMemo(loadSession, []);
  const [gameState, setGameState] = useState<GameState>(() => {
    // Root URL (no mission param) → always start fresh
    if (urlParams.missionIndex === null) {
      return createInitialGameState();
    }
    // URL has a mission → restore saved session only if it matches that mission
    const savedMatches = savedSession && savedSession.gameState.currentMissionIndex === urlParams.missionIndex;
    if (savedMatches && savedSession) {
      return savedSession.gameState;
    }
    const result = resolveMissionLoad(urlParams.missionIndex, urlParams.skipIntro);
    if (result.kind === 'ready') {
      return result.state;
    }
    return createInitialGameState();
  });
  const [editorSession, setEditorSession] = useState<EditorSession | null>(() => {
    if (urlParams.missionIndex === null) return null; // root → fresh
    const savedMatches = savedSession && savedSession.gameState.currentMissionIndex === urlParams.missionIndex;
    return savedMatches ? (savedSession?.editor ?? null) : null;
  });
  const [caseFile, setCaseFile] = useState<CaseFileEntry[]>(() => {
    if (urlParams.missionIndex === null) return []; // root → fresh
    const savedMatches = savedSession && savedSession.gameState.currentMissionIndex === urlParams.missionIndex;
    return savedMatches ? (savedSession?.caseFile ?? []) : [];
  });
  const filedAttempt = React.useRef<number | null>(null);

  const [currentMission, setCurrentMission] = useState<Mission | null>(() => {
    const targetIndex = urlParams.missionIndex;
    if (targetIndex === null) return null;
    const result = resolveMissionLoad(targetIndex);
    if (result.kind !== 'ready') return null;
    const saved = savedSession?.mission;
    const savedMatches = savedSession && savedSession.gameState.currentMissionIndex === targetIndex;
    let mission = (savedMatches && saved)
      ? { ...result.mission, tasks: saved.tasks, observed: saved.observed }
      : result.mission;
    // Apply URL task overrides
    if (urlParams.tasks && mission.tasks.length > 0) {
      const completedIds = urlParams.tasks === 'all'
        ? mission.tasks.map((_, i) => String(i + 1))
        : urlParams.tasks.split(',').map(s => s.trim());
      mission = {
        ...mission,
        tasks: mission.tasks.map((t, i) => ({
          ...t,
          completed: completedIds.includes(String(i + 1)) || completedIds.includes(t.description),
        })),
      };
    }
    if (urlParams.startAtTask && urlParams.startAtTask > 0 && mission.tasks.length > 0) {
      const idx = urlParams.startAtTask - 1;
      mission = {
        ...mission,
        tasks: mission.tasks.map((t, i) => ({
          ...t,
          completed: i < idx,
        })),
      };
    }
    return mission;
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
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', buildMissionUrl(index));
    }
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
