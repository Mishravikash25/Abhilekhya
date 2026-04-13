import React from 'react';
import type { ButtonHTMLAttributes } from 'react';
import './Button.css';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'icon';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'primary', size = 'md', isLoading, leftIcon, rightIcon, children, ...props }, ref) => {
    
    const baseClass = 'ui-btn';
    const variantClass = `ui-btn-${variant}`;
    const sizeClass = `ui-btn-${size}`;
    const loadingClass = isLoading ? 'ui-btn-loading' : '';

    return (
      <button 
        ref={ref}
        className={`${baseClass} ${variantClass} ${sizeClass} ${loadingClass} ${className}`}
        disabled={isLoading || props.disabled}
        {...props}
      >
        {isLoading && <span className="ui-btn-spinner"></span>}
        {!isLoading && leftIcon && <span className="ui-btn-icon-left">{leftIcon}</span>}
        <span className="ui-btn-content">{children}</span>
        {!isLoading && rightIcon && <span className="ui-btn-icon-right">{rightIcon}</span>}
      </button>
    );
  }
);

Button.displayName = 'Button';
