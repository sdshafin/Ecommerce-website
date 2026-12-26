import { StarIcon } from './Icons.jsx';

// Reusable StarRating component
// Props:
// - rating (number): rating out of 5 (e.g. 4.6)
// - reviewCount (number, optional): number of reviews to display
// - size (number, optional): icon size in px
function StarRating({ rating, reviewCount, size = 14 }) {
  const fullStars = Math.round(rating);

  return (
    <div className="star-rating" aria-label={`Rated ${rating} out of 5 stars`}>
      <div className="star-rating__stars">
        {[1, 2, 3, 4, 5].map((starNumber) => (
          <StarIcon key={starNumber} filled={starNumber <= fullStars} size={size} />
        ))}
      </div>
      <span className="star-rating__value">{rating.toFixed(1)}</span>
      {typeof reviewCount === 'number' && (
        <span className="star-rating__count">({reviewCount})</span>
      )}
    </div>
  );
}

export default StarRating;
