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

# Sakan (demo@0.0.0)

This design system is the published demo React library, bundled as a single
browser global. All 6 components are the real upstream code.

## Where things are

- `_ds_bundle.js` — the whole-DS bundle at the project root; loads every component to `window.Sakan`. First line is a `/* @ds-bundle: … */` metadata header.
- `styles.css` — the single stylesheet entry: it `@import`s the tokens, fonts, and component styles (`_ds_bundle.css`). Link this one file.
- `components/<group>/<Name>/<Name>.prompt.md` (example JSX + variants), `<Name>.d.ts` (types), `<Name>.html` (variant grid).
- `tokens/*.css` — CSS custom properties, names verbatim from upstream.
- `fonts/` — `@font-face` files + `fonts.css` (when the package ships fonts).

For a specific component, `read_file("components/<group>/<Name>/<Name>.prompt.md")`.

## Loading

Add these two lines to your page once (React must be on the page first):

```html
<link rel="stylesheet" href="styles.css">
<script src="_ds_bundle.js"></script>
```

Components are then available at `window.Sakan.*`. Mount into a dedicated child node (e.g. `<div id="ds-root">`), not the host page's own React root, so the two trees don't collide:

```jsx
const { FilterBar } = window.Sakan;
ReactDOM.createRoot(document.getElementById('ds-root')).render(<FilterBar />);
```

Wrap the tree in the provider — most components read theme/i18n from context:

```jsx
<MemoryRouter>{children}</MemoryRouter>
```

## Tokens

13 CSS custom properties from leaflet. Names are
preserved verbatim from upstream. They are declared inside `_ds_bundle.css` (this DS ships one compiled stylesheet rather than separate token files).

- **color** (9): `--color-bg`, `--color-surface`, `--color-ink`, …
- **typography** (2): `--font-display`, `--font-body`
- **radius** (1): `--radius`
- **shadow** (1): `--shadow`

## Components

### general
- `FilterBar`
- `ListingCard`
- `MapView`
- `PhotoCarousel`
- `SkeletonCard`
- `VerifiedBadge`
