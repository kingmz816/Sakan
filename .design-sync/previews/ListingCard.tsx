import { ListingCard } from 'demo';
import { mockListings } from '../../src/mockApi.js';

export const Verified = () => (
  <div style={{ maxWidth: 320 }}>
    <ListingCard listing={mockListings[0]} />
  </div>
);

export const Unverified = () => (
  <div style={{ maxWidth: 320 }}>
    <ListingCard listing={mockListings[2]} />
  </div>
);

export const NoContactsYet = () => (
  <div style={{ maxWidth: 320 }}>
    <ListingCard listing={{ ...mockListings[1], contact_count: 0 }} />
  </div>
);
