# MAISON — Contemporary Luxury Fashion & Lifestyle

> **Luxury, with a little more life.**

**MAISON** is a full-featured, interactive luxury fashion and lifestyle e-commerce frontend crafted with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **React Router v7**, and **Framer Motion**. Designed around a warm ivory palette (`#FAF7F2`) punctuated by coral, lavender, cobalt blue, and butter-yellow accents, the storefront spans 10 routes, 24 curated products priced in INR (`₹`), persistent cart & wishlist state, and a verified 138-test Playwright E2E suite.

---

## Preview

### Desktop Storefront (`1440px`)

![MAISON Desktop Homepage](docs/screenshots/home-1440.png)

### Shop Archive, Product Details & Demo Checkout

| Shop Archive & Multi-Filters | Product Details & Gallery |
| :---: | :---: |
| ![MAISON Shop Page](docs/screenshots/shop-1440.png) | ![MAISON Product Detail Page](docs/screenshots/pdp-1440.png) |

| Slide-Out Shopping Bag | Demo Checkout Flow |
| :---: | :---: |
| ![MAISON Cart Drawer](docs/screenshots/cart-drawer-1440.png) | ![MAISON Demo Checkout](docs/screenshots/checkout-1440.png) |

### Responsive Mobile & Tablet Views

| Tablet (`768px`) | Mobile (`390px`) | Narrow Mobile (`320px`) |
| :---: | :---: | :---: |
| ![MAISON Tablet 768px](docs/screenshots/home-768.png) | ![MAISON Mobile 390px](docs/screenshots/home-390.png) | ![MAISON Narrow Mobile 320px](docs/screenshots/home-320.png) |

---

## Key Features

- **10 Complete Routes:**
  - `/` — 11-section editorial homepage (Announcement Bar, Sticky Navbar, Hero Campaign, Shop by Category, New Arrivals, Featured Collection, Promo Banner, Trending Products, Brand Story, Newsletter, Footer)
  - `/shop` — Full 24-product archive with URL-synced search, category, color, size, price range filters, and 5 sort modes
  - `/category/:slug` — Dedicated collection pages for `accessories`, `clothing`, `jewellery`, and `lifestyle`
  - `/product/:slug` — Interactive multi-image gallery, color/size variant selectors, stock badges, craft specifications, and related products
  - `/wishlist` — Persistent saved items with one-click **Move to Bag** and clear actions
  - `/cart` — Full shopping bag with quantity steppers, line-item totals, ₹5,000 complimentary shipping threshold indicator, and order summary
  - `/checkout` — Accessible validated shipping & delivery form (Standard, Express, Mumbai/Delhi Atelier Pickup) for non-payment demo orders
  - `/order-success` — Refresh-persisted demo order confirmation receipt (`MSN-*`)
  - `/about` — Atelier philosophy, Mumbai & New Delhi studio info, plus anchored customer service sections (`#shipping`, `#returns`, `#care`, `#faq`, `#contact`)
  - `*` — Custom editorial 404 recovery page
- **Global Navigation & Overlays:** Sticky scroll-aware navbar, desktop Shop Mega Menu, animated Mobile Navigation Drawer with focus trap, live Search Overlay with instant product & curation matches, Slide-Out Cart Drawer, and Scroll-to-Top button.
- **Persistent Client State:** `CartContext`, `WishlistContext`, and `lastOrder` safely persisted to `localStorage` with runtime schema validation and self-healing against malformed storage.
- **Motion & Accessibility:** Purposeful Framer Motion transitions wrapped in `<MotionConfig reducedMotion="user">`, semantic landmarks, keyboard navigation, ARIA modal focus traps, and verified zero horizontal overflow from `320px` to `1440px`.

---

## Tech Stack

- **Framework:** React 19 + TypeScript 5.9 + Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with CSS custom design tokens (`Cormorant Garamond` + `Plus Jakarta Sans`)
- **Routing:** React Router v7 (`react-router-dom`)
- **Animations:** Framer Motion (`framer-motion`)
- **Icons:** Lucide React (`lucide-react`)
- **Testing:** Playwright (`@playwright/test`) — 138 automated E2E tests across 4 tiers

---

## Getting Started Locally

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

### Verification Commands

```bash
# TypeScript typecheck
npm run typecheck

# ESLint check
npm run lint

# Production build (outputs to dist/)
npm run build

# Preview production build on http://localhost:4173
npm run preview

# Run Playwright E2E suite (138 tests)
npm run test:e2e
```

---

## Deploying to Vercel

This repository includes [`vercel.json`](vercel.json) with SPA rewrites so all 10 client-side routes work cleanly on refresh:

1. Import this GitHub repository into [Vercel](https://vercel.com/new).
2. Keep the **Vite** framework preset (`npm run build` → `dist`).
3. Deploy.

> *Note: MAISON is a frontend showcase application. Checkout and newsletter forms operate purely in demo mode with no real payment processing or external transmissions.*
