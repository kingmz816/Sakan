import { MapView } from 'demo';
import { mockListings } from '../../src/mockApi.js';

export const Default = () => (
  <div style={{ maxWidth: 480 }}>
    <MapView listings={mockListings} />
  </div>
);
