# Original 120-point programme and expanded 500-point register

The original 120 was an allocation across seven workstreams, not a list of 120 individually numbered requirements. The expanded register contains 500 individually numbered requirements. This matrix links the seven allocations to the relevant U IDs; it does not invent a second set of 120 or claim 620 independent completions. A requirement is accepted only after its applicable code, functional tests and visual acceptance (where applicable) are available. The current 500-point status classifications remain preliminary.

| Original area | Allocation | Relevant expanded IDs | Visual evidence |
|---|---:|---|---|
| Homepage transformation | 35 | U001–U040, U141–U160 | Before/after homepage, category and Grade A screenshots |
| Search and catalogue experience | 20 | U061–U100 | Catalogue screenshot and storefront regression tests |
| Product detail and comparison | 20 | U101–U180 | Product screenshot, offer/price regression |
| Cart, checkout and customer account | 15 | U181–U300 | Cart model regression; browser checkout and real backend still outstanding |
| Admin BI | 15 | U301–U400 | Admin screenshot, BI model tests; live data and role security outstanding |
| Dealer BI | 10 | U401–U440 | Dealer screenshot, BI model tests; authenticated writes outstanding |
| Mobile, accessibility and performance | 5 | U441–U500 | Mobile screenshots, overflow and error checks; full accessibility/performance acceptance pending |
| Total | 120 | 500 expanded requirements (overlapping) | Not final acceptance |

## Specific source evidence for latest batches

| Requirement | Evidence | Verification gate |
|---|---|---|
| U078 Search pagination stability | a31a35c: pageInfo and catalogue navigation | 33-check regression suite includes last-page and bounded-page tests |
| U091 Delivery estimate filter | a31a35c: eligibleOffers | Same-offer combined constraint test |
| U094 Delivered-price sorting | a31a35c: selected offer sort | Storefront delivered-price sort check |
| U160 Refurbished grid visual acceptance | d3f2bde: signature.css and Grade A grid | Chromium grid geometry and 10 unique product checks; screenshot review pending |
| U162 Shipping fee breakdown | d3f2bde: product delivered price panel | Chromium product detail check |
| U018–U020 Desktop/tablet/mobile visual acceptance | d3f2bde: homepage composition | Desktop and mobile screenshots; tablet and performance pending |
| U442–U445 Colour, spacing and card design | d3f2bde: signature.css | Visual review; contrast and broader consistency checks pending |
| U489–U491 Browser and visual testing | tests/visual.cjs, visual workflow | Check actual workflow and artifact; not full browser E2E |

## Evidence policy

No completion credit solely for adding a document, a UI label or a screenshot. For every future implementation batch, record specific U IDs, commit, test name/result, outstanding limitations and a screenshot link for visual changes. Do not count overlap twice or accept external integrations using captured records. Keep the developer-facing evidence separate from storefront navigation.
