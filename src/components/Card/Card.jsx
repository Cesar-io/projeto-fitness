import React from 'react';
import Button from '../Button/Button';
import './Card.css';

const Card = ({ 
  title, 
  description, 
  image, 
  category, 
  difficulty, 
  duration,
  onLearnMore,
  className = '' 
}) => {
  return (
    <div className={`card ${className}`}>
      {image && (
        <div className="card__image">
          <img src={image} alt={title} />
          {category && (
            <span className="card__category">{category}</span>
          )}
        </div>
      )}
      
      <div className="card__content">
        <div className="card__header">
          <h3 className="card__title">{title}</h3>
          {difficulty && (
            <span className={`card__difficulty card__difficulty--${difficulty.toLowerCase()}`}>
              {difficulty}
            </span>
          )}
        </div>
        
        {description && (
          <p className="card__description">{description}</p>
        )}
        
        {duration && (
          <div className="card__meta">
            <span className="card__duration">⏱️ {duration}</span>
          </div>
        )}
        
        <div className="card__actions">
          <Button 
            variant="primary" 
            size="medium"
            onClick={onLearnMore}
          >
            Saiba Mais
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Card;
