# Automotive Business Discovery

Live at: https://deepmindq.github.io/automobile/

A single-page discovery questionnaire for an India automobile spare parts marketplace. No backend: responses are stored in the browser (localStorage) and exported as PDF or JSON backup.

## Architecture (v2.1 - Precision Cockpit)

- `rules.js` - domains, module gating, answer status semantics, progress computation, conflict advisories
- `bank.js` - the original 422 questions (Q001-Q422) with module metadata and core/detailed scoping
- `bank-extra.js` - 106 additional v2 questions (module-coded IDs such as VIS-101)
- `flows.js` - 33 proposed business workflows with swimlanes and decision points
- `store.js` - v2 persistence layer with automatic migration from the v1 storage key
- `hints.js` - per-question help text (528 notes) shown via the italic "i" info icons, plus 52 module briefs
- `app.js` - application interface (welcome, dashboard, module view, question flow, review)
- `report.js` - PDF generation, sharing and print fallback
- `index.html` - the Precision Cockpit automobile theme

Question wording in the banks is never modified by the UI layer. Existing client answers (Q001-Q422) carry over automatically between versions.

## Interface

- Automobile-themed cockpit: carbon-fibre header, steering-wheel brand, racing-stripe accents, checkered-flag details.
- Speedometer gauge with animated needle shows questionnaire completion; LCD odometer in the sticky header tracks answered questions live.
- Every question has an italic "i" info icon opening a Mechanic's Note that explains the question in plain language; every module has a Module Brief.
- Tachometer-style progress bars, answered/pending indicator lamps, and jump-to-question navigation.
- Keyboard shortcuts: Alt+Left / Alt+Right to navigate, Alt+I for the info note.
- Core and Detailed discovery modes; review page with filters, conflict advisories and workflow confirmation.

## Deployment

All files sit at the repository root; GitHub Pages serves the main branch. In Settings > Pages choose Deploy from a branch > main / root.

## Notes

Direct PDF uses Latin ASCII transliteration; use Print / Unicode PDF for other scripts. Share PDF uses native file sharing where supported. No email is sent automatically. Public site; do not add confidential information to source files. Browser storage is not encrypted.
