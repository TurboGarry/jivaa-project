# Jivaa — React Homepage Starter

Responsive, mock-data-driven homepage with all eight finalized sections.

## Run

Requires Node.js 20+.

```bash
npm install
npm run dev
```

Open the URL shown by Vite (usually http://localhost:5173).

## Features
- Responsive two-row navbar, search input, mobile navigation, cart count
- Split Baby Care / Elderly Care hero
- Four trust cards
- Eight shopping categories, grouped by audience
- Nanny / elderly attendant service cards
- Filterable featured products with working mock cart and cart page
- Interactive two-tab process section
- Dark teal multi-column footer
- Mock routes show an honest placeholder page rather than fake checkout or verification

## Next implementation steps
1. Replace emoji placeholders with licensed, optimized product and caregiver imagery.
2. Build shop listing and product detail pages with search, filtering, and variants.
3. Create authentication and caregiver request pages, with secure API integration.
4. Integrate backend product catalog, inventory, cart persistence, and order APIs.
5. Build verification and admin-managed caregiver matching on the server.
6. Add policies, contact details, accessibility QA, and end-to-end tests.

**Important:** Prices, stock values, and catalog data are illustrative. The frontend does not verify users, process payments, or place real caregiver bookings.

## Phase 3 authentication foundation

Authentication routes and role-aware dashboards are included in this frontend. Since this repository has no backend, the default development mode uses an explicitly labeled in-memory mock adapter in `src/services/authService.js`. It does not persist passwords, identity documents, or sensitive profile data in browser storage. Mock session profiles are stored only to demonstrate session restoration.

Set `VITE_AUTH_API_URL` using [.env.example](./.env.example) to connect the UI to a real auth service. The service interface expects:

- `POST /auth/register/client`
- `POST /auth/register/caregiver`
- `POST /auth/login`
- `GET /auth/me`
- `PATCH /auth/me`
- `POST /auth/logout`
- `POST /auth/forgot-password`

The production backend must enforce unique emails, password hashing, secure HttpOnly session or token handling, expiry/revocation, rate limits, input validation, CORS/CSRF protections, and server-side role authorization. Frontend guards are only a UX layer and are not a security boundary.

Development demo accounts all use `JivaaDemo123!`:

- `client@jivaa.demo` — CLIENT
- `caregiver@jivaa.demo` — CAREGIVER, verification `PENDING`
- `operations@jivaa.demo` — OPERATIONS_ADMIN
- `admin@jivaa.demo` — SUPER_ADMIN

Routes include `/login`, `/register`, `/register/client`, `/register/caregiver`, `/forgot-password`, `/profile`, `/checkout`, `/unauthorized`, and the four protected dashboard paths. Only client and caregiver registration is exposed publicly; admin roles are available only through the development mock or a backend-issued session.

## Phase 4 caregiver hiring frontend

The caregiver experience is frontend-only and uses the in-memory `CareContext` plus mock data in `src/data/careData.js`. Available routes include:

- `/caregivers`, `/caregivers/nanny`, and `/caregivers/elderly`
- `/caregivers/request` for authenticated client requests with review-before-submit
- `/care/requests` and `/care/requests/:id` for client tracking and decisions
- `/verification/household` and `/verification/caregiver`
- `/dashboard/operations/requests` for mock operations matching
- `/dashboard/caregiver/assignments` for caregiver decisions
- `/care/requests/:id/attendance` for simulated attendance and support

The mock workflow models `DRAFT`, `SUBMITTED`, `VERIFICATION_PENDING`, `MATCHING`, `PROPOSED`, `CONFIRMED`, `ACTIVE`, `COMPLETED`, `CANCELLED`, and `REJECTED`. It also includes mock verification states, simulated document metadata capture, attendance history, feedback, complaints, and replacement requests. Care requests and uploaded-file metadata remain in memory only; file contents are never read or stored.


# Jivaa Phase 2 — Product Listing Page

This project extends the original Jivaa homepage starter. It retains all eight homepage sections and the existing sample cart.

## Run

```bash
npm install
npm run dev
```

Test filters and sorting:

```bash
npm test
npm run build
```

## URLs to try

- `/shop` — all products
- `/shop/baby` — baby products
- `/shop/adult` — adult products
- `/shop/baby/diapers` — baby diaper category
- `/shop/adult/bed-pads` — adult bed pads category
- `/shop?search=wipes` — product search
- `/shop/baby?sort=price-low&stock=1` — sorted available baby products
- `/cart` — sample cart

## How it works

- `src/data/mockData.js`: 16 mock products; `featured` identifies eight homepage products.
- `src/utils/catalog.js`: pure, reusable search/filter/sort logic.
- `src/components/products/ProductCard.jsx`: shared homepage and catalog card, with stock-aware cart actions.
- `src/components/products/ProductGrid.jsx`: responsive grid and empty state.
- `src/components/products/ProductFilters.jsx`: category, search, price, stock and sorting UI.
- `src/pages/ProductListingPage.jsx`: route-aware catalog and URL query parameters.
- `src/App.jsx`: routes for `/shop`, `/shop/:audience`, `/shop/:audience/:category`.
- `src/components/Navbar.jsx`: global search now routes to `/shop?search=...`.
- `src/context/CartContext.jsx`: demo quantities capped at mock stock.

No backend is included; mock stock is not transactional. Cart state is in memory until persisted in a later phase. Authentication, payments, product detail pages, inventory APIs and caregiver booking remain future work.
