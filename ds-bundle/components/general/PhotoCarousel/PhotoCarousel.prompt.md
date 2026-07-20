PhotoCarousel from demo. Use via `window.Sakan.PhotoCarousel` (bundle loaded from the root `_ds_bundle.js`). Wrap the tree in `<MemoryRouter>` (full provider chain in README.md — components read theme/i18n from that context).

## Examples

### MultiplePhotos

```jsx
() => (
  <div style={{ maxWidth: 380 }}>
    <PhotoCarousel photos={mockListings[0].photos} title={mockListings[0].title} />
  </div>
)
```

### SinglePhoto

```jsx
() => (
  <div style={{ maxWidth: 380 }}>
    <PhotoCarousel photos={mockListings[1].photos} title={mockListings[1].title} />
  </div>
)
```
