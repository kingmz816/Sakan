import { LocationIcon, BedIcon, BathIcon, FurnishedIcon } from "./icons";

const FURNISHED_LABEL = {
  furnished: "Furnished",
  semi: "Semi-furnished",
  unfurnished: "Unfurnished",
};

export default function QuickFacts({ listing, compact = false }) {
  const bedroomLabel = listing.bedrooms === 0 ? "Studio" : `${listing.bedrooms} BR`;

  return (
    <div className={`quick-facts${compact ? " compact" : ""}`}>
      <span className="fact-chip">
        <LocationIcon />
        {listing.area.name}
      </span>
      <span className="fact-chip">
        <BedIcon />
        {bedroomLabel}
      </span>
      <span className="fact-chip">
        <BathIcon />
        {listing.bathrooms} BA
      </span>
      <span className="fact-chip furnished">
        <FurnishedIcon />
        {FURNISHED_LABEL[listing.furnished_status] ?? listing.furnished_status}
      </span>
    </div>
  );
}

export { QuickFacts };
