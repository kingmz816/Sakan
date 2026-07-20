SkeletonCard from demo. Use via `window.Sakan.SkeletonCard` (bundle loaded from the root `_ds_bundle.js`). Wrap the tree in `<MemoryRouter>` (full provider chain in README.md — components read theme/i18n from that context).

## Examples

### Default

```jsx
() => (
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, maxWidth: 480 }}>
    <SkeletonCard />
    <SkeletonCard />
  </div>
)
```
