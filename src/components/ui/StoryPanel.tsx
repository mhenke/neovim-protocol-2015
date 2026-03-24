import React from 'react';

interface StoryPanelProps {
  children: React.ReactNode;
  className?: string;
}

export const StoryPanel: React.FC<StoryPanelProps> = ({ 
  children, 
  className = '' 
}) => {
  return (
    <div className={`bg-gray-900 bg-opacity-80 border border-green-500 rounded-lg p-6 backdrop-blur-sm ${className}`}>
      <div className="relative">
        {children}
      </div>
    </div>
  );
};

export default StoryPanel;