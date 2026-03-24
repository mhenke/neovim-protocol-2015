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
    [VimMode.NORMAL]: 'cyberpunk-bg-primary text-[--on-primary]',
    [VimMode.INSERT]: 'cyberpunk-bg-secondary text-[--on-secondary]',
    [VimMode.VISUAL]: 'cyberpunk-bg-tertiary text-[--on-tertiary]',
    [VimMode.VISUAL_LINE]: 'cyberpunk-bg-container-highest text-[--on-background]',
    [VimMode.COMMAND]: 'cyberpunk-bg-container text-[--on-background]',
  };

  return (
    <div className="flex items-center">
      <div className={`px-2 py-1 text-xs font-bold font-mono uppercase tracking-wider ${modeColors[mode]}`}>
        {modeDisplay[mode]}
      </div>
    </div>
  );
};

export default ModeIndicator;