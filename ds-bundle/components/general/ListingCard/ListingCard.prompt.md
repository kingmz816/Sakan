ListingCard from demo. Use via `window.Sakan.ListingCard` (bundle loaded from the root `_ds_bundle.js`). Wrap the tree in `<MemoryRouter>` (full provider chain in README.md — components read theme/i18n from that context).

## Examples

### Verified

```jsx
() => (
  <div style={{ maxWidth: 320 }}>
    <ListingCard listing={mockListings[0]} />
  </div>
)
```

### Unverified

```jsx
() => (
  <div style={{ maxWidth: 320 }}>
    <ListingCard listing={mockListings[2]} />
  </div>
)
```

### NoContactsYet

```jsx
() => (
  <div style={{ maxWidth: 320 }}>
    <ListingCard listing={{ ...mockListings[1], contact_count: 0 }} />
  </div>
)
```
