# Automotive Business Discovery

Application URL: https://deepmindq.github.io/automobile/

Static client-side discovery application for a proposed pan-India multi-vendor automobile spare parts marketplace. No backend, no database, no tracking: all responses stay in the respondent's browser (localStorage) until exported.

## Structure

| File | Responsibility |
|---|---|
| `index.html` | Shell, styles, print layout |
| `rules.js` | Domains, conditional applicability engine, advisory consistency checks, answer-status semantics, progress computation, executive-summary rules |
| `bank.js` | 422 migrated questions (permanent IDs Q001-Q422 preserved from v1 so existing answers remain valid) with full metadata |
| `bank-extra.js` | v2 coverage additions (scenarios, governance, credit, COD, logistics, priorities) |
| `flows.js` | 33 business workflows with swimlanes and decision points |
| `store.js` | Persistence, v1 migration, backup export/import with validation |
| `app.js` | Interface: welcome, dashboard, modules, question flow, review |
| `report.js` | 27-section discovery report (direct PDF, Unicode print, share, email) |

## Discovery model

- 8 business domains (A-H), 52 modules, ~520 questions with metadata: classification, phase, priority, core flag, background, conditional dependency.
- Core vs Detailed modes; dual progress metrics (questionnaire completion vs business decision resolution).
- Conditional branching on stable question IDs (marketplace model, product conditions, B2B scope, COD, credit, subscriptions, sponsored listings, logistics, inspection).
- Advisory consistency engine flags potentially conflicting decisions; it never overrides answers.
- 50+ scenario questions, 33 confirmable workflows.
- Special response options carry distinct meanings (answered / recommendation needed / deferred / not applicable / yet to be decided).

## Report

The generated PDF contains 27 sections including executive summary (deterministically derived from responses), domain requirement summaries, full Q&A register, workflow confirmations, open decisions, inconsistencies, risks and a recommended discussion agenda. Partial reports are supported.

## Privacy notes

- Responses are stored only in the respondent's browser and are never transmitted.
- No passwords, banking credentials, Aadhaar data or document images are collected.
- This repository is public: never commit completed responses, confidential attachments or credentials.
