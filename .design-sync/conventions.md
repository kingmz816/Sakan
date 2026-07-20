## sakan.bh conventions

**Router context is required for `ListingCard` and `MapView`.** Both call `Link`/`useNavigate` from `react-router-dom` internally and throw immediately outside a router. Wrap any composition using either of them in `<MemoryRouter>` (or `<BrowserRouter>` for a real app shell):

```jsx
import { MemoryRouter } from 'react-router-dom';
import { ListingCard, FilterBar } from 'demo';

<MemoryRouter>
  <div className="listing-grid">
    <ListingCard listing={listing} />
  </div>
</MemoryRouter>
```

The other four components (`FilterBar`, `VerifiedBadge`, `SkeletonCard`, `PhotoCarousel`) need no provider.

**Styling idiom: plain CSS classes + CSS custom-property tokens, no utility framework.** Apply look via `className`, never inline style props for anything token-driven. Core tokens (all under `:root`):

| Token | Use |
|---|---|
| `--color-bg` (`#F7F3EA`) | page/section background (warm sand) |
| `--color-surface` (`#FFFFFF`) | card/input backgrounds |
| `--color-primary` / `--color-primary-dark` (`#14524F` / `#0D3937`) | deep teal — buttons, active chips, verified badge, map pins |
| `--color-accent` (`#C8863A`) | gold — prices, contact-count text, active carousel dot, verified-listing map pins |
| `--color-ink` / `--color-ink-soft` | body text / secondary text |
| `--color-line` | borders, skeleton base |
| `--radius` (14px) / `--shadow` | card corner radius and elevation — reuse, don't invent new values |
| `--font-display` (Space Grotesk) | headings, prices, brand |
| `--font-body` (Inter) | everything else |

Real class vocabulary already shipped (grep `styles.css`'s import closure before inventing a new one): `.listing-card` (`.thumb`, `.body`, `.price`, `.title`, `.meta`, `.contact-count`), `.skeleton-card` / `.skeleton` (shimmer), `.filter-bar` / `.chip` (`.active`), `.map-wrap` / `.map-pin` / `.map-pin-price` (`.verified` modifier swaps teal → gold), `.photo-carousel` / `.carousel-btn` (`.prev`/`.next`) / `.carousel-dot` (`.active`), `.btn-primary`, `.btn-outline`, `.verified-badge`.

**Where the truth lives.** Read the bound `_ds/styles.css` (and its `@import` closure, which ends with `_ds_bundle.css`) before styling anything — it's the real compiled stylesheet, not a summary. Per-component `.prompt.md` files list each component's actual props.

**Idiomatic build snippet** — composing a results grid the way the real app does:

```jsx
import { MemoryRouter } from 'react-router-dom';
import { FilterBar, ListingCard, MapView } from 'demo';

<MemoryRouter>
  <div className="filter-bar">
    <FilterBar areas={areas} filters={filters} onChange={setFilters} />
  </div>
  <MapView listings={listings} />
  <div className="listing-grid">
    {listings.map((l) => <ListingCard key={l.id} listing={l} />)}
  </div>
</MemoryRouter>
```
