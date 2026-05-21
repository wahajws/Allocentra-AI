# Allocentra AI Investor Platform POC

This is a frontend-only proof of concept for the AI Investor Platform.

## What It Includes

- Institutional light-theme landing page.
- Demo account selector.
- Multi-profile and multi-intent model.
- Raise capital, deploy capital, and dual-intent workflows.
- Profile dossier with legal entity, directors, shareholders, terms, risks, and document sources.
- Document processing workspace with classification, extraction, cross-checks, confidence, and flags.
- AI processing and verification workspace.
- Financial model vetting with extracted metrics, audit checks, and diligence questions.
- Valuation support with methods, scenario matrix, and assumptions.
- Simulated AI matching engine.
- Opportunity marketplace.
- Investment committee-style memo.
- Data room readiness and access simulation.
- Deal room.
- Admin review dashboard.

## How To Run

Open `index.html` directly in a browser, or run a local static server from this folder:

```bash
python -m http.server 4173
```

Then open:

```text
http://localhost:4173
```

## Demo Notes

This POC does not use a backend, database, real authentication, real file upload, or real AI model. All data and AI behavior are simulated locally in the browser.

Best first demo path:

1. Open the landing page.
2. Launch the demo.
3. Enter as `Startup / Company Raising`.
4. Review `Profiles` to show the full dossier.
5. Open `Documents` to show document classification and processing.
6. Open `AI Processing`, `Financial Review`, and `Valuation`.
7. Open `Matches`, `Investor Memo`, `Data Room`, and `Deal Room`.
8. Switch account to `Multi-Role VC Firm`, `Family Office / Allocator`, or `Platform Admin` to show other perspectives.
