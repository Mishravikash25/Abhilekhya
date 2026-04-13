import React from 'react';
import './Input.css';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', label, error, leftIcon, ...props }, ref) => {
    return (
      <div className={`ui-input-wrapper ${className}`}>
        {label && <label className="ui-input-label">{label}</label>}
        <div className="ui-input-container">
          {leftIcon && <span className="ui-input-icon">{leftIcon}</span>}
          <input
            ref={ref}
            className={`ui-input ${leftIcon ? 'with-icon' : ''} ${error ? 'ui-input-error' : ''}`}
            {...props}
          />
        </div>
        {error && <span className="ui-input-error-msg">{error}</span>}
      </div>
    );
  }
);
Input.displayName = 'Input';
