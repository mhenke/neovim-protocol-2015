import React from 'react';
import { useGame } from '../../contexts/GameContext';
import { VimMode } from '../../types';

interface StatusBarProps {
  className?: string;
}

export const StatusBar: React.FC<StatusBarProps> = ({ className = '' }) => {
  const { gameState } = useGame();

  const getModeDisplay = (mode: VimMode) => {
    switch (mode) {
      case VimMode.NORMAL: return '-- NORMAL --';
      case VimMode.INSERT: return '-- INSERT --';
      case VimMode.VISUAL: return '-- VISUAL --';
      case VimMode.VISUAL_LINE: return '-- VISUAL LINE --';
      case VimMode.COMMAND: return ':';
      default: return mode;
    }
  };

  const getStatusDisplay = (status: string) => {
    switch (status) {
      case 'LANDING': return 'INITIALIZING';
      case 'BOOT': return 'BOOT SEQUENCE';
      case 'EPISODE_INTRO': return 'EPISODE INTRO';
      case 'BRIEFING': return 'BRIEFING';
      case 'PLAYING': return 'OPERATIONAL';
      case 'SUCCESS': return 'MISSION COMPLETE';
      case 'GAMEOVER': return 'SYSTEM FAILURE';
      case 'EPISODE_COMPLETE': return 'EPISODE COMPLETE';
      default: return status;
    }
  };

  return (
    <div className={`border-t cyberpunk-border py-1 px-4 flex items-center justify-between text-xs cyberpunk-bg-container-lowest ${className}`}>
      <div className="flex items-center space-x-4">
        <div className="cyberpunk-text-primary font-mono">
          {getModeDisplay(gameState.mode)}
        </div>
        <div>
          LINE: {gameState.cursor.y + 1} COL: {gameState.cursor.x + 1}
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <div>
          STATUS: {getStatusDisplay(gameState.status)}
        </div>
        <div className="flex items-center">
          <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
          <span className="text-xs">NET</span>
        </div>
      </div>
    </div>
  );
};