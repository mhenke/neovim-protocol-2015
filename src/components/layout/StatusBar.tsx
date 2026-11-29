import React from 'react';
import { useGame } from '../../contexts/GameContext';
import { statusMetrics } from '../../utils/statusMetrics';

interface StatusBarProps {
  className?: string;
}

export const StatusBar: React.FC<StatusBarProps> = ({ className = '' }) => {
  const { gameState, currentMission } = useGame();
  const status = statusMetrics(gameState, currentMission?.config.maxKeystrokes);

  return (
    <div className={`flex shrink-0 flex-wrap items-center justify-between gap-x-3 bg-surface-container-lowest px-3 py-1 font-mono text-xs ${className}`}>
      <div className="flex flex-wrap items-center gap-x-3">
        <div className="text-primary-container font-mono">
          {status.modeLabel}
        </div>
        <div className="text-on-surface">
          {status.cursor}
        </div>
        {status.keyLabel !== null && (
          <div className={status.keyTone}>
            {status.keyLabel}
          </div>
        )}
        <div role="status" className="sr-only">{status.keyAnnouncement}</div>
        {status.timeLabel !== null && (
          <div role="timer" className={`whitespace-nowrap tabular-nums ${status.timeTone}`}>
            {status.timeLabel}
          </div>
        )}
        <div role="status" className="sr-only">{status.timeAnnouncement}</div>
      </div>
      <div className="hidden flex-wrap items-center gap-x-3 sm:flex">
        <div className="text-on-surface">
          STATUS: {status.statusLabel}
        </div>
        <div className="flex items-center">
          <div className="w-2 h-2 bg-primary-container rounded-full mr-1"></div>
          <span className="text-xs font-label">NET</span>
        </div>
      </div>
    </div>
  );
};
