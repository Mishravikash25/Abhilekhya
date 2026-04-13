import React from 'react';
import './Skeleton.css';

interface SkeletonProps {
  className?: string;
  count?: number;
  type?: 'text' | 'rect' | 'circle';
  style?: React.CSSProperties;
}

const Skeleton: React.FC<SkeletonProps> = ({ className = '', count = 1, type = 'text', style }) => {
  const elements = Array.from({ length: count }, (_, i) => (
    <div key={i} className={`skeleton skeleton-${type} ${className}`} style={style} />
  ));

  return <>{elements}</>;
};

export default Skeleton;
