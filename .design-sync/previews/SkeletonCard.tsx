import { SkeletonCard } from 'demo';

export const Default = () => (
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, maxWidth: 480 }}>
    <SkeletonCard />
    <SkeletonCard />
  </div>
);
