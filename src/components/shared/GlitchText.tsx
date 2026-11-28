import React from 'react';

interface GlitchTextProps {
  text: string;
  className?: string;
  color?: 'red' | 'blue' | 'green' | 'white';
}

export const GlitchText: React.FC<GlitchTextProps> = ({ 
  text, 
  className = '',
  color = 'white' 
}) => {
  // Map color options to design system colors
  const colorClasses = {
    red: 'text-error',      // Red glitch effect color
    blue: 'text-tertiary-container',     // Blue glitch effect color
    green: 'text-primary-container',    // Green from design system primary
    white: 'text-on-background',    // White from design system on-background
  };

  return (
    <div className={`relative inline-block ${className}`}>
      <div className={`${colorClasses[color]} font-headline font-bold tracking-widest`}>
        {text}
      </div>
      <div 
        aria-hidden="true"
        className={`absolute top-0 left-0 ${colorClasses[color]} font-headline font-bold tracking-widest opacity-70`}
        style={{
          clipPath: 'polygon(0 0, 100% 0, 100% 45%, 0 45%)',
          animation: 'glitch 2.5s infinite',
        }}
      >
        {text}
      </div>
      <div 
        aria-hidden="true"
        className={`absolute top-0 left-0 ${colorClasses[color]} font-headline font-bold tracking-widest opacity-70`}
        style={{
          clipPath: 'polygon(0 55%, 100% 55%, 100% 100%, 0 100%)',
          animation: 'glitch-2 2.5s infinite',
        }}
      >
        {text}
      </div>
    </div>
  );
};