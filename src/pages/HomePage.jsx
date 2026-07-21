import { useEffect, useState } from "react";
import { getAreas, getListings } from "../mockApi"; // swap to "../api" once your Django backend is live
import FilterBar from "../components/FilterBar";
import MapView from "../components/MapView";
import ListingCard from "../components/ListingCard";
import SkeletonCard from "../components/SkeletonCard";

export default function HomePage() {
  const [areas, setAreas] = useState([]);
  const [listings, setListings] = useState([]);
  const [filters, setFilters] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAreas().then(setAreas);
  }, []);

  useEffect(() => {
    setLoading(true);
    getListings(filters)
      .then(setListings)
      .finally(() => setLoading(false));
  }, [filters]);

  return (
    <div className="app-shell">
      <section className="hero-banner">
        <h1>Real flats. Real owners. No agents.</h1>
        <p>Browse verified listings across Bahrain and message owners directly on WhatsApp.</p>
      </section>

      <section className="discovery-section">
        <FilterBar areas={areas} filters={filters} onChange={setFilters} />
        <MapView listings={listings} />
      </section>

      <section className="listings-section">
        <h2 className="section-label">Browse listings</h2>
        {loading ? (
          <div className="listing-grid">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : listings.length === 0 ? (
          <p>No listings match those filters yet — try widening your search.</p>
        ) : (
          <div className="listing-grid">
            {listings.map((l) => (
              <ListingCard key={l.id} listing={l} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
