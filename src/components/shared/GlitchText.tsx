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
    red: 'text-[#ff0033]',      // Red glitch effect color
    blue: 'text-[#0066ff]',     // Blue glitch effect color
    green: 'text-[#00ff41]',    // Green from design system primary
    white: 'text-[#fadae9]',    // White from design system on-background
  };

  // Add keyframe animations to the document head if not already present
  React.useEffect(() => {
    const styleId = 'glitch-animations';
    if (!document.getElementById(styleId)) {
      const style = document.createElement('style');
      style.id = styleId;
      style.textContent = `
        @keyframes glitch-1 {
          0% { transform: translate(0); }
          20% { transform: translate(-2px, 2px); }
          40% { transform: translate(-2px, -2px); }
          60% { transform: translate(2px, 2px); }
          80% { transform: translate(2px, -2px); }
          100% { transform: translate(0); }
        }
        @keyframes glitch-2 {
          0% { transform: translate(0); }
          20% { transform: translate(3px, 3px); }
          40% { transform: translate(-3px, -3px); }
          60% { transform: translate(3px, 3px); }
          80% { transform: translate(-3px, -3px); }
          100% { transform: translate(0); }
        }
      `;
      document.head.appendChild(style);
    }
  }, []);

  return (
    <div className={`relative inline-block ${className}`}>
      <div className={`${colorClasses[color]} font-mono font-bold tracking-wider`}>
        {text}
      </div>
      <div 
        className={`absolute top-0 left-0 ${colorClasses[color]} font-mono font-bold tracking-wider opacity-70`}
        style={{
          clipPath: 'polygon(0 0, 100% 0, 100% 45%, 0 45%)',
          animation: 'glitch-1 2.5s infinite',
        }}
      >
        {text}
      </div>
      <div 
        className={`absolute top-0 left-0 ${colorClasses[color]} font-mono font-bold tracking-wider opacity-70`}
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

export default GlitchText;