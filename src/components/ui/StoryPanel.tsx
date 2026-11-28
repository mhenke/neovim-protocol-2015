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
    <div className={`bg-surface-container-high p-4 sm:p-6 ${className}`}>
      <div className="relative">
        {children}
      </div>
    </div>
  );
};
