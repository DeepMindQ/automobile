# Automotive Business Discovery

Live at: https://deepmindq.github.io/automobile/

Upload `index.html`, `app.js`, `questions.js`, `hints.js`, `pdf.js` and `.nojekyll` to the root of DeepMindQ/automobile. In Settings > Pages choose Deploy from a branch > main / root > Save.

422 project-specific questions, 52 modules, 33 proposed workflows. Local autosave, review, reset, JSON backup/restore, direct PDF download and browser print fallback. Direct PDF uses Latin ASCII transliteration; use Print / Unicode PDF for other scripts. Share PDF uses native file sharing where supported, otherwise downloads and opens email. Attach the downloaded file manually when using email. No backend or automatic email. Public site; do not add confidential information to source files. Browser storage is not encrypted.

## v2 — Precision Cockpit update

- Automobile-themed interface: cockpit header with steering-wheel branding, carbon-fibre texture, racing-stripe accents and checkered-flag details.
- Speedometer gauge on the dashboard shows overall completion with an animated needle and LCD odometer (answered / relevant questions).
- Route map: all 52 business modules as checkpoint cards with completion rings, done tags and one-tap jump.
- Every question has an italic "i" info icon that opens a Mechanic's Note explaining the question in plain language (`hints.js`, 422 notes plus 52 module summaries). Question wording itself is unchanged.
- Tachometer progress strip per module, number-plate style module tags, answered/pending indicator lamps.
- Smoother navigation: animated transitions, jump-to-module dropdown, keyboard shortcuts (Alt+Left / Alt+Right to move, Alt+I for the info note), and a sticky header HUD that always shows progress.
- Review page grouped by module with completion chips and per-question edit links.
