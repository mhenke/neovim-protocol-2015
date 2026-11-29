import React from 'react';
import { useCrtEffects } from '../../hooks/useCrtEffects';

interface GlitchTextProps {
  text: string;
  className?: string;
  color?: 'red' | 'blue' | 'cyan' | 'green' | 'white';
  as?: 'div' | 'span' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p';
}

export const GlitchText: React.FC<GlitchTextProps> = ({ 
  text, 
  className = '',
  color = 'white',
  as: Tag = 'div',
}) => {
  const [crtEnabled] = useCrtEffects();
  const colorClasses = {
    red: 'text-error',
    blue: 'text-tertiary-container',
    cyan: 'text-tertiary-container',
    green: 'text-primary-container',
    white: 'text-on-background',
  };

  return (
    <Tag tabIndex={Tag === 'h1' ? -1 : undefined} className={`relative inline-block max-w-full [overflow-wrap:anywhere] font-headline font-bold tracking-widest ${colorClasses[color]} ${className}`}>
      {text}
      {crtEnabled && (
        <>
          <span aria-hidden="true" className="glitch-slice glitch-slice-top">{text}</span>
          <span aria-hidden="true" className="glitch-slice glitch-slice-bottom">{text}</span>
        </>
      )}
    </Tag>
  );
};