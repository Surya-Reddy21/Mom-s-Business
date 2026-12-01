# Sri Tripura Sarees and Fancy Collection: Digital Fashion Store

A premium, mobile-first storefront for an Indian women's fashion retailer. It is a **frontend-only** React application that builds to static files and deploys to GitHub Pages. It runs on built-in sample data (mock API mode) until a separate backend exists.

Key capabilities:

- Home, Shop, Category, Product details, New Arrivals, Trending, Festival collections, Collections, Fashion inspiration, Community, About, Contact, Privacy and Terms pages.
- Catalogue search by name or product code, category, colour and price-range filters, sorting, related products, share links and WhatsApp or phone enquiries.
- Customer community: favourite-saree voting, design face-offs and a "You Decide" suggestion form, all without sign-up.
- A typed API layer with a mock adapter and a real HTTP adapter, so the UI never changes when the backend arrives.

Documentation:

- [Architecture](./docs/ARCHITECTURE.md): diagrams, folder structure, data model and API contracts.
- [Deployment](./docs/DEPLOYMENT.md): GitHub Pages setup and environment variables.

## Why these choices

- **React, TypeScript, Vite and Tailwind CSS** give a fast, type-safe build that outputs plain static assets.
- **HashRouter** keeps every URL working after refresh on GitHub Pages, which cannot rewrite unknown paths. A generated `404.html` also redirects old-style paths such as `/REPO/shop` to `/REPO/#/shop`.
- **A mock adapter behind an API interface** lets the whole site be demonstrated today and switched to a real backend with one environment variable.
- **Illustrations instead of photographs.** No licensed fashion photography is available, so the site generates clearly labelled, replaceable demonstration artwork. Replace it by returning real image URLs from the API.
- **No secrets in the browser.** AI calls, Telegram, databases, admin authentication and vote storage belong to the future backend.

## Run on your laptop

Prerequisite: Node.js 22.12 or newer (24 LTS recommended) from [nodejs.org](https://nodejs.org). Check with `node -v`.

```sh
npm install
npm run dev
```

Open the address printed in the terminal (normally <http://localhost:5173>).

To preview the production build:

```sh
npm run build
npm run preview
```

If you are sharing the project as a zip file, leave out `node_modules/` and `dist/`; the recipient runs `npm install` first.

## Configuration

Copy `.env.example` to `.env.local` and edit it. The defaults work without any file.

| Variable | Purpose | Default |
| --- | --- | --- |
| `VITE_API_MODE` | `mock` (sample data, nothing saved) or `real` (calls the backend) | `mock` |
| `VITE_API_BASE_URL` | Backend base URL, for example `https://api.example.com` | empty |
| `VITE_API_TIMEOUT_MS` | Request timeout | `10000` |
| `VITE_MOCK_LATENCY_MS` | Simulated delay in mock mode | `300` |
| `VITE_WHATSAPP_NUMBER` | WhatsApp number, digits only with country code | `919999999999` (placeholder) |
| `VITE_STORE_PHONE` | Phone number shown and dialled | placeholder |
| `VITE_STORE_ADDRESS` | Address shown on the site and used for directions | placeholder |
| `VITE_STORE_HOURS` | Opening hours text | placeholder |
| `VITE_MAPS_URL` | Optional Google Maps link for "Get directions" | address search |
| `VITE_INSTAGRAM_URL`, `VITE_YOUTUBE_URL` | Social profile links | platform home pages |
| `VITE_BASE_PATH` | Deployment base path, for example `/REPOSITORY/` | relative |
| `VITE_SITE_URL` | Public site URL for canonical and Open Graph tags | none |

Everything prefixed `VITE_` is public in the built site. Never put secrets in these variables.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and create the production build in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |
| `npm test` | Run all tests once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run verify:pages` | Build for a GitHub Pages subpath and check the output |
| `npm run verify` | Lint, test, build and verify the Pages build |

## Testing

Tests use Vitest and Testing Library. They cover catalogue filtering and search, product details, navigation and the mobile drawer, the mock and HTTP API layers (including timeouts and errors), poll interactions, suggestion and enquiry validation, and a sweep of every route for empty links, unnamed buttons, missing alt text and heading structure.

`npm run verify:pages` builds under a project path and checks asset URLs, the 404 redirect, `robots.txt`, `sitemap.xml`, Open Graph tags, code splitting and that no secret-like strings or backend-only services appear in the bundle.

## Switching to a real backend

1. Implement the endpoints listed in [Architecture](./docs/ARCHITECTURE.md#api-contracts).
2. Set `VITE_API_MODE=real` and `VITE_API_BASE_URL` (as repository variables for GitHub Actions).
3. No UI changes are needed. The mock adapter is excluded from the real-mode runtime path.

The backend must enforce rate limiting, spam prevention and duplicate-vote controls, publish only admin-approved products, and return `persisted: true` only when a vote or submission has actually been stored.

## Replacing placeholders before launch

- Store address, hours, phone, WhatsApp and social links through environment variables.
- Logo: replace [LogoMark.tsx](./src/components/layout/LogoMark.tsx) and `public/favicon.svg`.
- Images: supply real photographs through the products API. For the Open Graph preview, replace `public/og-image.svg` with a 1200 by 630 PNG or JPG, because some platforms do not render SVG previews.
- About, Privacy and Terms copy is a plain-language starting point and should be reviewed before launch.

## Known limitations

- Hash routing means search engines index only the home page URL. This is the cost of reliable GitHub Pages hosting. Moving to a custom domain with a server that supports clean URLs would allow `BrowserRouter` later.
- In mock mode votes, suggestions and enquiries are intentionally not saved, and the interface says so.
