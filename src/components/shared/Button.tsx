import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  type = 'button',
  children, 
  className = '', 
  ...props 
}) => {
  const baseClasses = 'min-h-11 rounded-none font-label font-bold uppercase tracking-widest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--tertiary-container)] aria-disabled:opacity-60';
  
  const variantClasses = {
    primary: 'bg-primary-container px-6 py-3 text-on-primary hover:bg-[var(--primary-fixed)]',
    secondary: 'border border-[color:var(--secondary)] bg-transparent px-6 py-3 text-secondary hover:bg-[var(--secondary-container)] hover:text-[var(--on-secondary)]',
  };
  
  return (
    <button
      type={type}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};