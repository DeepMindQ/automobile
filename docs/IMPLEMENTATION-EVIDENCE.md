# Implementation evidence — current release

Source baseline: `6a6f44d8c4cb62761efddba0a6506dc4414a87cd`.

- Catalogue/garage improvements: `889cbd77fb99e5a573528aad5a83005e6de679c9`.
- BI grouped filtering and workbook enhancements: `6a6f44d8c4cb62761efddba0a6506dc4414a87cd`.
- Targeted storefront/model checks executed in a DOM-stub JavaScript environment: 29/29 passed. This is not a browser test.
- Reproducible Node commands: `node tests/storefront.cjs`, `node tests/bi.cjs`, `node tour/operations-test.cjs`.
- Register status `Implemented / acceptance pending` denotes source-level implementation or partial source coverage that still requires formal item-level testing, not final closure. Unverified items retain their review status. No backend-connected feature is claimed accepted.
- Blocking evidence: this repository is static GitHub Pages. Authenticated PHP/MySQL, genuine seller inspection and fitment data, payment and courier credentials, and production infrastructure are not available here. Browser interaction, mobile visual QA and security acceptance remain mandatory.

## Status calibration

Source coverage is not final acceptance. The register separates partial and external-dependency rows from source-covered rows. Payment gateway integration, authenticated operations, real inventory/financial data, supplier evidence, production infrastructure, and production tests cannot be treated as delivered by the static frontend. The classifications are a preliminary scope review; individual source/test mapping must be checked before acceptance.

## Visual release and proof gate

- `a31a35cdaf77bd7786f3d09643a6f5ed8ec036e3`: offer-level search integrity, 33/33 targeted storefront checks, complete 24-item pagination, explicit missing-image state.
- `d3f2bde3ed22c43ac9252e3eb870afbf2bbb2913`: signature homepage composition, category ordering, visual product cards, high-contrast Grade A collection, item/shipping breakdown and executive BI visual styling.
- Visual workflow compares the actual prior revision to the current release in Chromium at 1440 and 390 px. Artifacts contain before/after home and Grade A screenshots, category, product, admin and dealer screenshots and individual check outcomes. **No visual acceptance until CI passes and the actual screenshots are reviewed.**

## Automotive identity follow-up

Prior browser workflow 47764839901 completed successfully and produced artifact 16035293391. The follow-up replaces the generic photographic feature panel with an original editable SVG vehicle illustration and six direct component navigation links, moves the car explorer directly after shopping shortcuts, and retains the Grade A grid. Browser tests now include the hero image load and six navigation anchors. This is a generic vehicle illustration, not a model-specific engineering drawing or a photograph.

Automotive identity is extended to catalogue and product pages through a shared vehicle-context panel, and My Garage gains a vehicle-led showroom header. The illustration is generic and clearly distinguished from actual part fitment. Visual tests also capture My Garage and check the context panels on inner pages. Formal acceptance depends on the resulting browser run and review.

## Vehicle anatomy and component showroom

Previous inner-page release ea274a6 passed regression and browser acceptance. This batch adds four selectable vehicle perspectives (side/front/rear/system layout), three original illustrative SVG assets, active-vehicle in-stock catalogue counts by system, component navigation, and a technical product showroom with six specification fields and explicit missing-data states. U021–U035, U038–U040 and U108/U118 have additional source coverage; actual model diagrams, genuine photographs and part-specific engineering data remain external dependencies. Browser acceptance extended to perspective switching, image load, actual category navigation and showroom capture; review workflow result before closing.

## Analytical calculation follow-up

Dealer pricing and inventory workspaces now derive listing price gaps, recorded price position, stock threshold status and retail listing value from captured tables; dealer and admin settlement workspaces calculate arithmetic reconciliation differences. Eleven new pure-model checks cover price gaps, thresholds, signed deductions and missing values. U345, U392, U403, U406, U409 have further source coverage, not financial acceptance. Source comparison fields do not prove same-condition market prices; captured retail listing value is not accounting inventory cost. Live settlement and financial integrity remain blocked.

## Vehicle selection visual resolver

Explicit model-to-body-profile mapping, ten body styles with side/front/rear assets, neutral unknown-profile fallback, immediate make/model draft preview, class-adjusted navigation points and selected make/model/year/fuel identity across homepage, catalogue, product and Garage. Draft previews do not navigate using an unconfirmed vehicle. The assets are body-style references, not exact manufacturer drawings. Five new source/model checks and browser selection tests cover distinct profiles, fallback, full vehicle identity, preview, persistence and cross-page images. Extended catalogue unmapped models use a disclosed general fallback; exact per-model manufacturer imagery remains a separate data dependency.

## Catalogue-wide profile audit and authenticity

Added an automatic audit that decompresses the full catalogue in CI, reports all unresolved make/model combinations and checks every side/front/rear/chassis asset path. Garage switching synchronizes the selected vehicle and draft fields, including distinct saved variants. Removed fabricated verified-purchase reviews and fixed percentage distributions from the disconnected product page; local feedback is identified as local, not published. A connected reviews service is unchanged. Actual purchase verification remains outstanding.

## Full-catalogue body-profile mapping and EV reference

CI audit at 55955ac exposed 116 unmapped names in the 305-model extended catalogue. This follow-up maps those exact catalogue names to approximate body styles (including sports coupe/roadster and estate/wagon), and adds an explicit zero-unmapped-model CI gate. The electric chassis reference uses battery/motor/power electronics, not a combustion drivetrain, when Electric fuel is selected. Reference visuals are not OEM-approved drawings and model classification is for visual navigation only. Sources checked for less obvious categories: https://www.citroen.in/models/c3.html ; https://www.hyundai.com/in/en/find-a-car/ioniq-5/highlights ; https://www.autocarindia.com/cars/mg/windsor/specifications . Full model/asset audit and browser acceptance must pass before closure.

## Commercial functionality follow-up

Price watches now use part + seller + condition as the identity, compare only that offer, support local target prices and identify legacy watches without seller identity as non-comparable. Bulk reference enquiries deduplicate normalized references, label ambiguity, and invalidate exports immediately on edits or rejected queries. No external alerts or actual dealer quote submissions are implied. Three additional regression checks cover offer identity and bulk validation. U186–U190 and U197–U199 receive further source coverage, with remote alerts/quotes still external dependencies.

## Unified automotive homepage

Removed the duplicate standalone Car Explorer and repetitive system shortcut panel. The hero now owns one vehicle canvas, four selectable perspectives, system catalogue counts and component navigation. Draft vehicle selection updates that single canvas without changing the active shopping vehicle until confirmation. Added regression and browser assertions for exactly one vehicle canvas across view switching and vehicle selection; retained existing Grade A grid checks. U001/U007/U014/U021/U022/U034/U035/U039/U040 receive additional source coverage; formal design acceptance remains subject to review.

## Homepage collection integrity

The central merchandising selector reserves ten available Grade A cards, prioritises active-model matches, then selects non-overlapping personal, deal and featured records. No invented inspection certification is presented: the Grade A heading remains, with evidence and warranty confirmation guidance. Two additional model checks verify distinct collections and active-vehicle recommendations. Visual test adds duplicate-product detection. U006/U008/U141/U159/U160 receive further source coverage, pending formal acceptance and authentic supplier data.

## Cart integrity and disconnected checkout protection

Added accepted-price snapshots and acknowledgement for stale or legacy prices, 99-unit limit, minimum/expiry checks, bulky freight exclusion for free-shipping coupons, basic Indian PIN-format validation, address completeness, local order duplicate guard, and persisted subtotal/fee/discount breakdown. Removed unconnected card/UPI credential fields and inaccurate SMS message; local checkout remains explicitly non-transactional. U223/U231/U232/U238 receive further source evidence. Actual payment, courier serviceability and tax validation still require provider/backend integration. Six additional model checks target the implemented rules; CI acceptance pending at commit time.

## Local order journey evidence gate

Extended desktop/mobile browser coverage to add a Grade A item, cart, local verification, invalid PIN rejection, address entry, non-credential payment selection, local order confirmation and cart clearing. Order summaries no longer imply tax invoice or payment receipt; new local orders are explicitly identified in list and detail. Corrected invalid PIN and delayed OTP input edge cases. U240/U489/U490 receive targeted browser journey coverage, not end-to-end production acceptance.

## RVR-01A — model-family visual assets

Added 18 curated model-family visual sets (54 side/front/rear SVGs), plus a generic right-hand-drive cabin reference. Distinct paint, glazing, body proportions, wheel stance, light treatment, trim and fascia are used. All assets are original, approximate non-OEM design references, not exact model-year images. The resolver preserves the twelve body-class fallback sets for the remainder of the catalogue. Asset coverage and distinct model-family references are regression-gated. U023/U024/U028/U037 receive additional source evidence; exact OEM imagery remains outstanding.

## RVR-01B — expanded component discovery

Five views: side (12), front (12), rear (10), combustion systems (15), cabin (12); electric systems replace the combustion list (12). Numeric markers have hover/focus labels and a scrollable numbered directory with catalogue counts. Each link includes category, optional component query, in-stock filter and confirmed vehicle filter. Draft previews remain non-navigable. The lists cover all 18 catalogue categories across combustion and EV contexts. Counts use actual loaded catalogue matching, not assumed component availability. Markers are conceptual, not fitment/installation instructions; some catalogue queries legitimately return zero results. Browser and source tests updated; formal acceptance depends on CI results.

## Full-catalogue intelligence workstream

Added Admin-linked full-catalogue analytics using the actual compressed public catalogue and checked-in image file inventory, independent of small captured Admin tables. Includes eight KPIs, responsive category bars, 305-model × category explicit available coverage, separate universal records, condition/dealer/stock breakdowns, same-part/same-condition price gaps, missing-reference/image/model-link queue, duplicate reference candidates, shared-image checks, five scope filters, and ten-sheet Excel export. U341–U352, U354, U358–U360, U407/U409 have further source coverage. Counts represent sample catalogue, not audited dealer stock or verified fitment; price gaps are not live. Full-data reconciliation and browser filter/export tests added. Image inventory is tied to this repository revision and should be regenerated for future image changes.

## Captured business date slicers and measure reconciliation

Added explicit full-date field selection, inclusive date range, day/month/year grouping, period report, local saved view, and recorded-date worksheet exports in Admin and Dealer workspaces. Only unambiguous complete dates qualify; partial dates are excluded rather than inventing the year. Status distribution responds to search, group and date scope; numeric KPI respects selected sum/average/count. Eight date tests plus browser date-filter/saved-view journey added. U308/U310/U317/U318/U332/U397/U402 receive partial coverage, not full live historical BI acceptance.

## Homepage commerce architecture

Merged repeated category and directory sections into one 18-system expandable component grid with available-part counts and active-vehicle/stock-aware routes. Added four goal-based shopping journeys, section jump controls, scoped local recent searches, loaded catalogue KPIs, five condition education/availability cards, and a compact buying-assurance panel. Removed repeated generic how-to image tiles and unsupported contact details from homepage; support route remains. Recent products exclude main collection duplicates. New source and browser checks cover counts, navigation, directory uniqueness and filter links. U006/U009/U010/U013/U016/U017/U018 receive additional source coverage, not blanket completion. New localized headings are partial, not complete multilingual translation.

### Date slicer browser defect correction

Run 47776201073 failed two browser date-slicer checks. Order IDs and dates in adjacent nested nodes were concatenated by textContent, causing full-date detection to fail. Date-specific cell extraction now inserts node boundaries consistently for options, range filtering, period grouping and completeness counts. Browser test explicitly requires the Order date option before selection. Acceptance pending rerun.

## Premium homepage follow-up A

Added make/model landing pages with independent catalogue scoping, local Hindi/Marathi component synonyms and Unicode search, delivery PIN estimate (not courier serviceability), workshop procurement workspace, technical comparison tied to the selected offer, owner-defined local maintenance reminders and EV-aware service-kit categories. Knowledge centre and homepage entry points added. Genuine exact generation images, verified dealers, external notifications and live delivery are not implied. Four new regression checks. Browser acceptance pending.

## Premium homepage follow-up B

Added scheduled browser-local Admin campaign editor, safe destination whitelist and same-browser preview; expanded exterior angle selector (three reference views, not a true 360-degree render), exact make/model/year/fuel approved-media resolver (empty registry until rights-cleared assets supplied), guided identification instructions and dealer storefront scope with unsupported verification claims removed. Existing photos are representative; exact generation imagery, photorealistic supplier photographs, genuine customer installation photographs, true 360-degree frame sets, live dealer verification and globally published campaigns remain outstanding. Two regression checks and expanded browser journey added. No actual dealer verification, courier connection or global publication is implied.

## Buyer account local workspace and order history

Disconnected storefront now exposes an explicitly device-only account workspace, local test address CRUD/default selection, checkout address reuse, local privacy clearing, order ID/part-reference search, record-type filtering and pagination. Connected account branch preserved. U267–U270 and U279/U280 have additional local source coverage; real authentication, server account deletion, address synchronization, returns and payment verification remain external dependencies. Four model checks and desktop/mobile browser journeys added. No personal data should be entered in the public disconnected storefront.

## Persistent category menu

The original 18 component categories remain in the primary sticky header. Replaced multi-row wrapping and clipping masks with one horizontally scrollable row, previous/next controls, keyboard Home/End/arrows, selected-category state, retained scroll position, and active-vehicle-aware links. Header height is measured to offset sticky desktop filters and content scrolling. Desktop/mobile browser tests cover scroll persistence, access to the last category and selected-state navigation. CI acceptance pending.

### Local account browser failure correction

Run 47779040051 passed 36 browser checks and failed the two new account address tests at record creation. The address form used a named input `id`, which can shadow the form's DOM id property and prevent the delegated submit handler from matching. Renamed the field to `recordId` and used explicit attribute lookup. Regression rerun required; not yet accepted.

### Balanced fixed category grid

Supersedes the horizontal scrolling implementation at user request. All eighteen categories are visible in nine equal desktop columns and two rows; responsive six-column tablet and three-column phone grids have no horizontal scrolling, arrows, masks or truncated labels. Sticky header and active category/vehicle scoping retained. Browser check validates row counts, geometry, no overflow and pinned scrolling behaviour.

### Browser acceptance follow-up

Run 47779953715 passed 36 checks and failed four desktop/mobile checks. Address creation now works, but the legacy connected-account order-list override replaced the new disconnected order-history view. Restored delegation to the local view when the service is disconnected and kept the search form even for empty history. Category grid geometry and sticky checks reached the final navigation assertion; wait for rendered aria-current state after the hash change, rather than inspecting before render completes. Final acceptance awaits rerun.

## Maintenance kit quantity and checklist functionality

Implemented dedicated oil, air, cabin and additional filter positions, selectable dealer/condition offers, quantities, recorded warranty/stock disclosure, consolidated duplicate quantities, current price/identity validation and existing-cart stock limits. Entire selection is validated before adding; rollback restores cart if a later add fails. CSV checklist exports the actual selected dealer and quantities, not a manufacturer service schedule. U204/U205/U206/U208/U209/U210 receive source evidence, with live stock verification and OEM specification data still outstanding. Three new model checks pending CI.

### Simplified top row

Removed the top header search field by request. Homepage hero search remains, and an in-page catalogue query field preserves category/filter parameters for continued search. Top-row brand and navigation realigned. The eighteen-category grid is unchanged. Added desktop/mobile acceptance checks.

### Autorockz header branding

User-supplied Autorockz road/gear logo integrated as a web-sized transparent PNG (280 × 93, original aspect ratio). Git blob checksum verified against the optimized source asset. Reworked utility bar, logo placement, header actions, cart emphasis, category tile styling and responsive spacing. Preserved fixed nine-by-two desktop grid, no header search, actual catalogue navigation and account controls. Removed rotating unsupported marketing guarantees from utility strip. Header and page title use Autorockz; repository name, internal compatibility identifiers and other application copy remain unchanged. Added branded asset and geometry browser checks.

### Mobile navigation recovery

Mobile header now keeps only compact brand and key actions visible; all eighteen categories open on demand as an equal-width three-column grid and close after navigation. Desktop nine-by-two grid unchanged. Mobile bottom navigation retains Home/Parts/Garage/Cart/Account; floating chat and back-to-top no longer overlay shopping controls (support page remains accessible). Vehicle selector sheets no longer autofocus and open the keyboard, use viewport-limited scrolling, close on route changes and avoid body scroll. Same-route renders preserve scroll position; new routes reset it. Splash dismisses without waiting for external assets. Enlarged touch targets and 16px form fields. Real touch-context browser coverage added. Not device-certified until CI and physical mobile verification.
