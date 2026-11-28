import React from 'react';
import { useGame } from '../../contexts/GameContext';
import { TerminalLayout } from '../layout/TerminalLayout';
import { StatusBar } from '../layout/StatusBar';
import { GlitchText } from '../shared/GlitchText';
import { VimEditor } from '../vim/VimEditor';

export const PlayingScreen: React.FC = () => {
  const { gameState, currentLevel } = useGame();

  return (
    <TerminalLayout showHeader={false}>
      <div className="w-full h-full flex flex-col">
        {/* Title Bar */}
        <div className="border-b-0 py-2 px-4 flex items-center justify-between bg-surface/80 backdrop-blur">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary-container">terminal</span>
            <GlitchText
              text="NEOVIM PROTOCOL: 2015"
              className="text-xl font-headline font-black"
              color="green"
            />
          </div>
          <div className="text-sm text-on-surface font-body">
            LEVEL {currentLevel?.config.id || 0} - {currentLevel?.config.episodeTitle || 'INITIALIZING'}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Briefing/Message Area */}
          {gameState.message && (
            <div className="border-b-0 p-4 bg-surface-container-high/60 backdrop-blur">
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
