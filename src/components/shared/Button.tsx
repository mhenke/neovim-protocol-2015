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
  const baseClasses = 'font-label font-bold uppercase tracking-widest transition-all duration-200 ease-in-out transform relative rounded-none';
  
  // Variant-specific classes using design system classes
  const variantClasses = {
    primary: 'bg-primary-container text-on-primary border-none py-3 px-6 hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0px_var(--primary-container)] active:translate-x-0 active:translate-y-0',
    secondary: 'bg-transparent text-secondary border border-secondary py-3 px-6 hover:bg-secondary-container hover:text-on-secondary active:translate-x-1 active:translate-y-1',
  };
  
  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      <span className="relative inline-block">
        {children}
        {/* Glitch effect layers */}
        <span 
          aria-hidden="true"
          className="absolute top-0 left-0 opacity-70"
          style={{
            clipPath: 'polygon(0 0, 100% 0, 100% 45%, 0 45%)',
            color: variant === 'primary' ? 'var(--on-primary)' : 'var(--secondary)',
            animation: 'glitch 2.5s infinite',
          }}
        >
          {children}
        </span>
        <span 
          className="absolute top-0 left-0 opacity-70"
          aria-hidden="true"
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