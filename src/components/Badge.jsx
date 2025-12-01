export const SellerBadge = ({ tier }) => {
  return (
    <span className={tier === 2 ? 'badge-tier2' : 'badge-tier1'}>
      Tier {tier}
    </span>
  );
};

export const HygieneBadge = ({ status }) => {
  if (status !== 'verified') return null;
  
  return (
    <span className="badge-hygiene" aria-label="Hygiene verified">
      ✓ Hygiene Certified
    </span>
  );
};

export const BatchChip = ({ timeWindow, capacity, filled }) => {
  const percentage = (filled / capacity) * 100;
  
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-50 rounded-full text-sm">
      <span className="font-medium">{timeWindow}</span>
      <span className="text-xs text-gray-600">
        {filled}/{capacity}
      </span>
      {percentage > 80 && (
        <span className="text-xs text-orange-600 font-medium">
          Almost Full
        </span>
      )}
    </div>
  );
};

export const VegBadge = ({ isVeg }) => {
  return (
    <span className={isVeg ? 'badge-vegetarian' : 'badge-non-veg'}>
      {isVeg ? '🟢 Veg' : '🔴 Non-Veg'}
    </span>
  );
};

export const RatingBadge = ({ rating, reviews }) => {
  return (
    <div className="inline-flex items-center gap-1 text-sm">
      <span className="text-yellow-500">⭐</span>
      <span className="font-medium">{rating.toFixed(1)}</span>
      {reviews && (
        <span className="text-gray-500">({reviews})</span>
      )}
    </div>
  );
};
