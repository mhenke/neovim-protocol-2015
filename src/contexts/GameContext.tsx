import React, { createContext, useContext, useState, useEffect } from 'react';
import { GameState, VimMode, Level, NarrativeState } from '../types';
import { CURRICULUM } from '../../constants';
import { STATIC_LEVELS } from '../../constants_static';

// Define the context type
import { GameContextType } from '../types';

// Create the context
const GameContext = createContext<GameContextType | undefined>(undefined);

// Create a provider component
export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [gameState, setGameState] = useState<GameState>({
    currentLevelIndex: 0,
    mode: VimMode.NORMAL,
    text: [],
    cursor: { x: 0, y: 0 },
    commandBuffer: '',
    commandPrefix: undefined,
    operatorBuffer: '',
    motionBuffer: '',
    countBuffer: '',
    clipboard: null,
    clipboardType: null,
    message: '',
    status: 'LANDING',
    loreLog: [],
    activeDialog: 'NONE',
    timeLeft: null,
    keystrokeCount: 0,
    lastAction: null,
    insertBuffer: '',
    viewLayout: 'single',
    lastExecutedCommand: null,
    commandHistory: [],
  });

  const [currentLevel, setCurrentLevel] = useState<Level | null>(null);
  const [isLoading, setIsLoading] = useState(false);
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

  const loadLevel = async (index: number) => {
    if (index >= CURRICULUM.length) {
      setGameState(prev => ({ ...prev, status: 'EPISODE_COMPLETE', message: 'SYSTEM RESTORED' }));
      return;
    }

    const config = CURRICULUM[index];
    const staticLevelData = config && STATIC_LEVELS[config.id];
    if (!config || !staticLevelData) {
      setGameState(prev => ({ ...prev, status: 'GAMEOVER', message: `LEVEL ${index + 1} UNAVAILABLE` }));
      return;
    }

    setIsLoading(true);
    const isNewEpisode = index === 0
      ? gameState.status === 'LANDING' || gameState.status === 'EPISODE_COMPLETE'
      : CURRICULUM[index - 1].episode < config.episode;
    const levelData: Level = {
      id: config.id,
      config,
      ...staticLevelData,
      tasks: staticLevelData.tasks.map(task => ({ ...task, completed: false }))
    };
    setCurrentLevel(levelData);
    if (isNewEpisode) {
      setNarrativeState(prev => ({ ...prev, currentEpisode: config.episode }));
    }
    setGameState(prev => ({
      ...prev,
      currentLevelIndex: index,
      status: isNewEpisode ? 'EPISODE_INTRO' : 'BRIEFING',
      mode: VimMode.NORMAL,
      text: [...levelData.initialText],
      cursor: { x: 0, y: 0 },
      message: '',
      commandBuffer: '',
      commandPrefix: undefined,
      operatorBuffer: '',
      motionBuffer: '',
      countBuffer: '',
      clipboard: null,
      clipboardType: null,
      activeDialog: 'NONE',
      timeLeft: config.timeLimit ?? null,
      keystrokeCount: 0,
      lastAction: null,
      insertBuffer: '',
      viewLayout: 'single',
      lastExecutedCommand: null,
      commandHistory: [],
    }));
    setIsLoading(false);
  };

  // Context value
  const contextValue = {
    gameState,
    setGameState,
    currentLevel,
    setCurrentLevel,
    isLoading,
    loadLevel,
    narrativeState,
    setNarrativeState
  };

  return (
    <GameContext.Provider value={contextValue}>
      {children}
    </GameContext.Provider>
  );
};

// Create a custom hook to use the context
export const useGame = () => {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};