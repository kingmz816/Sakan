MapView from demo. Use via `window.Sakan.MapView` (bundle loaded from the root `_ds_bundle.js`). Wrap the tree in `<MemoryRouter>` (full provider chain in README.md — components read theme/i18n from that context).

## Examples

### Default

```jsx
() => (
  <div style={{ maxWidth: 480 }}>
    <MapView listings={mockListings} />
  </div>
)
```
