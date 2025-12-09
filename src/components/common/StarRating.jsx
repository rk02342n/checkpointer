import React, { useState } from 'react';
import { Star } from 'lucide-react';

const StarRating = ({rating, interactive = false, size = "md", onValueChange}) => {
    const [hover, setHover] = useState(0);
    const [currentRating, setCurrentRating] = useState(0)
    const stars = [1, 2, 3, 4, 5];
    const sizeClass = size === "lg" ? "w-8 h-8" : "w-4 h-4";
  
    return (
      <>
        {stars.map((star) => {
          const isFilled = (interactive ? (hover || currentRating) : rating) >= star;
          const isHalf = !interactive && rating >= star - 0.5 && currentRating < star;
          
          return (
            <div>
            <button
              key={star}
              type="button"
              disabled={!interactive}
              className={`bg-transparent ${interactive ? 'cursor-pointer' : 'cursor-default'}`}
              onClick={() => {interactive && setCurrentRating(star); onValueChange(star);}}
              onMouseEnter={() => interactive && setHover(star)}
              onMouseLeave={() => interactive && setHover(0)}
            >
              <Star
                className={`${sizeClass} ${isFilled ? 'fill-amber-400 text-amber-600' : 'text-gray-600'}`} 
              />
            </button>
            </div>
          );
        })}
      </>
    );
  };

export default StarRating;
