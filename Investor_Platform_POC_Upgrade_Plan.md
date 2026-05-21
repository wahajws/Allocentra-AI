# AI Investor Platform POC - Upgrade Plan

## 1. Why The Current POC Needs Upgrade

The current frontend POC demonstrates the basic idea, but it is not yet stakeholder-ready. It looks too generic, too dark, and too lightweight for a venture capital / private markets product.

Main issues:

- The dark theme makes it feel like a crypto dashboard or live-coded demo, not a serious institutional finance platform.
- The landing page is too broad and not enough like a financial product pitch.
- The dashboard is too basic and does not show enough operational or analytical depth.
- Profile pages do not contain enough company, fund, director, ownership, term-sheet, or legal information.
- Document upload simulation is too shallow. It does not show document types, parsing stages, extraction confidence, validation checks, or AI agent outputs.
- Financial analysis is too simple. It needs valuation methodology, assumptions, scenarios, diligence flags, ratio checks, and source references.
- Data room simulation does not show document review workflow in enough detail.
- The AI verification workflow does not explain how documents are vetted.
- Matching output is too simple and does not feel like a serious mandate-based allocator / investor matching engine.

The upgraded POC should feel like a polished institutional SaaS product used by venture capital firms, private equity funds, hedge funds, family offices, funds of funds, founders, and advisors.

## 2. New Design Direction

## 2.1 Theme

Move away from dark theme.

Use an institutional light theme:

- Background: off-white / light grey.
- Main surfaces: white.
- Borders: cool grey.
- Text: charcoal / navy.
- Accent colors: restrained blue, emerald, amber, and red for statuses.
- Avoid neon gradients.
- Avoid oversized futuristic hero typography.
- Use dense, professional layouts.

The UI should feel closer to:

- Carta.
- PitchBook.
- DealCloud.
- AngelList-style investor tools.
- Institutional banking dashboards.
- Private equity diligence workspaces.

It should not feel like:

- Crypto dashboard.
- Gaming UI.
- Generic AI landing page.
- Student project.

## 2.2 Layout

Use more professional application layouts:

- Left sidebar for product modules.
- Top profile/context bar.
- Dense but readable tables.
- Tabbed dossier pages.
- Structured cards with financial data.
- Audit trails and source references.
- Step-based document processing panels.
- Clean data room folders.

Cards should be compact and information-rich. Avoid large empty panels.

## 3. New POC Product Structure

The upgraded POC should be structured around four main workspaces:

1. **Capital Seeker Workspace**
   For startups, companies, funds, hedge funds, and PE funds raising capital.

2. **Capital Provider Workspace**
   For investors, family offices, funds of funds, PE firms, VC firms, hedge funds, DFIs, and institutions deploying capital.

3. **AI Diligence Workspace**
   Shows document processing, verification, financial analysis, valuation, risk review, and memo generation.

4. **Deal Workspace**
   Shows data room, investor questions, term-sheet review, diligence requests, and decision pipeline.

The app must continue to support the multi-intent model:

- Raise capital.
- Deploy capital.
- Raise and deploy.
- Advisor mode.

## 4. Features To Add Or Upgrade

## 4.1 Professional Landing Page

Replace the current landing page with a cleaner institutional pitch page.

Sections:

- Product headline focused on investor readiness and diligence automation.
- Problem: investors waste time verifying incomplete opportunities.
- Solution: AI prepares verified investment profiles before investor review.
- Workflow: upload documents → AI extracts → AI verifies → valuation → memo → matching → deal room.
- Supported profiles: startup, private company, VC fund, PE fund, hedge fund, private credit, family office, fund of funds, advisor.
- Key feature preview: document processing, valuation engine, matching engine, data room, memo generation.
- Demo CTA.

Tone:

- Clear, sober, finance-native.
- Avoid hype words like "futuristic", "magic", "revolutionary".

## 4.2 Demo Account / Profile Selector

Upgrade account cards to show:

- Organization type.
- Available profiles.
- Active intents.
- Sample documents.
- What the demo path will show.

Example:

**NexBridge Capital**

- Profile: VC Fund I
- Intent: raise from LPs + invest in startups
- Documents: fund deck, LPA summary, portfolio construction model, pipeline list
- Demo: fund profile extraction, LP matching, startup mandate matching

## 4.3 Institutional Dashboard

Replace the current simple dashboard with a more technical overview.

Dashboard sections:

- Active profile summary.
- Verification status.
- Data room completeness.
- Financial model review status.
- Term-sheet / deal terms status.
- AI diligence progress.
- Match pipeline.
- Open diligence issues.
- Recent document activity.
- Recommended next actions.

Dashboard should use:

- Tables.
- Status columns.
- Compact metrics.
- Work queues.
- Diligence issue list.
- Source references.

## 4.4 Profile Dossier Page

Add a full profile page for each opportunity.

For a startup/company:

- Legal entity name.
- Trading name.
- Registration number.
- Jurisdiction.
- Incorporation date.
- Website.
- Sector.
- Stage.
- Directors.
- Founders.
- Shareholders / ownership summary.
- Current funding round.
- Instrument: SAFE, equity, debt, RCPS, senior debt, etc.
- Valuation expectation.
- Use of funds.
- Revenue model.
- Traction.
- Customers.
- Competitors.
- Risks.
- Data room status.
- AI confidence score per section.

For a fund:

- Fund name.
- Manager / GP.
- Legal structure.
- Target fund size.
- First close / final close target.
- Minimum commitment.
- Management fee.
- Carry.
- Hurdle, if applicable.
- Fund life.
- Investment period.
- Strategy.
- Sector/geography focus.
- Track record.
- Pipeline.
- LP terms.
- Risk controls.
- Compliance documents.

For a hedge fund:

- Strategy.
- AUM.
- Track record.
- Monthly/annual returns.
- Volatility.
- Sharpe.
- Sortino.
- Max drawdown.
- Liquidity terms.
- Lock-up.
- Redemption frequency.
- Administrator/custodian, if simulated.
- Risk exposure.

For private credit / structured debt:

- Borrower/originator.
- Instrument.
- Yield.
- Tenor.
- Collateral.
- Repayment source.
- Coverage ratio.
- First-loss protection.
- Covenant package.
- Monitoring process.

## 4.5 Document Processing Workspace

This is one of the most important upgrades.

The POC must show different document types and how AI processes each one.

Document types:

- Pitch deck.
- Company profile.
- Investment teaser.
- Executive summary.
- Term sheet.
- SAFE agreement.
- Financial model.
- Cap table.
- Incorporation documents.
- Director/shareholder documents.
- Audited/management accounts.
- Customer contracts.
- Fund deck.
- Fund memorandum.
- LP terms.
- Hedge fund factsheet.
- Risk/compliance documents.
- Website URL.

For each document, show:

- Upload status.
- Document classification.
- Pages/sheets detected.
- AI parser used.
- Extracted fields.
- Confidence score.
- Validation checks.
- Cross-document consistency.
- Missing information.
- Red flags.
- Output destination in profile.

Example processing stages:

1. File received.
2. Document classified.
3. Text/tables extracted.
4. Key fields identified.
5. Cross-checked against other documents.
6. Financial figures normalized.
7. Legal terms extracted.
8. Risk flags generated.
9. Profile sections auto-filled.
10. Human confirmation required.

## 4.6 Document Processing Detail Panel

Clicking a document should open a detailed panel.

Example for **Term Sheet**:

- Instrument: Series Seed Preferred / SAFE / RCPS / senior debt.
- Raise amount.
- Pre-money / post-money valuation.
- Discount.
- Valuation cap.
- Liquidation preference.
- Pro rata rights.
- Board rights.
- Information rights.
- Founder vesting.
- Anti-dilution.
- Drag/tag rights.
- Conditions precedent.
- AI issue flags.

Example for **Financial Model**:

- Sheets detected.
- Revenue forecast.
- Gross margin.
- EBITDA.
- Burn.
- Runway.
- CAC.
- LTV.
- Sensitivity cases.
- Formula checks.
- Hardcoded values.
- Missing assumptions.
- Forecast reasonableness.

Example for **Company Profile / Pitch Deck**:

- Problem.
- Solution.
- Market.
- Business model.
- Team.
- Traction.
- Competition.
- Ask.
- Use of funds.
- Missing investor questions.

## 4.7 Financial Model Vetting Page

Add a dedicated financial model review page.

For startups:

- Revenue forecast by year.
- Growth rate.
- Gross margin.
- Burn rate.
- Runway.
- CAC.
- LTV.
- LTV/CAC.
- Payback period.
- Churn.
- Scenario: base, downside, upside.
- Funding need vs milestones.

For private companies:

- Revenue trend.
- EBITDA trend.
- EBITDA margin.
- Working capital.
- Debt capacity.
- Capex needs.
- Customer concentration.
- Valuation multiple sensitivity.

For funds:

- Fund size.
- Deployment pacing.
- Reserve ratio.
- Number of portfolio companies.
- Average check.
- Follow-on strategy.
- Loss ratio assumptions.
- Gross MOIC.
- Net MOIC.
- IRR.
- Fee/carry impact.

For hedge funds:

- Monthly returns.
- Annualized return.
- Volatility.
- Sharpe.
- Sortino.
- Max drawdown.
- Beta/correlation.
- Liquidity mismatch.

## 4.8 Valuation Page Upgrade

The valuation page needs to show methods and assumptions, not only scores.

Add:

- Valuation method selector by profile type.
- Pre-money/post-money table.
- SAFE conversion simulation.
- Dilution scenario.
- Revenue multiple analysis.
- EBITDA multiple analysis.
- DCF / simplified cash-flow valuation simulation.
- Venture method.
- Fund return waterfall / fee impact.
- Private credit cash-flow coverage.
- Sensitivity matrix.
- AI assumptions table.
- Warnings and limitations.

Every valuation output should show:

- Source document.
- Extracted value.
- Assumption.
- Confidence.
- AI comment.

## 4.9 Full Company / Fund Profile Information

The current company profile is too thin. Add richer data to every opportunity.

Required profile sections:

- Overview.
- Legal details.
- Directors / founders / fund principals.
- Shareholding / ownership.
- Round / fundraise details.
- Term sheet / terms.
- Financials.
- Commercial traction.
- Market.
- Risks.
- Documents.
- AI verification.
- Investor Q&A.

## 4.10 Matching Engine Upgrade

The matching page should feel like a financial matching model.

Add:

- Match score breakdown.
- Mandate fit.
- Sector fit.
- Geography fit.
- Ticket size fit.
- Stage / asset class fit.
- Return target fit.
- Risk appetite fit.
- Liquidity fit.
- Impact/ESG fit.
- Data room readiness fit.
- Deal terms compatibility.
- Investor restriction conflicts.

Each match should include:

- Why matched.
- Why not perfect.
- Required documents before outreach.
- Suggested outreach angle.
- Best contact persona.
- Next diligence question.

## 4.11 Investor Review Page

Add a dedicated investor-side review page.

The investor should see:

- AI investment memo summary.
- Key metrics.
- Deal terms.
- Verification status.
- Document status.
- Financial model review.
- Valuation support.
- Risk flags.
- Open questions.
- Decision buttons: follow, request NDA, request data room, pass, move to IC.

## 4.12 Data Room Upgrade

Data room should be more realistic.

Add categories:

- Corporate / legal.
- Directors and shareholders.
- Pitch and investor materials.
- Financials.
- Tax.
- Commercial.
- Customers.
- IP / technology.
- Fund documents.
- Term sheet / legal terms.
- Compliance.

Each document should show:

- Status.
- Last updated.
- Owner.
- AI summary.
- Investor access.
- Download permission.
- Red flags.
- Linked profile fields.

## 4.13 AI Memo Upgrade

Memo should look like an investment committee memo.

Sections:

- Deal snapshot.
- Recommendation.
- Investment thesis.
- Key terms.
- Company / fund overview.
- Market and competition.
- Financial model review.
- Valuation support.
- Diligence status.
- Risk matrix.
- Open questions.
- Required next documents.
- AI confidence and source references.

## 4.14 Admin / Compliance Upgrade

Add:

- Verification queue.
- KYB status.
- Document inconsistency list.
- Risk severity.
- AI confidence.
- Manual reviewer notes.
- Approve / request info / restrict simulation.
- Audit trail.

## 5. New Navigation Proposal

Recommended sidebar:

- Dashboard.
- Profiles.
- Documents.
- AI Processing.
- Financial Review.
- Valuation.
- Matches.
- Opportunities.
- Investor Memo.
- Data Room.
- Deal Room.
- Admin Review.

This is more technical and more aligned with the product.

## 6. New Screen Priority For Next Build Pass

Priority 1:

- Redesign UI to light institutional theme.
- Upgrade dashboard.
- Add profile dossier page.
- Add document processing workspace.
- Add richer demo data.

Priority 2:

- Upgrade financial model review.
- Upgrade valuation page.
- Upgrade matching engine.
- Upgrade AI memo.

Priority 3:

- Upgrade data room.
- Upgrade deal room.
- Upgrade admin review.
- Add mobile/tablet polish.

## 7. Demo Data Needed

Add structured mock data for each opportunity:

- Legal entity.
- Directors.
- Shareholders.
- Jurisdiction.
- Documents.
- Extracted fields.
- Term-sheet terms.
- Financial statements.
- Forecast assumptions.
- Valuation assumptions.
- AI verification checks.
- Risk flags.
- Match breakdown.

At minimum, build deep mock data for:

1. Sabai Health AI.
2. LadderPro Impact Receivables.
3. Cups Manufacturing.
4. NexBridge Ventures Fund I.
5. Orion Macro Alpha Fund.

These should cover startup, private credit, PE/private company, VC fund, and hedge fund cases.

## 8. Recommended UI Style

Use:

- Light background.
- Compact institutional sidebar.
- Data tables.
- Tabs.
- Professional forms.
- Subtle shadows.
- Blue/emerald status accents.
- Amber/red for warnings.
- Smaller typography inside dashboards.
- Dense information hierarchy.

Avoid:

- Dark theme.
- Neon gradients.
- Giant hero text.
- Circular score-only UI.
- Empty cards.
- Generic AI wording.
- Overly playful icons.

## 9. Revised Demo Story

Best stakeholder demo after upgrade:

1. Open landing page.
2. Enter as startup/company raising capital.
3. Upload multiple simulated documents:
   - Pitch deck.
   - Financial model.
   - Term sheet.
   - Incorporation document.
   - Cap table.
4. Show document processing table.
5. Open term-sheet extraction detail.
6. Open financial model vetting.
7. Show company profile auto-filled with directors, legal details, shareholders, terms, and financials.
8. Show valuation page with method and assumptions.
9. Show AI memo.
10. Switch to family office / allocator.
11. Review the same opportunity as investor.
12. Show match breakdown and data room.
13. Switch to VC fund demo.
14. Show the VC raising from LPs and also investing into startups.

## 10. Build Decision

Before continuing implementation, the POC should be rebuilt around this upgraded plan.

The next implementation pass should:

- Replace the dark theme.
- Replace basic demo cards with finance-grade tables and dossiers.
- Add document-specific processing simulation.
- Add full profile dossiers.
- Add term-sheet extraction and financial model vetting.
- Add proper valuation and matching breakdowns.

This will make the POC credible enough to show to stakeholders and use as the foundation for project continuation.

