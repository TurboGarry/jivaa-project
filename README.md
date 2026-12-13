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

## Project architecture

The application follows a feature-oriented React architecture. Routing and global providers are composed at the application boundary; pages compose reusable feature components; contexts own interactive client state; and utilities contain deterministic business rules that can later be moved behind an API.

```text
src/
├── main.jsx                    # React entry point and global stylesheet bootstrap
├── App.jsx                     # BrowserRouter, providers, and route definitions
├── components/                 # Reusable UI grouped by feature
│   ├── auth/                   # Auth forms and route/role guards
│   ├── care/                   # Caregiver cards, matching, status, and timeline UI
│   ├── dashboard/              # Shared dashboard layout, tables, stats, and controls
│   ├── home/                   # Homepage sections
│   ├── products/               # Product cards, grids, filters, and catalog controls
│   ├── Footer.jsx
│   └── Navbar.jsx
├── context/                    # Shared client-side state and actions
│   ├── AuthContext.jsx         # Session, login, registration, profile, and logout
│   ├── CareContext.jsx         # Care requests, verification metadata, matching, attendance
│   ├── CartContext.jsx         # Cart reducer and localStorage persistence
│   └── OrderContext.jsx        # Mock order creation and order state
├── data/                       # Seed and mock data used by the prototype
│   ├── careData.js
│   ├── dashboardData.js
│   └── mockData.js             # Product catalog and homepage products
├── hooks/                      # Reusable hooks, including useAuth
├── pages/                      # Route-level screens, grouped by domain
│   ├── auth/
│   ├── care/
│   ├── caregivers/
│   ├── dashboards/
│   └── verification/
├── services/                   # External integration boundary
│   └── authService.js          # Mock adapter or HTTP auth API adapter
├── styles/                     # Global CSS and Tailwind component classes
└── utils/                      # Validation, roles, catalog, care, and order workflows
```

### Runtime data flow

```text
User interaction
      ↓
Route page → Feature components → Context action
                                  ↓
                         Workflow utility / service
                                  ↓
                     Context state → React re-render
```

- `App.jsx` wraps routes with `CartProvider`, `AuthProvider`, `CareProvider`, and `OrderProvider`.
- `ProtectedRoute` checks whether a session exists; `RoleGuard` checks the user's role. These are UX guards only, not security boundaries.
- Product listing pages read `mockData.js` and use `catalog.js` for search, filtering, sorting, and stock-aware results.
- Cart state is managed by a reducer and persisted in browser `localStorage`; orders are kept in `OrderContext` for the current session.
- Care requests and caregiver matching are managed by `CareContext`, with state transitions implemented in `careWorkflow.js`.
- Authentication uses `authService.js`. Without `VITE_AUTH_API_URL`, it uses the labeled development mock; with that variable set, it calls the configured backend endpoints.

## Main routes

### Public shopping and care pages

- `/` — Homepage with care hero, trust highlights, categories, featured products, services, and process sections
- `/shop`, `/shop/:audience`, `/shop/:audience/:subcategory` — Product listing and filters
- `/shop/product/:id` — Product detail page
- `/cart` — Mock cart
- `/caregivers` and `/caregivers/:type` — Nanny and elderly-care service pages

### Authentication and account

- `/login`, `/register`, `/register/client`, `/register/caregiver`
- `/forgot-password`, `/profile`, `/checkout`, `/unauthorized`

### Client care workflow

- `/caregivers/request` — Create and review a care request
- `/care/requests` and `/care/requests/:id` — Track requests and accept, decline, cancel, or support them
- `/verification/household` — Mock household verification
- `/care/requests/:id/attendance` — Mock attendance, feedback, complaints, and replacement requests

### Role-based dashboards

- Client: `/dashboard/client`, `/dashboard/client/orders`
- Caregiver: `/dashboard/caregiver`, `/dashboard/caregiver/assignments`, `/verification/caregiver`
- Operations admin: `/dashboard/operations`, `/dashboard/operations/manage`, `/dashboard/operations/requests`
- Super admin: `/dashboard/admin`, `/dashboard/admin/manage`

## Authentication development mode

Set `VITE_AUTH_API_URL` in `.env` using [.env.example](./.env.example) to connect the UI to a real auth service. The expected backend endpoints are:

- `POST /auth/register/client`
- `POST /auth/register/caregiver`
- `POST /auth/login`
- `GET /auth/me`
- `PATCH /auth/me`
- `POST /auth/logout`
- `POST /auth/forgot-password`

## Phase 1: Public Homepage Development

The first phase focused on designing and developing the public-facing homepage of Jivaa, establishing the platform's visual identity and providing users with easy access to its two primary services: baby and elderly care products, and professional caregiver hiring.

The homepage was developed using React.js, Vite, Tailwind CSS, and React Router, following a modern, responsive design approach with a consistent Mint & Lavender color theme.

# Key Features Implemented

- Responsive Navigation Bar: Developed a two-row navigation system providing access to shopping categories, caregiver services, user authentication, and the shopping cart.

- Hero Section: Designed a split hero banner highlighting Baby Care and Elderly Care services, with separate calls-to-action for shopping and hiring caregivers.

- Trust Highlights: Added four individual cards showcasing the platform's key trust factors and service benefits.

- Shop by Category: Created separate Baby Care and Adult Care sections with eight product categories for easy product discovery.

- Caregiver Services: Introduced dedicated service cards for hiring professional nannies and elderly attendants.

- Featured Products: Developed a product showcase with category filters (All, Baby Care, and Adult Care), product pricing, and Add to Cart functionality.

- How Jivaa Works: Implemented an interactive two-tab section explaining the shopping process and the caregiver hiring workflow, including admin-managed verification and allocation.

- Footer: Designed a multi-column dark teal footer containing brand information, shopping navigation, caregiver services, contact details, and policy links.

# Technical Highlights

- Component-based React architecture.
- Reusable UI components and centralized design tokens.
- Responsive layouts for desktop, tablet, and mobile devices.
- React Router for frontend navigation.
- Mock product data for displaying featured products.
- Consistent Mint & Lavender design system across all homepage sections.
- Outcome: Successfully developed a responsive public homepage that introduces Jivaa's services, establishes its brand identity, and provides users with an intuitive entry point into the platform.

## Phase 2: E-Commerce Product Listing Development

The second phase focused on developing Jivaa's e-commerce product listing functionality, enabling users to explore and discover baby care and adult hygiene products through an organized and user-friendly shopping interface.

A dedicated product catalog was implemented with separate browsing experiences for Baby Care and Adult Care products, supported by reusable React components and interactive filtering functionality.

# Key Features Implemented

- Product Catalog: Developed a centralized product listing interface containing 16 sample products across baby care and adult care categories.

- Category-Based Browsing: Implemented separate browsing routes for Baby Care and Adult Care products, with support for individual product categories.

- Product Search: Added search functionality to help users find products by name and relevant information.

- Category Filtering: Enabled users to filter products according to their selected product categories.

- Price Filtering: Implemented price-based filtering to help users find products within their preferred budget.

- Stock Availability Filtering: Added filtering options to distinguish between available and unavailable products.

- Product Sorting: Enabled sorting based on relevant product attributes, including price.

- Reusable Product Components: Developed reusable components such as ProductCard, ProductGrid, and ProductFilters to maintain consistency and simplify future development.

- Add to Cart: Integrated product cards with the shopping cart functionality, allowing users to add selected products to their cart.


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
