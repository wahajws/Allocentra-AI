# Allocentra AI

Allocentra AI is a frontend-only proof of concept for an AI-powered capital matching and investor diligence platform.

The POC demonstrates a versatile private-markets workflow where any entity can:

- raise capital,
- deploy capital,
- do both from the same profile,
- upload simulated diligence documents,
- receive AI-assisted valuation support,
- generate investor-ready dossiers,
- review source-backed risk and IC readiness,
- match with investors, LPs, family offices, PE firms, private credit funds, hedge funds, funds of funds, strategic buyers, co-investors, and operating companies.

## Current POC Scope

This is a static frontend simulation. It does not call a backend, process real files, or run real AI models yet.

Included simulated modules:

- AI Deal Intelligence
- Profile dossier
- Document processing workspace
- AI processing and verification
- Financial model vetting
- Valuation and scenario support
- AI match intelligence
- Opportunity review queue
- Investor memo
- Data room readiness
- Deal room
- Admin review

## Local Development

```bash
npm start
```

Then open:

```text
http://localhost:4173
```

## Vercel Deployment

This repository is configured for Vercel.

Build command:

```bash
npm run build
```

Output directory:

```text
dist
```

Vercel will run the build script and deploy the static files from `dist/`.

## Project Structure

```text
investor-platform-poc/
  index.html
  styles.css
  app.js
scripts/
  build.js
  serve.js
vercel.json
package.json
```

