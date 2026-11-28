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
    <div className={`bg-surface-container-high/60 rounded-none p-6 backdrop-blur ${className}`}>
      <div className="relative">
        {children}
      </div>
    </div>
  );
};
