import { useState } from "react";

export default function StarRatingInput({ value, onChange }) {
  const [hovered, setHovered] = useState(0);
  const display = hovered || value;

  return (
    <div className="star-input" onMouseLeave={() => setHovered(0)}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          className={`star-input-btn${n <= display ? " filled" : ""}`}
          aria-label={`${n} star${n > 1 ? "s" : ""}`}
          aria-pressed={n === value}
          onMouseEnter={() => setHovered(n)}
          onClick={() => onChange(n)}
        >
          {n <= display ? "★" : "☆"}
        </button>
      ))}
    </div>
  );
}

export { StarRatingInput };
