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
    [VimMode.NORMAL]: 'bg-green-600',
    [VimMode.INSERT]: 'bg-blue-600',
    [VimMode.VISUAL]: 'bg-purple-600',
    [VimMode.VISUAL_LINE]: 'bg-purple-800',
    [VimMode.COMMAND]: 'bg-yellow-600',
  };

  return (
    <div className="flex items-center">
      <div className={`px-2 py-1 text-xs font-bold ${modeColors[mode]} text-white`}>
        {modeDisplay[mode]}
      </div>
    </div>
  );
};

export default ModeIndicator;