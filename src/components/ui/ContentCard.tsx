import React from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { Button } from './Button';
import './ContentCard.css';

interface ContentCardProps {
  id: string | number;
  type: 'pyq' | 'mindmap' | 'note';
  title: string;
  author: string;
  description: string;
  price: number;
  rating?: number;
  reviews?: number;
  
  // Specifics
  icon?: React.ReactNode;
  thumbnailUrl?: string; // Used specifically for MindMaps
  tags?: string[]; // subject, chapter
  ctaText?: string;
  backgroundColorClass?: string;
}

export const ContentCard: React.FC<ContentCardProps> = ({
  id,
  type,
  title,
  author,
  description,
  price,
  rating,
  reviews,
  icon,
  thumbnailUrl,
  tags,
  ctaText = "View Details",
  backgroundColorClass = "bg-blue"
}) => {
  const isFree = price === 0;
  
  return (
    <Link to={`/product/${id}`} className={`content-card variant-${type}`}>
      
      {/* 1. Header/Thumbnail Logic */}
      {type === 'mindmap' && thumbnailUrl ? (
        <div className="card-thumbnail-wrapper">
          <img src={thumbnailUrl} alt={title} className="card-thumbnail-image" />
          <div className="card-floating-badge">Mind Map</div>
        </div>
      ) : (
        <div className="card-hero-area">
          <div className={`card-icon-box ${backgroundColorClass}`}>
            {icon}
          </div>
          <div className="card-meta">
            <span className="card-author">{author}</span>
            {rating && (
              <span className="card-rating">
                <Star size={12} fill="currentColor" /> {rating} {reviews ? `(${reviews})` : ''}
              </span>
            )}
          </div>
        </div>
      )}

      {/* 2. Title & Description */}
      <h3 className="card-title">{title}</h3>

      {/* For Mindmaps especially, we might have tags */}
      {tags && tags.length > 0 && (
        <div className="card-tags">
          {tags.slice(0, 3).map((tag, idx) => (
            <span key={idx} className="card-tag">{tag}</span>
          ))}
        </div>
      )}

      <p className="card-description">{description}</p>
      
      {/* 3. Footer */}
      <div className="card-footer">
        <span className="card-price">
          {isFree ? 'Free' : `$${price.toFixed(2)}`}
        </span>
        <Button variant="secondary" size="sm">
          {ctaText}
        </Button>
      </div>
    </Link>
  );
};
