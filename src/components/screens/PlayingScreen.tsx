import React from 'react';
import { useGame } from '../../contexts/GameContext';
import { TerminalLayout } from '../layout/TerminalLayout';
import { StatusBar } from '../layout/StatusBar';
import { GlitchText } from '../ui/GlitchText';
import { VimEditor } from '../vim/VimEditor';

export const PlayingScreen: React.FC = () => {
  const { currentMission } = useGame();

  return (
    <TerminalLayout variant="editor" footer={<StatusBar />}>
      <header className="flex flex-wrap items-center justify-between gap-x-4 px-3 py-1 sm:py-2">
        <div className="flex min-w-0 items-center gap-2">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-5 shrink-0 text-primary-container">
            <path d="m4 6 5 5-5 5m7 0h8" />
          </svg>
          <GlitchText as="h1" text="NEOVIM PROTOCOL: 2015" className="text-sm sm:text-xl" color="green" />
        </div>
        <p className="text-xs text-on-surface sm:text-sm">
          {currentMission?.config.chapterTitle} · Mission {currentMission?.config.id}
        </p>
      </header>

      <VimEditor />
    </TerminalLayout>
  );
};
