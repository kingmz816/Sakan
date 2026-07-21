export default function SkeletonCard() {
  return (
    <div className="listing-card skeleton-card">
      <div className="thumb skeleton" />
      <div className="body">
        <div className="skeleton-line price skeleton" />
        <div className="skeleton-line title skeleton" />
        <div className="skeleton-line meta skeleton" />
      </div>
    </div>
  );
}

export { SkeletonCard };
