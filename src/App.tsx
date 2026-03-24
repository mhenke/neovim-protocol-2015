import React from 'react';
import { GameProvider } from './contexts/GameContext';
import { TerminalLayout } from './components/layout/TerminalLayout';
import { VimEditor } from './components/vim/VimEditor';
import { useGame } from './contexts/GameContext';
import { GlitchText } from './components/shared/GlitchText';

const AppContent: React.FC = () => {
  const { gameState, currentLevel, loadLevel } = useGame();
  
  // Load the first level on initial render
  React.useEffect(() => {
    loadLevel(0);
  }, []); // Empty dependency array so it only runs once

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
        <div className="border-t border-[#33ff00] py-1 px-4 flex items-center justify-between text-xs bg-black bg-opacity-50">
          <div>MODE: {gameState.mode}</div>
          <div>CURSOR: {gameState.cursor.y + 1},{gameState.cursor.x + 1}</div>
          <div>STATUS: {gameState.status}</div>
        </div>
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