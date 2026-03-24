import React from 'react';
import { GameProvider } from './contexts/GameContext';
import { TerminalLayout } from './components/layout/TerminalLayout';
import { VimEditor } from './components/vim/VimEditor';
import { useGame } from './contexts/GameContext';
import { GlitchText } from './components/shared/GlitchText';
import { StatusBar } from './components/layout/StatusBar';
import { narrativeService } from './services/narrativeService';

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
    // Get episode data from narrative service
    const episodeContent = narrativeService.episodeIntro(currentLevel.config.episode);
    
    const episodeData = {
      number: currentLevel.config.episode,
      title: episodeContent.title,
      description: episodeContent.description,
      color: currentLevel.config.episode === 1 ? 'blue' as const : 
              currentLevel.config.episode === 2 ? 'purple' as const : 'yellow' as const
    };

    return (
      <EpisodeIntro 
        episode={episodeData}
        character={episodeContent.character ? {
          name: episodeContent.character.name,
          image: undefined // We don't have character images yet
        } : undefined}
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
      const episodeCompleteContent = narrativeService.episodeComplete(currentLevel?.config.episode || 1);
      
      const episodeCompleteData = {
        number: currentLevel?.config.episode || 1,
        title: episodeCompleteContent.title,
        summary: episodeCompleteContent.summary,
        nextEpisodeTitle: episodeCompleteContent.nextEpisodeTitle
      };

      return (
        <EpisodeComplete 
          episode={episodeCompleteData}
          character={episodeCompleteContent.character ? {
            name: episodeCompleteContent.character.name,
            message: episodeCompleteContent.character.message,
            image: undefined // We don't have character images yet
          } : undefined}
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