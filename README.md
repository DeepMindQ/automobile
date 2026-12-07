# Fixit Drive — Marketplace Demo (v3)

Pure front-end prototype for the **India Automobile Spare Parts Marketplace** discovery
(client: **Vinod Singh · Fixit drive**, ref **AMD-2026-1029 v2.0** — 459/480 decisions confirmed).
No backend, no build step: open `index.html` and everything runs in the browser.

**Positioning:** *The most trustworthy parts source* (MKT-101) — promise: **the correct part, the first time** (Q104).

## What's inside (all wired to confirmed discovery answers)

| Area | Highlights | Discovery refs |
| --- | --- | --- |
| Catalogue | **127 parts** across 18 categories; 6 conditions — Genuine OEM, OES, Certified Refurb Grade A, Tested Salvage Grade B, Repaired Grade C, Salvage | Q011 Q012 Q041 |
| Fitment | Brand → model → year → fuel cascade (**21 brands, 175 models**), VIN decode (beta), incompatible parts always hidden, incompatible checkout **blocked** | Q026 Q028 Q118 FIT-101 |
| Offers | Multi-seller buy box — cheapest by default, buyer may override; offers table shows price, condition, stock, delivery, rating, warranty, location, inspection status | CMP-101 CTL-101 Q184 |
| Trust | Independent inspection (A/B/C evidence: 360°, bench video, serial photo, replaced-parts list), provenance checks, serial-photo idea, anti-counterfeit, fitment guarantee | Q042-044 Q216 Q219 Q367 GRD-101/105 |
| Cart & checkout | Multi-seller split shipments, marketplace coupons, GST-inclusive pricing, guest checkout, OTP (demo **4821**), UPI/Card/Net-banking, full-advance on high value | Q240 Q291 Q293 Q116 Q061 Q250 |
| Orders | Timeline (placed → accept ≤24h → dispatch w/ photos → OTP delivery → delivered), invoice + reorder, condition-wise returns, WhatsApp opt-in | Q242 Q264 Q268 Q247 Q245 |
| Garage (B2B) | Dedicated workspace: OEM quick-order pad, ex-GST contract pricing, credit limit, paid priority support | Q339 Q294 Q253 Q307 |
| Seller Center | Listings, 24h accept queue, settlements after return window (PDF), competitor price watch, 4 subscription plans, PPC ads with daily caps | Q256 Q157 Q296-300 SUB-101 |
| Admin | Founder's daily summary (orders/value, new sellers/buyers, **live fitment-search failures**, returns, payouts, catalogue gaps), charts, seller approvals (7-day appeal), refunds, audit log | RPT-101 Q415 Q322/323 Q312 Q314 |
| Support | Phone/WhatsApp/Email/Ticket, 2-hour first response, FAQ, trackable tickets | Q304 SUP-101/102 |
| Languages | **EN / हिंदी / मराठी (true Marathi lipi)** across the whole UI incl. categories, policies, FAQ, plans | Q117 Q341 |

## Pages (hash routes)

`#/home` · `#/search` · `#/product/P01` · `#/cart` · `#/checkout` · `#/order/:id` · `#/orders` ·
`#/garage` · `#/wishlist` · `#/compare` · `#/rfq` · `#/seller` · `#/workspace` · `#/admin` ·
`#/support` · `#/trust` · `#/policy/returns|warranty|privacy`

## Demo affordances

- OTP is always **4821** · "Demo: advance status" pushes an order along its timeline
- Seller Center signs you in as *Pune Genuine Parts Co.*; role switch lives in the header
- Everything persists in `localStorage` (key `fixitdrive_v3`)

## Files

`index.html` · `styles.css` + `styles-x.css` · `data.js` (all data) · `core.js` (state/router/search/fitment) ·
`views.js` (home/search/product) · `views2.js` (cart/checkout/orders/garage/wishlist/compare/rfq) ·
`views3.js` (seller/workspace/admin/support/trust/policies) · `app.js` (actions) · `img/` (136 photos)

*Sample data only — no real transactions. The main questionnaire app at the repo root is untouched.*

## Backend (production build)

A fully functional PHP + MySQL backend for this storefront (catalog, OTP login, cart,
coupons, orders, stock, Razorpay payments, admin console) is available as the
`spareshub-godaddy-package.zip` deliverable — see `README-DEPLOY.md` inside it for
cPanel/GoDaddy setup. This demo remains 100% static and works standalone.

## Investor experience update

Homepage now centres on vehicle and OEM search. The former top ribbon has been removed; the order and role links remain under Investor walkthrough. Catalogue loading no longer rerenders an actively used screen. Product estimates use the existing single-item cart delivery rules (₹499 bulky, ₹79 below ₹499, ₹150 remote). Model-only matching is not dealer-confirmed fitment. The PHP/MySQL package is not in this branch; GitHub Pages is static. No dealer verification, production payments or backend deployment is implied.

### Interactive order workspace (browser-only)

`tour/operations.html` adds a shared sample order across buyer, Dealer A, Dealer B, finance, and admin. Order events, independent tracking, mirror return, partial refund, payout reconciliation and operational queues persist locally. It is separate from the real storefront cart and original captured portal pages, and cannot process actual money or shipments. Role selection is a demo switch, not authentication. Do not put real customer information in this workspace. Model test: `node tour/operations-test.cjs`.

PHP/MySQL integration remains a separate acceptance gate: connect the actual developer backend and staging database, enforce server-side role permissions, transactions and idempotency, verify courier/payment sandbox, link the real cart and audit trail, and run end-to-end tests. No credentials or private dealer data belong in this public repository.

### Business workspace and storefront visual upgrade

The storefront includes automotive system navigation, category/editorial collections, brand-to-vehicle selection and refined catalogue/product layouts. The admin and dealer workspaces expose all 15 and 9 existing captured screens through grouped sidebar navigation. Table filters, numeric/text sort, status distribution, CSV export (formula escaped) and print work on captured records; original mutation controls remain disabled because the PHP/MySQL backend is not in this repository. No production credentials or actual BI vendor integration is included.

### Commerce enrichment

Ten distinct in-stock Grade A products are selected (five columns on wide screens). Condition-scoped cards preserve the selected offer index and price. Added vehicle system explorer, active-garage recommendations, maintenance category planner, local price watch and recent history, quick view, larger image and specification download, reference alias search and technical comparison. Catalogue model match does not imply engine-level compatibility. The planner uses category browsing rather than invented service intervals. Browser-local features are not backend notifications or live dealer integrations.

### Additional buying and reporting tools

Added local photo request preparation (no recognition or network transmission), a service-kit selector with stock and model-match checks, one-column reference CSV lookup, dealer-scoped product cards, filtered numeric reporting, report focus mode and local saved report views. The sample order/price information is not live. Server-side messaging, authenticated data and dealer workflows still need the production backend.

### Expanded storefront assurance

Added stock-aware and condition-aware search, delivered-price sorting, list/grid layout, responsive filters, saved search, offer filters, technical comparison differences, product sharing and printing, saved-for-later cart, checkout validation and stock-aware bundle/reorder operations. These are local catalogue features; payment, availability and fitment require server verification.

### Intelligence studio

Six dedicated admin and five dealer analytical workspaces are generated from the captured tables, with source-module navigation, grouped charts, data tables, and read-only status-based order boards. Native XLSX export creates a ZIP/Open XML workbook with formatted headers, frozen first rows, filters, numeric cells and a report-context sheet. No external BI library or licence required. Captured row totals are not treated as complete period totals. Operational mutations still require authenticated backend.

### Mobile and catalogue transition hardening

Added persistent mobile shopping navigation, modal focus management, reduced-motion handling, page titles, stock label correction and stable cart seller/condition identity at catalogue refresh boundaries. Unavailable stored offers can be explicitly removed; checkout does not silently substitute a different dealer. Existing captured catalogue is not authenticated inventory.

### Catalogue discovery and vehicle identity

Added automotive component directory, category landing panels, contextual facet counts, manufacturer search, warranty duration filter, exact OEM relevance ranking, deterministic spelling suggestions, keyboard suggestions, owner-entered vehicle details, stable garage identity, confirmation before removal, local recent-search privacy and reference copying. No engine-level fitment or VIN resolution is inferred.

### Interactive analytical exploration

The intelligence workspaces now support grouping compatible categorical columns, chart-to-table group filtering, sum/average/count calculations, chart/table presentation, saved analysis configurations and an additional grouped-analysis worksheet in native Excel exports. Source data remains captured and read-only.

### Offer-level search integrity and pagination

Search constraints now apply to one eligible seller offer rather than mixing price, delivery and warranty across unrelated offers. Search cards, product links and cart actions retain that offer. Full catalogue uses 24-record pages with direct page selection and no fixed 2,400-record ceiling. Missing product images use an explicit unavailable state rather than a substitute photograph.

### Signature automotive visual release

Recomposed homepage with separate photographic feature panel, compact automotive system shortcuts, reordered buying sections, consistent product card identity and a high-contrast refurbished collection. Preserves ten Grade A products in five desktop columns. Product detail includes a delivered-price breakdown. Business report visual styling is strengthened. The browser workflow captures real page screenshots, not design mockups.
