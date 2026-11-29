# SparesHub — Marketplace Demo Prototype

Live URL: **https://deepmindq.github.io/automobile/demo/**

A fully client-side, no-backend prototype of the multi-vendor car spare parts
marketplace described in the Automotive Marketplace discovery questionnaire and
the client's "Suggested Questionnaire Responses" draft (Nov 2026). Every screen
runs on mock data embedded in `data.js` — nothing is sent anywhere, and the
buyer journey is persisted in the browser's localStorage only.

## What to demonstrate (suggested 10-minute walkthrough)

1. **Home** — Maharashtra pilot framing (Pune & PCMC), 14 categories, brand
   marquee, **Deal of the day** with live countdown and claimed-progress bars,
   FAQ accordion, EN / हिंदी / मराठी switcher.
2. **My Garage → Search** — **cascading Add Vehicle dropdowns (17 makes ·
   106 models)**: pick Make → Model → Year → Fuel → Variant and fitment updates
   across the whole catalogue, including fuel-specific parts (a diesel-only
   filter won't show as fitting a petrol car). Filter the catalogue by exact
   fitment, price band, rating, stock, discount — with removable filter chips.
3. **Product page** — multi-vendor Buy Box ranked exactly per the agreed policy,
   **customer reviews with rating distribution**, **frequently-bought-together
   bundle with one-tap add**, wishlist + compare actions, recently-viewed rail,
   and the policy-backed italic **i** tooltips.
4. **Cart → Checkout → Order** — guest checkout with mobile OTP (demo OTP
   4821), **coupons** (WELCOME10 / SPARE200 / FREESHIP), multi-seller split
   shipment, order timeline with per-package tracking, **Reorder** in one tap,
   and "Simulate next status" to advance the shipment.
5. **Wishlist & Compare** — heart any card (badge in the header), compare up to
   3 parts in a floating tray → side-by-side table incl. fitment for your car.
6. **Support chat** — the floating assistant answers fitment, tracking, coupon
   and returns questions with typing indicator and quick replies.
7. **Role switcher (top-right)**:
   - *Garage / B2B* — wholesale slabs (−8% / −14%) applied automatically.
   - *Seller portal* — acceptance SLA with live countdown, **revenue bar chart
     (14 days)**, category donut, stock-sync status, T+3 payouts.
   - *Admin console* — **GMV area chart (30 days)**, top-seller leaderboard,
     KYC and fitment-correction approval queues, zero-result search gaps,
     daily ops snapshot.

## Design decisions carried over from the client's answers

- Launch geography, categories, seller verification, buy-box ranking, refurb
  grading, payment scope, SLAs, GMV definition, TCS caution, prohibited-parts
  list — all mirror the 26-section response document.
- Buyer role defaults to a Maruti Swift 2018 (petrol) saved in My Garage.
- Prices are INR, GST-inclusive, with HSN codes on listings.
- Catalogue: **71 sample SKUs across 14 categories** (incl. Engine & Cooling,
  AC & Climate, Wipers & Washers, Steering) — a slice of the 2,860-SKU launch
  catalogue described in the responses.
- Vehicle database: **17 makes · 106 models** (2005–2026) with realistic fuel
  and variant options, powering both the dropdowns and model-level fitment.

## Localization

- **Full trilingual UI**: English / हिंदी / मराठी — every screen (buyer journey,
  garage, RFQ, seller portal, admin console, footer, toasts and the italic-i
  policy tooltips) switches language, not just the header.
- Marathi is genuine मराठी भाषा (आहे / करा / तुमचे / पहा), not Devanagari-scripted
  Hindi. Catalogue data (part names, brands, OEM numbers) and trade acronyms
  (GST, SLA, Buy Box, KYC, SKU) stay in English, as is standard on Indian
  marketplaces.
- Implemented as a DOM post-render pass (`DEMO.loc` in data.js + `localize()`
  in core.js): ~450 exact strings + ~50 pattern rules per language,
  whitespace-safe around inline elements.
- v2 additions (deals, reviews, coupons, compare, wishlist, chat, cascading
  garage dropdowns, chart titles) are fully translated in both languages,
  including the FAQ answers and the support-chat replies.

## Motion & polish

- Branded splash (once per session, skippable, honours prefers-reduced-motion)
- Scroll-reveal system with per-grid stagger, page transitions, count-up stats
  and KPIs, animated hero (floating car, spinning wheels, pulsing hotspots,
  drifting orbs, typewriter search placeholder)
- Micro-interactions: button ripples, card shine sweep + 3D tilt, hover lifts,
  spring toasts, cart-badge bump, step pops, confetti on order confirmation
- v2 motion: fly-to-cart ghost, brand marquee (pausable), deal countdown with
  flip ticks, claimed/sold progress bars, bar-chart grow-in, donut segment
  reveal, hero orb parallax on pointer move, back-to-top FAB with scroll-ring
  progress, chat panel spring open, typing-dots indicator
- Accessibility: focus-visible rings, localized aria labels, and a
  prefers-reduced-motion kill-switch for every animation

## Files

| File | Purpose |
| --- | --- |
| `index.html` | App shell (header, footer, ribbon, chat widget, compare tray, back-to-top) |
| `styles.css` | Design system — carbon & signal-orange automotive theme + v2 components |
| `data.js` | Mock catalogue (71 SKUs), car DB (17 makes/106 models), sellers, seed orders, coupons, FAQ, i18n |
| `core.js` | State, helpers, icons, SVG product art, gauges, charts, fitment engine, motion system |
| `views.js` | All screens (home, search, product, garage, cart, checkout, orders, RFQ, seller, admin, wishlist, compare) |
| `app.js` | Hash router, actions, cascading dropdowns, chat bot, deal timer |

No build step, no dependencies, no backend. Static hosting only.

## Scope notes (what is intentionally mocked)

- Search, filters, cart, checkout, orders and role dashboards are real
  client-side flows; all data is sample data.
- Payment, SMS/OTP, invoices and courier tracking are simulated with toasts
  and static text — the production build wires these to the selected gateway
  and logistics partners (per the provider-validation dependencies).
- The questionnaire app at the repository root is unaffected by this demo.
