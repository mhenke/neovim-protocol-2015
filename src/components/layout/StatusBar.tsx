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
  BRIEFING: 'BRIEFING',
  PLAYING: 'OPERATIONAL',
  SUCCESS: 'MISSION COMPLETE',
  GAMEOVER: 'SYSTEM FAILURE',
  CHAPTER_COMPLETE: 'CHAPTER COMPLETE',
};

interface StatusBarProps {
  className?: string;
}

export const StatusBar: React.FC<StatusBarProps> = ({ className = '' }) => {
  const { gameState, currentMission } = useGame();
  const limit = currentMission?.config.maxKeystrokes;
  const remaining = limit === undefined ? null : Math.max(0, limit - gameState.keystrokeCount);
  const lowBudget = remaining !== null && remaining <= 5;
  const { timeLeft } = gameState;
  const lowTime = timeLeft !== null && timeLeft <= 15;

  return (
    <div className={`flex shrink-0 flex-wrap items-center justify-between gap-x-3 bg-surface-container-lowest px-3 py-1 font-mono text-xs ${className}`}>
      <div className="flex flex-wrap items-center gap-x-3">
        <div className="text-primary-container font-mono">
          {modeLabels[gameState.mode] ?? gameState.mode}
        </div>
        <div className="text-on-surface">
          LINE: {gameState.cursor.y + 1} COL: {gameState.cursor.x + 1}
        </div>
        {remaining !== null && (
          <div className={lowBudget ? 'text-secondary' : 'text-on-surface'}>
            {lowBudget ? 'LOW BUDGET · ' : ''}KEYS LEFT: {remaining}
          </div>
        )}
        <div role="status" className="sr-only">{lowBudget ? 'Keystroke budget low.' : ''}</div>
        {timeLeft !== null && (
          <div role="timer" className={`whitespace-nowrap tabular-nums ${lowTime ? 'text-secondary' : 'text-on-surface'}`}>
            {lowTime ? 'LOW TIME · ' : ''}TIME LEFT: {timeLeft}s
          </div>
        )}
        <div role="status" className="sr-only">{lowTime ? '15 seconds or less remaining.' : ''}</div>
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