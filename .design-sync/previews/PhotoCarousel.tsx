import { PhotoCarousel } from 'demo';
import { mockListings } from '../../src/mockApi.js';

export const MultiplePhotos = () => (
  <div style={{ maxWidth: 380 }}>
    <PhotoCarousel photos={mockListings[0].photos} title={mockListings[0].title} />
  </div>
);

export const SinglePhoto = () => (
  <div style={{ maxWidth: 380 }}>
    <PhotoCarousel photos={mockListings[1].photos} title={mockListings[1].title} />
  </div>
);
