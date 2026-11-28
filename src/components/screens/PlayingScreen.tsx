import React from 'react';
import { useGame } from '../../contexts/GameContext';
import { TerminalLayout } from '../layout/TerminalLayout';
import { StatusBar } from '../layout/StatusBar';
import { GlitchText } from '../shared/GlitchText';
import { VimEditor } from '../vim/VimEditor';

export const PlayingScreen: React.FC = () => {
  const { gameState, currentLevel } = useGame();

  return (
    <TerminalLayout variant="editor">
      <header className="flex flex-wrap items-center justify-between gap-x-4 px-3 py-1 sm:py-2">
        <div className="flex min-w-0 items-center gap-2">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-5 shrink-0 text-primary-container">
            <path d="m4 6 5 5-5 5m7 0h8" />
          </svg>
          <GlitchText as="h1" text="NEOVIM PROTOCOL: 2015" className="text-sm sm:text-xl" color="green" />
        </div>
        <p className="text-xs text-on-surface sm:text-sm">
          LEVEL {currentLevel?.config.id || 0} - {currentLevel?.config.episodeTitle || 'INITIALIZING'}
        </p>
      </header>

      <div
        role="status"
        aria-atomic="true"
        tabIndex={gameState.message ? 0 : undefined}
        className="max-h-[max(2.25rem,14dvh)] shrink-0 overflow-y-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[color:var(--tertiary-container)]"
      >
        {gameState.message && <p className="mission-message break-words bg-surface-container-low px-3 py-1 text-sm text-error">{gameState.message}</p>}
      </div>
      <VimEditor className="flex-1" />
      <StatusBar />
    </TerminalLayout>
  );
};
