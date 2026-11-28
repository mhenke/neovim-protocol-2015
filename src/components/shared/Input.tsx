import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  className?: string;
}

export const Input: React.FC<InputProps> = ({ 
  label, 
  error, 
  className = '', 
  ...props 
}) => {
  // Base classes for all inputs
  const baseClasses = 'font-body transition-all duration-200 ease-in-out rounded-none';
  
  // Input field classes with design system styles
  const inputClasses = `bg-surface-container-highest py-2 px-3 text-on-background focus:outline-none focus:shadow-[0_0_0_2px_rgba(0,255,65,0.2)] ${baseClasses} ${className}`;
  
  // Label classes with design system styles
  const labelClasses = 'block text-on-background mb-1 font-label text-sm uppercase tracking-widest';
  
  // Error classes with design system styles
  const errorClasses = 'block text-error mt-1 font-body text-sm';
  
  return (
    <div className="w-full">
      {label && (
        <label className={labelClasses}>
          {label}
        </label>
      )}
      <input
        className={inputClasses}
        {...props}
      />
      {error && (
        <span className={errorClasses}>
          {error}
        </span>
      )}
    </div>
  );
};

export default Input;