export default function FilterBar({ areas, filters, onChange }) {
  const setFilter = (key, value) => onChange({ ...filters, [key]: value });

  return (
    <div className="filter-bar">
      <div className="area-chips">
        <button
          className={`chip ${!filters.area ? "active" : ""}`}
          onClick={() => setFilter("area", "")}
        >
          All areas
        </button>
        {areas.map((a) => (
          <button
            key={a.id}
            className={`chip ${filters.area === String(a.id) ? "active" : ""}`}
            onClick={() => setFilter("area", String(a.id))}
          >
            {a.name}
          </button>
        ))}
      </div>

      <div className="filter-row">
        <input
          type="number"
          placeholder="Min BHD"
          value={filters.min_price || ""}
          onChange={(e) => setFilter("min_price", e.target.value)}
        />
        <input
          type="number"
          placeholder="Max BHD"
          value={filters.max_price || ""}
          onChange={(e) => setFilter("max_price", e.target.value)}
        />
        <select
          value={filters.bedrooms || ""}
          onChange={(e) => setFilter("bedrooms", e.target.value)}
        >
          <option value="">Any beds</option>
          <option value="0">Studio</option>
          <option value="1">1 BR</option>
          <option value="2">2 BR</option>
          <option value="3">3+ BR</option>
        </select>
        <select
          value={filters.furnished_status || ""}
          onChange={(e) => setFilter("furnished_status", e.target.value)}
        >
          <option value="">Any furnishing</option>
          <option value="furnished">Furnished</option>
          <option value="semi">Semi-Furnished</option>
          <option value="unfurnished">Unfurnished</option>
        </select>
      </div>
    </div>
  );
}

export { FilterBar };
