import React, { useState, useEffect } from 'react';

interface NarrativeTextProps {
  text: string;
  speed?: number;
  className?: string;
  onComplete?: () => void;
}

export const NarrativeText: React.FC<NarrativeTextProps> = ({ 
  text, 
  speed = 30,
  className = '',
  onComplete 
}) => {
  const [displayedText, setDisplayedText] = useState('');
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + text[index]);
        setIndex(prev => prev + 1);
      }, speed);
      
      return () => clearTimeout(timeout);
    } else if (onComplete) {
      onComplete();
    }
  }, [index, text, speed, onComplete]);

  const handleSkip = () => {
    setDisplayedText(text);
    setIndex(text.length);
    if (onComplete) {
      onComplete();
    }
  };

  return (
    <div 
      className={`text-on-surface cursor-pointer ${className}`}
      onClick={handleSkip}
    >
      <p className="whitespace-pre-line font-body">{displayedText}</p>
      <span className="inline-block w-2 h-5 bg-primary-container ml-1 animate-pulse"></span>
    </div>
  );
};
