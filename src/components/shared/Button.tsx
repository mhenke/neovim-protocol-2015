import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  children, 
  className = '', 
  ...props 
}) => {
  // Base classes for all buttons
  const baseClasses = 'font-mono font-bold uppercase tracking-wider transition-all duration-200 ease-in-out transform relative';
  
  // Variant-specific classes using existing design system classes from index.css
  const variantClasses = {
    primary: 'cyberpunk-bg-primary text-[--on-primary] border-none py-2 px-4 hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0px_var(--primary-container)] active:translate-x-0 active:translate-y-0',
    secondary: 'bg-transparent text-[--secondary] border border-[--secondary] py-2 px-4 hover:bg-[--secondary-container] hover:text-[--on-secondary] active:translate-x-1 active:translate-y-1',
  };
  
  // Add keyframe animations to the document head if not already present
  React.useEffect(() => {
    const styleId = 'button-glitch-animations';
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
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      <span className="relative inline-block">
        {children}
        {/* Glitch effect layers */}
        <span 
          className="absolute top-0 left-0 opacity-70"
          style={{
            clipPath: 'polygon(0 0, 100% 0, 100% 45%, 0 45%)',
            color: variant === 'primary' ? 'var(--on-primary)' : 'var(--secondary)',
            animation: 'glitch-1 2.5s infinite',
          }}
        >
          {children}
        </span>
        <span 
          className="absolute top-0 left-0 opacity-70"
          style={{
            clipPath: 'polygon(0 55%, 100% 55%, 100% 100%, 0 100%)',
            color: variant === 'primary' ? 'var(--on-primary)' : 'var(--secondary)',
            animation: 'glitch-2 2.5s infinite',
          }}
        >
          {children}
        </span>
      </span>
    </button>
  );
};

export default Button;