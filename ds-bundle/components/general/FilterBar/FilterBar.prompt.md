FilterBar from demo. Use via `window.Sakan.FilterBar` (bundle loaded from the root `_ds_bundle.js`). Wrap the tree in `<MemoryRouter>` (full provider chain in README.md — components read theme/i18n from that context).

## Examples

### Default

```jsx
() => {
  const [filters, setFilters] = useState({});
  return <FilterBar areas={mockAreas} filters={filters} onChange={setFilters} />;
}
```

### FiltersApplied

```jsx
() => {
  const [filters, setFilters] = useState({
    area: String(mockAreas[0].id),
    min_price: '150',
    bedrooms: '2',
  });
  return <FilterBar areas={mockAreas} filters={filters} onChange={setFilters} />;
}
```
