import React from 'react';
import { VimMode } from '../../types';

interface ModeIndicatorProps {
  mode: VimMode;
}

export const ModeIndicator: React.FC<ModeIndicatorProps> = ({ mode }) => {
  const modeDisplay = {
    [VimMode.NORMAL]: 'NORMAL',
    [VimMode.INSERT]: 'INSERT',
    [VimMode.VISUAL]: 'VISUAL',
    [VimMode.VISUAL_LINE]: 'VISUAL LINE',
    [VimMode.COMMAND]: 'COMMAND',
  };

  const modeColors = {
    [VimMode.NORMAL]: 'bg-primary-container text-on-primary font-label font-bold',
    [VimMode.INSERT]: 'bg-secondary-container text-on-secondary font-label font-bold',
    [VimMode.VISUAL]: 'bg-tertiary-container text-on-tertiary font-label font-bold',
    [VimMode.VISUAL_LINE]: 'bg-surface-container-highest text-on-background font-label font-bold',
    [VimMode.COMMAND]: 'bg-surface-container text-on-background font-label font-bold',
  };

  return (
    <div className="flex items-center">
      <div className={`px-2 py-1 text-xs font-bold uppercase tracking-widest rounded-none ${modeColors[mode]}`}>
        {modeDisplay[mode]}
      </div>
    </div>
  );
};

export default ModeIndicator;