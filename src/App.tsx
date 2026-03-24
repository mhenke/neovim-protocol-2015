import React from 'react';
import { GameProvider } from './contexts/GameContext';
import { TerminalLayout } from './components/layout/TerminalLayout';
import { VimEditor } from './components/vim/VimEditor';
import { useGame } from './contexts/GameContext';
import { GlitchText } from './components/shared/GlitchText';
import { StatusBar } from './components/layout/StatusBar';

// Narrative components
import { GameIntro } from './components/narrative/GameIntro';
import { EpisodeIntro } from './components/narrative/EpisodeIntro';
import { LevelIntro } from './components/narrative/LevelIntro';
import { LevelComplete } from './components/narrative/LevelComplete';
import { EpisodeComplete } from './components/narrative/EpisodeComplete';
import { GameComplete } from './components/narrative/GameComplete';

const AppContent: React.FC = () => {
  const { gameState, currentLevel, loadLevel, setGameState } = useGame();
  
  // Load the first level on initial render
  React.useEffect(() => {
    loadLevel(0);
  }, []); // Empty dependency array so it only runs once

  // Handle narrative screens based on game state
  if (gameState.status === 'LANDING') {
    return (
      <GameIntro 
        onStart={() => {
          setGameState(prev => ({ ...prev, status: 'PLAYING' }));
        }} 
      />
    );
  }

  if (gameState.status === 'EPISODE_INTRO' && currentLevel) {
    // Map episodes to narrative data
    const episodeData: Record<number, any> = {
      1: {
        number: 1,
        title: "THE BREACH",
        description: "Agent 'Echo' went dark 72 hours ago. You are at the perimeter.\n\nThe system logs are fragmented, but they contain the coordinates to the R&D sector.\n\nUse basic navigation and editing tools to reconstruct the trail without tripping the perimeter alarms.",
        color: 'blue' as const
      },
      2: {
        number: 2,
        title: "THE TRACE",
        description: "You've breached R&D. The security here is adaptive. 'Watcher' daemons trace every connection.\n\nSpeed is your only defense. You must manipulate data structures instantly. Repetitive actions will get you caught.\n\nEfficiency is survival.",
        color: 'purple' as const
      },
      3: {
        number: 3,
        title: "THE CORE",
        description: "You've reached the Core. The truth is worse than we thought.\n\nEcho wasn't captured. Echo was uploaded. They are the system now.\n\nTo free them, you must operate with surgical precision. The interface provides no help here. You must know your tools.",
        color: 'yellow' as const
      }
    };

    return (
      <EpisodeIntro 
        episode={episodeData[currentLevel.config.episode] || episodeData[1]}
        onStart={() => {
          setGameState(prev => ({ ...prev, status: 'BRIEFING' }));
        }}
      />
    );
  }

  if (gameState.status === 'BRIEFING' && currentLevel) {
    const levelData = {
      number: currentLevel.config.id,
      title: currentLevel.config.episodeTitle,
      objective: currentLevel.config.objective || "Complete the mission objectives",
      skills: currentLevel.config.newKeys || []
    };

    return (
      <LevelIntro 
        level={levelData}
        onStart={() => {
          setGameState(prev => ({ ...prev, status: 'PLAYING' }));
        }}
      />
    );
  }

  if (gameState.status === 'EPISODE_COMPLETE') {
    // Check if this is the final episode
    const isFinalEpisode = currentLevel?.config.episode === 3;
    
    if (isFinalEpisode) {
      return (
        <GameComplete 
          onReplay={() => {
            // Reset game and start from beginning
            loadLevel(0);
          }}
          onMainMenu={() => {
            // Reset to landing screen
            setGameState(prev => ({ ...prev, status: 'LANDING' }));
          }}
        />
      );
    } else {
      // Episode complete screen
      const episodeCompleteData = {
        number: currentLevel?.config.episode || 1,
        title: currentLevel?.config.episodeTitle || "Episode Complete",
        summary: "Episode objectives completed successfully.",
        nextEpisodeTitle: "Next Episode"
      };

      return (
        <EpisodeComplete 
          episode={episodeCompleteData}
          onNext={() => {
            // Load next level
            if (currentLevel) {
              loadLevel(currentLevel.config.id);
            }
          }}
        />
      );
    }
  }

  return (
    <TerminalLayout>
      <div className="w-full h-full flex flex-col">
        {/* Title Bar */}
        <div className="border-b border-[#33ff00] py-2 px-4 flex items-center justify-between bg-black bg-opacity-50">
          <GlitchText 
            text="NEOVIM PROTOCOL: 2015" 
            className="text-xl" 
            color="green" 
          />
          <div className="text-sm">
            LEVEL {currentLevel?.config.id || 0} - {currentLevel?.config.episodeTitle || 'INITIALIZING'}
          </div>
        </div>
        
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Briefing/Message Area */}
          {gameState.message && (
            <div className="border-b border-[#33ff00] p-4 bg-black bg-opacity-30">
              <GlitchText text={gameState.message} color="red" />
            </div>
          )}
          
          {/* Vim Editor */}
          <div className="flex-1 overflow-hidden">
            <VimEditor className="w-full h-full" />
          </div>
        </div>
        
        {/* Status Bar */}
        <StatusBar />
      </div>
    </TerminalLayout>
  );
};

const App: React.FC = () => {
  return (
    <GameProvider>
      <AppContent />
    </GameProvider>
  );
};

export default App;