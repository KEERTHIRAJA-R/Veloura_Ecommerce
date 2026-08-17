# VELOURA — Boutique E-commerce Assessment

## Architecture

React + TypeScript + Vite
        ↓
API service (`src/services/api.ts`)
        ↓
JSON Server (`localhost:3000`)
        ↓
`db.json`

## Run the project

### Terminal 1 — API / database

```bash
npm install
npm run server
```

JSON Server will run at:

`http://localhost:3000`

### Terminal 2 — React

```bash
npm run dev
```

Or run both together:

```bash
npm install
npm run dev:all
```

## Demo accounts

Customer:

```text
customer@veloura.test
password123
```

Admin:

```text
admin@veloura.test
admin12345
```

## Updated features

- **30 boutique products, each with its own dedicated image URL** across Dresses, Sets, Outerwear, Bottoms and Knitwear
- **Admin Logout** button in the admin dashboard
- Product seed data is also embedded in the frontend fallback so the catalog works immediately

## Database

`db.json` is intentionally separate from the React source.

Collections:

- users
- categories
- products
- orders

This makes the project easier to explain in the interview because the frontend is separated from the data/API layer.

## Important production note

JSON Server is a mock API for the assessment. A production implementation should use a real backend and database, server-side authentication/authorization, password hashing, transactional stock updates, payment processing, and secure password-reset tokens.


## Product images
Every one of the 30 products now has its own image URL. No product intentionally reuses another product's image URL.


## UI enhancements
- Product entrance animations and staggered catalog loading
- Image hover shine and zoom interactions
- Floating hero/editorial imagery
- Animated announcement strip
- Animated footer marquee
- Responsive footer with Shop, Help, Contact and About links
- Help Centre, Contact and About pages
- Newsletter interaction


## Gender collections
The catalog is now separated into **Women, Men and Kids**. Every product has a `gender` field in `db.json`, and the storefront provides dedicated collection navigation plus category filtering within each collection.


## Final storefront layout
1. Logo + Home + Men + Women + Kids + Login/Sign Up
2. Search bar + Filter + Cart utility bar
3. Animated rotating hero posters
4. Limited-time discount banner
5. Shop-by-collection section
6. New arrivals
7. Top-selling products
8. Contact / Help / About / Newsletter footer


## Rebuilt working version

The previous `App.tsx` had inconsistent state/component edits from iterative updates. This version replaces it with a clean single application flow.

### Start

```bash
npm install
```

Terminal 1:
```bash
npm run server
```

Terminal 2:
```bash
npm run dev
```

Or:
```bash
npm run dev:all
```

### Demo login

Customer:
`customer@veloura.test` / `password123`

Admin:
`admin@veloura.test` / `admin12345`

### Included

- Home / Men / Women / Kids
- Search, category filters and cart
- Animated hero posters
- Discount banner
- 30-product catalog
- Product detail + size selection
- Wishlist
- Cart quantity and stock validation
- Checkout validation
- Order confirmation and history
- Admin dashboard, stock editing and order statuses
- Admin logout
- Contact / Help / About / Newsletter
- Separate `db.json` JSON Server database


## Collection update
Women, Men and Kids each have 8 dedicated products. The same catalog is synchronized in `db.json` and the frontend fallback data.


## Collection issue fixed
The storefront now uses a versioned catalog localStorage key (`products_2026-08-17-v3`) so an older browser cache cannot override the corrected Men/Women/Kids catalog. Gender/category comparisons are also normalized for case and whitespace.


## UI blank-screen fix
The blank UI was caused by a render-time `ReferenceError`: the Home component used `collectionCounts` without receiving it as a prop from App. The prop is now passed correctly. A React error boundary was also added so future render errors show a recovery screen instead of a completely blank page.


## Clean rebuild
The application was reworked to remove the malformed `useMemo` expression that caused the Vite/Babel `Identifier 'products' has already been declared` parser error. The product filtering block is now explicit and valid TypeScript, and the main state declarations were checked for duplicates.
