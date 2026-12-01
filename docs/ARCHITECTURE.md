# Architecture

The storefront is a static single-page application. It talks to a future backend only through a typed API layer, and runs on a mock adapter until that backend exists.

## System overview

```mermaid
flowchart LR
    Visitor["Customer browser"] --> Pages["GitHub Pages: static HTML, CSS, JS"]
    Pages --> UI["React UI: pages and components"]
    UI --> Services["API services: product, category, collection, poll, suggestion, enquiry"]
    Services --> Switch{"VITE_API_MODE"}
    Switch -->|"mock"| Mock["Mock adapter: sample data, nothing saved"]
    Switch -->|"real"| Real["HTTP adapter: fetch with timeout and typed errors"]
    Real --> Backend["Future backend API"]
    Backend --> DB[("Database")]
    Owner["Shop owner"] --> Telegram["Telegram bot"]
    Telegram --> Backend
    Backend --> AI["AI vision model"]
    Backend --> Admin["Admin review and approval"]
```

The Telegram bot, AI model, database and admin review are backend concerns. None of them exist in this repository.

## Folder structure

```text
src/
  api/            client.ts, errors.ts, *Service.ts, adapters/ (interface, real adapter, selector)
  assets/         hero banner artwork
  components/
    common/       Button, ResponsiveImage, AsyncView, States, ShareButton, ui primitives
    layout/       Header, MobileDrawer, Footer, Layout, CategoriesProvider
    products/     ProductCard, ProductGrid, CatalogueBrowser, ProductGallery, EnquiryActions
    collections/  CategoryTile, CollectionCard, OccasionTile, CollectionTabs, CompleteYourLook
    community/    PollCard, SuggestionForm, EnquiryForm, form parts
  config/         env.ts (environment values), site.ts (navigation, links)
  hooks/          useApi, usePageMeta, categoriesContext, combineStates
  mocks/          sample data and the mock adapter (separate from UI)
  pages/          one file per route
  test/           test setup and helpers
  types/          shared TypeScript models
  utils/          catalogue filtering, validation, formatting, share, art generator
```

## Component hierarchy

```mermaid
flowchart TD
    Router["HashRouter"] --> App["App: routes"]
    App --> Layout["Layout"]
    Layout --> Banner["DemoBanner"]
    Layout --> Header["Header: search, nav, MobileDrawer"]
    Layout --> Outlet["Page via Outlet"]
    Layout --> Footer["Footer"]
    Outlet --> Home["Home"]
    Outlet --> Shop["Shop and Category"]
    Outlet --> Product["ProductDetails"]
    Outlet --> Community["Community"]
    Home --> Tabs["CollectionTabs"]
    Home --> Look["CompleteYourLook"]
    Shop --> Browser["CatalogueBrowser"]
    Browser --> Grid["ProductGrid"]
    Grid --> Card["ProductCard"]
    Product --> Gallery["ProductGallery"]
    Product --> Enquiry["EnquiryActions"]
    Community --> Poll["PollCard"]
    Community --> Suggest["SuggestionForm"]
```

Pages fetch data with `useApi` and render it through `AsyncView`, which provides loading, error with retry, and empty states. Components never call `fetch` directly.

## Routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/shop` | Catalogue with search, filters and sorting |
| `/category/:slug` | Category listing |
| `/product/:id` | Product details |
| `/new-arrivals` | New arrivals and exclusive preview |
| `/collections`, `/collections/:slug` | Collections and a single collection |
| `/trending` | Trending, customer favourites and featured collections |
| `/festival` | Festival collections |
| `/inspiration`, `/inspiration/:slug` | Fashion inspiration |
| `/community` | Voting, face-off and suggestions |
| `/about`, `/contact`, `/privacy`, `/terms` | Information pages |

## Data model

```mermaid
classDiagram
    class Product {
        id
        productCode
        title
        description
        category
        subcategory
        images
        approximatePriceMin
        approximatePriceMax
        tags
        colour
        isNewArrival
        isFeatured
        relatedProductIds
        status
        createdAt
        publishedAt
    }
    class Category {
        slug
        name
        subcategories
    }
    class Collection {
        slug
        kind
        productIds
        isDemoData
    }
    class Poll {
        kind
        question
        status
        closesAt
        showResults
    }
    class PollOption {
        id
        title
        image
        votes
    }
    Category "1" --> "*" Product
    Collection "*" --> "*" Product
    Product "*" --> "*" Product : relatedProductIds
    Poll "1" --> "2..*" PollOption
```

Prices are always approximate ranges. There is no cart, checkout, payment, delivery or inventory model.

Product `status` is one of `draft`, `pending_review`, `published`, `rejected` or `archived`. Only `published` products are ever returned by the API, and the mock adapter enforces this too.

## API contracts

All responses are JSON. Lists use `{ "items": [], "total": 0 }`. Errors use a non-2xx status and an optional `{ "message": "..." }`.

| Method and path | Request | Response |
| --- | --- | --- |
| `GET /api/products` | Query: `category`, `featured`, `newArrival`, `ids` (comma-separated), `limit` | `ApiList<Product>` |
| `GET /api/products/:id` | none | `Product` or 404 |
| `GET /api/categories` | none | `ApiList<Category>` |
| `GET /api/collections` | none | `ApiList<Collection>` |
| `GET /api/polls` | none | `ApiList<Poll>` |
| `GET /api/polls/:id` | none | `Poll` or 404 |
| `POST /api/polls/:id/votes` | `{ "optionId": "..." }` | `VoteResult`, 409 if closed |
| `POST /api/suggestions` | `SuggestionInput` | `SubmissionReceipt` |
| `POST /api/enquiries` | `EnquiryInput` | `SubmissionReceipt` |
| `GET /api/inspiration` | none | `ApiList<InspirationArticle>` |

The TypeScript definitions are in [types/index.ts](../src/types/index.ts), and the adapter interface is in [adapters/types.ts](../src/api/adapters/types.ts).

Important rules for the backend:

- Return `persisted: true` in `VoteResult` and `SubmissionReceipt` only when the data was stored. The UI shows "Demo mode: nothing was saved" whenever it is `false`.
- Withhold vote counts when a poll has `showResults: false`.
- Enforce rate limiting, spam prevention and one vote per person per poll. The frontend only improves the experience; it is not a security control.
- Never return unapproved or AI-drafted products.

## Error handling

Every failure is mapped to a consistent customer-friendly message by `describeError`:

- Timeout, network failure, invalid response, missing configuration and HTTP errors each have their own message.
- HTTP 404 shows a "not found" state, 429 asks the customer to wait, and 5xx reports that the service is having trouble.
- Lists and forms offer a retry control, and form input is preserved when a submission fails.

## GitHub Pages deployment strategy

- `vite.config.ts` reads `VITE_BASE_PATH` (default relative). The workflow sets it to `/REPOSITORY/`.
- Hash routing avoids server rewrites. A generated `404.html` redirects path-style URLs to hash URLs.
- `robots.txt`, `sitemap.xml`, canonical and Open Graph tags are generated at build time from `VITE_SITE_URL`.
- Route-level code splitting keeps the first load small, and the mock data is a separate chunk that is loaded only in mock mode.

See [Deployment](./DEPLOYMENT.md) for the setup steps.

## Design system

- **Palette:** maroon (primary), gold (accent), cream and parchment (surfaces), leaf green (WhatsApp and success), defined as Tailwind theme tokens in [index.css](../src/index.css).
- **Typography:** Playfair Display for headings and Inter for text, both self-hosted through Fontsource so no third-party font request is made.
- **Components:** pill buttons in six variants, restrained rounded cards, 3:4 product imagery, and consistent section spacing.
- **Accessibility:** skip link, visible focus rings, keyboard-operable tabs and drawer with a focus trap, labelled forms with error messages, and reduced-motion support.
