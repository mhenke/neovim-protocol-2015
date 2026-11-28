import React from 'react';
import { useGame } from '../../contexts/GameContext';
import { VimMode, type GameState } from '../../types';

const modeLabels: Record<VimMode, string> = {
  [VimMode.NORMAL]: '-- NORMAL --',
  [VimMode.INSERT]: '-- INSERT --',
  [VimMode.VISUAL]: '-- VISUAL --',
  [VimMode.VISUAL_LINE]: '-- VISUAL LINE --',
  [VimMode.COMMAND]: '-- COMMAND --',
};

const statusLabels: Record<GameState['status'], string> = {
  LANDING: 'INITIALIZING',
  BOOT: 'BOOT SEQUENCE',
  EPISODE_INTRO: 'EPISODE INTRO',
  BRIEFING: 'BRIEFING',
  PLAYING: 'OPERATIONAL',
  SUCCESS: 'MISSION COMPLETE',
  GAMEOVER: 'SYSTEM FAILURE',
  EPISODE_COMPLETE: 'EPISODE COMPLETE',
};

interface StatusBarProps {
  className?: string;
}

export const StatusBar: React.FC<StatusBarProps> = ({ className = '' }) => {
  const { gameState } = useGame();


  return (
    <div className={`flex shrink-0 flex-wrap items-center justify-between gap-x-3 bg-surface-container-lowest px-3 py-1 font-mono text-[10px] ${className}`}>
      <div className="flex flex-wrap items-center gap-x-3">
        <div className="text-primary-container font-mono">
          {modeLabels[gameState.mode] ?? gameState.mode}
        </div>
        <div className="text-on-surface">
          LINE: {gameState.cursor.y + 1} COL: {gameState.cursor.x + 1}
        </div>
      </div>
      <div className="hidden flex-wrap items-center gap-x-3 sm:flex">
        <div className="text-on-surface">
          STATUS: {statusLabels[gameState.status] ?? gameState.status}
        </div>
        <div className="flex items-center">
          <div className="w-2 h-2 bg-primary-container rounded-full mr-1"></div>
          <span className="text-xs font-label">NET</span>
        </div>
      </div>
    </div>
  );
};