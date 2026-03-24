import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { GameState, VimMode, Level, NarrativeState } from '../types';
import { CURRICULUM } from '../../constants';
import * as STATIC_LEVELS_MOD from '../../constants_static';

// Handle different possible exports from constants_static
const STATIC_LEVELS: any = (STATIC_LEVELS_MOD as any).default || 
                           (STATIC_LEVELS_MOD as any).STATIC_LEVELS || 
                           STATIC_LEVELS_MOD as any;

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
  const hasJumpedRef = useRef(false);

  const loadLevel = async (index: number) => {
    if (index >= CURRICULUM.length) {
      setGameState(prev => ({ ...prev, status: 'EPISODE_COMPLETE', message: "SYSTEM RESTORED" }));
      return;
    }

    const config = CURRICULUM[index];
    const prevConfig = CURRICULUM[index - 1];
    
    // Logic: Only show EPISODE_INTRO if we are moving to a NEW episode AND it's not the very first level.
    const isNewEpisode = index > 0 && prevConfig && config.episode > prevConfig.episode;
    
    // Update narrative state when episode changes
    if (isNewEpisode) {
      setNarrativeState(prev => ({
        ...prev,
        currentEpisode: config.episode
      }));
    }
    
    setIsLoading(true);
    
    try {
      // Map curriculum ID to static level data. STATIC_LEVELS keys map directly to curriculum IDs.
      let staticLevelData: any = STATIC_LEVELS[config.id] || STATIC_LEVELS[config.id - 1];
      if (!staticLevelData) {
        throw new Error(`No static level data found for level ID: ${config.id}`);
      }

      const hydratedTasks: any[] = staticLevelData.tasks.map((t: any) => ({
         ...t,
         completed: false,
         ...(t.type === 'sequence' && { currentStep: 0 })
      }));

      let levelData: Level = {
        id: config.id,
        config: config,
        briefing: staticLevelData.briefing,
        initialText: staticLevelData.initialText,
        targetText: staticLevelData.targetText,
        loreReveal: staticLevelData.loreReveal,
        hints: staticLevelData.hints,
        tasks: hydratedTasks
      };

      // Safety: Ensure text is never empty to prevent crash
      if (!levelData.initialText || levelData.initialText.length === 0) {
          levelData.initialText = ["DATA_CORRUPT", "RETRY_MANUAL_OVERRIDE"];
      }

      setCurrentLevel(levelData);
      
      setGameState(prev => ({
        ...prev,
        currentLevelIndex: index,
        status: isNewEpisode ? 'EPISODE_INTRO' : 'BRIEFING',
        mode: VimMode.NORMAL,
        text: [...levelData.initialText],
        cursor: { x: 0, y: 0 },
        message: '',
        commandBuffer: '',
        operatorBuffer: '',
        motionBuffer: '',
        countBuffer: '',
        activeDialog: 'NONE',
        timeLeft: config.timeLimit || null,
        keystrokeCount: 0,
        lastAction: null,
        insertBuffer: '',
        viewLayout: 'single',
        lastExecutedCommand: null,
        commandHistory: [],
      }));

    } catch (e) {
      console.error(e);
      // Fallback to something reasonable if static data is missing
      const fallbackConfig = CURRICULUM[0];
      const fallbackLevel = STATIC_LEVELS[fallbackConfig.id];
      setCurrentLevel({
        id: fallbackConfig.id,
        config: fallbackConfig,
        ...fallbackLevel,
        tasks: fallbackLevel.tasks.map((t: any) => ({...t, completed: false}))
      });
      setGameState(prev => ({...prev, message: "CONNECTION_LOST. RETRYING LOCAL CACHE.", status: 'BRIEFING', text: fallbackLevel.initialText}));
    } finally {
      setIsLoading(false);
    }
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