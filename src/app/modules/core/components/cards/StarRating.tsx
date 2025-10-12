import { FaStar, FaStarHalfAlt } from 'react-icons/fa';

interface StarRatingProps {
  rating: number;
  maxStars?: number;
}

export const StarRating = ({ rating, maxStars = 5 }: StarRatingProps) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  const emptyStars = maxStars - Math.ceil(rating);

  return (
    <div className="flex space-x-1" role="img" aria-label={`Calificación: ${rating} de ${maxStars} estrellas`}>
      {Array.from({ length: fullStars }).map((_, i) => (
        <FaStar key={`full-${i}`} className="text-yellow-400" aria-hidden="true" />
      ))}

      {hasHalfStar && (
        <FaStarHalfAlt key="half" className="text-yellow-400" aria-hidden="true" />
      )}

      {Array.from({ length: emptyStars }).map((_, i) => (
        <FaStar key={`empty-${i}`} className="text-yellow-200" aria-hidden="true" />
      ))}
    </div>
  );
};

