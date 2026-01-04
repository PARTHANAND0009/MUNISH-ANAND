import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center px-8 py-4 text-sm font-medium transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-brand-500 disabled:opacity-50 disabled:cursor-not-allowed tracking-wide";
  
  // Editorial / Studio Style Variants
  const variants = {
    primary: "bg-brand-900 text-stone-50 hover:bg-brand-800 rounded-sm shadow-sm hover:shadow-md",
    secondary: "bg-white text-brand-900 border border-stone-200 hover:bg-stone-50 rounded-sm shadow-sm",
    outline: "bg-transparent border border-stone-300 text-stone-600 hover:border-brand-900 hover:text-brand-900 rounded-sm",
    ghost: "bg-transparent text-stone-500 hover:text-brand-900 hover:bg-stone-100 rounded-sm"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};