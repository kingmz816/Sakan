import { Link } from "react-router-dom";
import VerifiedBadge from "./VerifiedBadge";
import QuickFacts from "./QuickFacts";

export default function ListingCard({ listing }) {
  return (
    <Link to={`/listing/${listing.id}`} className="listing-card">
      <div
        className="thumb"
        style={listing.thumbnail ? { backgroundImage: `url(${listing.thumbnail})` } : undefined}
      >
        {listing.verified && <VerifiedBadge />}
      </div>
      <div className="body">
        <div className="price">{listing.price_bhd} <span className="price-unit">BHD/mo</span></div>
        <div className="title">{listing.title}</div>
        <QuickFacts listing={listing} compact />
        {listing.contact_count > 0 && (
          <div className="contact-count">{listing.contact_count} people contacted this week</div>
        )}
      </div>
    </Link>
  );
}

export { ListingCard };
