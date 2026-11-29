# SparesHub — Marketplace Demo Prototype

Live URL: **https://deepmindq.github.io/automobile/demo/**

A fully client-side, no-backend prototype of the multi-vendor car spare parts
marketplace described in the Automotive Marketplace discovery questionnaire and
the client's "Suggested Questionnaire Responses" draft (Nov 2026). Every screen
runs on mock data embedded in `data.js` — nothing is sent anywhere, and the
buyer journey is persisted in the browser's localStorage only.

## What to demonstrate (suggested 5-minute walkthrough)

1. **Home** — Maharashtra pilot framing (Pune & PCMC), day-one category set,
   blueprint hero with part callouts, EN / हिंदी / मराठी switcher.
2. **My Garage → Search** — save a vehicle, then filter the catalogue by exact
   fitment ("Fits my Swift 2018"). Universal-fit parts are labelled, never
   mixed with vehicle-specific listings.
3. **Product page** — multi-vendor Buy Box ranked exactly per the agreed policy:
   verified fitment & stock first, then landed price, delivery estimate, seller
   performance. Sponsored offers are labelled and never outrank organic ones.
   Refurbished offers (Grade A/B) are separated, with the prohibited-parts
   exclusion note. Click any italic **i** for the policy behind each element.
4. **Cart → Checkout → Order** — guest checkout with mobile OTP (demo OTP
   4821), multi-seller split shipment, online payments only (COD marked
   post-pilot), order timeline with per-package tracking and a delivery gauge.
   "Simulate next status" advances the shipment for demo purposes.
5. **Role switcher (top-right)**:
   - *Garage / B2B* — wholesale slabs (−8% / −14%) applied automatically.
   - *Seller portal* — 4-business-hour acceptance SLA with live countdown,
     stock-sync status, Buy Box wins, T+3 payouts, TCS shown as indicative.
   - *Admin console* — GMV (with the agreed definition on hover), KYC and
     fitment-correction approval queues, zero-result search gap report, daily
     ops snapshot, dual-approval compliance notes.

## Design decisions carried over from the client's answers

- Launch geography, categories, seller verification, buy-box ranking, refurb
  grading, payment scope, SLAs, GMV definition, TCS caution, prohibited-parts
  list — all mirror the 26-section response document.
- Buyer role defaults to a Maruti Swift 2018 (petrol) saved in My Garage.
- Prices are INR, GST-inclusive, with HSN codes on listings.

## Localization

- **Full trilingual UI**: English / हिंदी / मराठी — every screen (buyer journey,
  garage, RFQ, seller portal, admin console, footer, toasts and the italic-i
  policy tooltips) switches language, not just the header.
- Marathi is genuine मराठी भाषा (आहे / करा / तुमचे / पहा), not Devanagari-scripted
  Hindi. Catalogue data (part names, brands, OEM numbers) and trade acronyms
  (GST, SLA, Buy Box, KYC, SKU) stay in English, as is standard on Indian
  marketplaces.
- Implemented as a DOM post-render pass (`DEMO.loc` in data.js + `localize()`
  in core.js): ~340 exact strings + ~40 pattern rules per language,
  whitespace-safe around inline elements.

## Motion & polish

- Branded splash (once per session, skippable, honours prefers-reduced-motion)
- Scroll-reveal system with per-grid stagger, page transitions, count-up stats
  and KPIs, animated hero (floating car, spinning wheels, pulsing hotspots,
  drifting orbs, typewriter search placeholder)
- Micro-interactions: button ripples, card shine sweep, hover lifts, spring
  toasts, cart-badge bump, step pops, confetti on order confirmation
- Accessibility: focus-visible rings, localized aria labels, and a
  prefers-reduced-motion kill-switch for every animation

## Files

| File | Purpose |
| --- | --- |
| `index.html` | App shell (header, footer, ribbon) |
| `styles.css` | Design system — carbon & signal-orange automotive theme |
| `data.js` | Mock catalogue, sellers, vehicles, seed orders, i18n strings |
| `core.js` | State, helpers, icons, SVG product art, gauges |
| `views.js` | All screens (home, search, product, garage, cart, checkout, orders, RFQ, seller, admin) |
| `app.js` | Hash router, actions, event wiring |

No build step, no dependencies, no backend. Static hosting only.

## Scope notes (what is intentionally mocked)

- Search, filters, cart, checkout, orders and role dashboards are real
  client-side flows; all data is sample data.
- Payment, SMS/OTP, invoices and courier tracking are simulated with toasts
  and static text — the production build wires these to the selected gateway
  and logistics partners (per the provider-validation dependencies).
- The questionnaire app at the repository root is unaffected by this demo.
