import React from 'react';
import './Avatar.css';

interface AvatarProps {
  src?: string;
  fallback: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({ src, fallback, size = 'md', className = '' }) => {
  return (
    <div className={`ui-avatar ui-avatar-${size} ${className}`}>
      {src ? (
        <img src={src} alt="Avatar" className="ui-avatar-img" />
      ) : (
        <span className="ui-avatar-fallback">{fallback}</span>
      )}
    </div>
  );
};
