# AI Investor Platform POC - Technical Development Plan

## 1. Purpose

This document defines the technical development plan for building the frontend-only POC of the AI Investor Platform.

The POC will simulate the full product experience without a real backend. It will demonstrate how different investment profiles can raise capital, deploy capital, or do both; how AI appears to extract information from documents; how profiles become verified and investor-ready; and how the AI matching engine recommends relevant investors, funds, companies, or opportunities.

The POC should be built as a polished, clickable product demo that can be shown to investors, partners, internal stakeholders, and early users.

## 2. POC Development Goals

The POC must prove the following:

- The product is useful for investors, funds, startups, family offices, PE firms, hedge funds, and funds of funds.
- The platform supports flexible profiles, not fixed user roles.
- A single organization can raise capital and deploy capital from the same account.
- AI-assisted onboarding makes profile creation easy.
- Document upload can simulate extraction, verification, valuation, risk review, and matching.
- Investors can quickly review verified opportunities and AI-generated memos.
- The UI feels premium, futuristic, finance-grade, and credible.

## 3. POC Scope

## 3.1 In Scope

- Frontend application only.
- Landing page.
- Demo login/account selector.
- Profile and intent switcher.
- Role/profile-specific dashboards.
- Mocked document upload.
- Mocked AI extraction flow.
- Mocked verification flow.
- Mocked valuation and financial analysis.
- Mocked AI matching engine.
- Mocked data room.
- Mocked investor memo.
- Mocked deal room.
- Mocked admin review.
- Responsive UI for desktop and tablet.

## 3.2 Out Of Scope

- Real authentication.
- Real backend APIs.
- Real database.
- Real file upload/storage.
- Real Alibaba Qwen integration.
- Real document parsing.
- Real web scraping.
- Real KYC/KYB.
- Real compliance approvals.
- Real payment or investment execution.

## 4. Recommended Technology Stack

Suggested stack for fast, polished POC development:

- **Frontend framework**: React with Vite or Next.js.
- **Language**: TypeScript.
- **Styling**: Tailwind CSS.
- **UI components**: shadcn/ui or custom component system.
- **Icons**: lucide-react.
- **Charts**: Recharts or ECharts.
- **Animations**: Framer Motion.
- **State management**: local React state, Zustand, or simple context.
- **Mock data**: local TypeScript/JSON files.
- **Routing**: React Router or Next.js app router.
- **Deployment**: Vercel, Netlify, or static hosting.

The POC should prioritize speed, design quality, and demo reliability over production architecture.

## 5. Frontend Architecture

## 5.1 Application Structure

Recommended structure:

```text
src/
  app/
    routes/
    layout/
  components/
    common/
    dashboard/
    profile/
    ai/
    matching/
    dataroom/
    dealroom/
    landing/
  data/
    demoAccounts.ts
    profiles.ts
    opportunities.ts
    matches.ts
    aiFindings.ts
    memos.ts
  hooks/
  lib/
  styles/
```

## 5.2 Core Concepts

The frontend should model:

- **Account**: simulated login identity.
- **Organization Profile**: company, fund, family office, PE firm, hedge fund, advisor, etc.
- **Investment Profile**: fund, mandate, startup, private company, debt product, etc.
- **Intent**: raise capital, deploy capital, both, advisor mode.
- **Opportunity**: anything available for investment or allocation.
- **Match**: relationship between one profile and another profile/opportunity.
- **AI Analysis Result**: simulated extraction, verification, valuation, risk, and memo output.

## 6. Demo Data Plan

All demo data should be mocked locally.

## 6.1 Demo Accounts

Create demo accounts for:

- Founder / Startup Operator.
- Multi-Role VC Firm.
- Private Equity Firm.
- Hedge Fund Manager.
- Family Office / Allocator.
- Fund of Funds.
- Advisor / Investment Banker.
- Platform Admin.

Each account should include:

- Account name.
- Organization profile.
- Available intents.
- Default dashboard state.
- Demo opportunities or matches.

## 6.2 Demo Profiles

Create sample profiles:

- **Sabai Health AI**: startup raising SAFE/seed capital.
- **LadderPro Impact Receivables**: impact debt/private credit opportunity.
- **Cups Manufacturing**: mature company / PE-style opportunity.
- **Vision AOI Systems**: deeptech manufacturing opportunity.
- **Zaques Hospitality Platform**: hospitality platform investment.
- **NexBridge Ventures Fund I**: VC fund raising from LPs and investing in startups.
- **Orion Macro Alpha Fund**: hedge fund raising allocations and reviewing alternatives.
- **Meridian Growth Fund II**: PE fund raising and finding companies.
- **Atlas Family Office**: direct investor and fund allocator.

## 6.3 Mocked AI Outputs

For each profile, create mocked:

- Extracted document fields.
- Verification status.
- Data room completeness score.
- Investor readiness score.
- Financial quality score.
- Risk score.
- Valuation range.
- Match recommendations.
- AI memo.
- Open diligence questions.

## 7. Main Pages And Components

## 7.1 Landing Page

Purpose:

Pitch the product like a modern investor-facing deck.

Sections:

- Hero.
- Investor pain.
- Platform solution.
- AI workflow.
- Supported profiles and intents.
- Matching engine.
- Demo account CTA.

Core components:

- Hero visual.
- Feature grid.
- AI workflow timeline.
- Profile/intent matrix.
- Match preview card.
- Demo CTA.

## 7.2 Demo Login / Account Selector

Purpose:

Let users enter a simulated account.

Components:

- Account cards.
- Account description.
- Available profile badges.
- Available intent badges.
- Enter demo button.

Behavior:

- Clicking an account sets demo state locally.
- User is routed to dashboard.

## 7.3 Dashboard Shell

Purpose:

Reusable shell for all logged-in demo views.

Components:

- Sidebar navigation.
- Top bar.
- Active account indicator.
- Profile switcher.
- Intent switcher.
- Demo simulation badge.

Required behavior:

- Changing profile or intent changes dashboard content.
- Same account can show raise-capital and deploy-capital views.

## 7.4 Raise Capital Dashboard

Purpose:

Show status for a profile seeking capital.

Cards:

- Profile readiness.
- Verification status.
- Missing documents.
- Valuation summary.
- Recommended capital providers.
- Investor/allocator interest.
- Active deal rooms.

## 7.5 Deploy Capital Dashboard

Purpose:

Show opportunities for a profile looking to invest.

Cards:

- Recommended opportunities.
- Match score.
- Verification badge.
- Risk score.
- Data room completeness.
- Saved opportunities.
- Active diligence.

## 7.6 Dual-Intent Dashboard

Purpose:

Show both raising and investing workflows.

Layout:

- Split dashboard or tabbed dashboard.
- "Raising" tab.
- "Investing" tab.
- Combined activity feed.
- Cross-profile recommendations.

## 7.7 Profile Builder

Purpose:

Simulate AI-assisted profile creation.

Steps:

1. Select profile type.
2. Select intent.
3. Upload documents.
4. Add website URL.
5. Run AI extraction.
6. Review auto-filled fields.
7. Confirm missing details.
8. Generate profile readiness score.

Components:

- Stepper.
- Upload drop zone.
- Extraction progress.
- Auto-filled form.
- Confidence tags.
- Missing field alerts.
- Confirmation CTA.

## 7.8 Document Upload Simulation

Purpose:

Make the demo feel intelligent without real file processing.

Behavior:

- User drags or selects a file.
- Fake upload progress animates from 0-100%.
- UI displays AI steps:
  - Reading document.
  - Extracting fields.
  - Checking consistency.
  - Building profile.
  - Creating valuation inputs.
  - Preparing match profile.
- Predefined extracted data appears.

Important:

- Clearly label as "Demo Simulation".
- Do not imply real files are uploaded.

## 7.9 AI Analysis Page

Purpose:

Show AI agents completing work.

Agent cards:

- Document Extraction Agent.
- Entity Verification Agent.
- Financial Analyst Agent.
- Valuation Agent.
- Risk Agent.
- Matching Agent.
- Memo Agent.

Each card should show:

- Status.
- Confidence.
- Key finding.
- Warning, if any.

## 7.10 Valuation And Financial Analysis Page

Purpose:

Show finance intelligence for different profile types.

Startup view:

- Pre-money/post-money.
- SAFE scenario.
- Dilution.
- Revenue multiple.
- Burn/runway.
- CAC/LTV.

Fund view:

- Fund size.
- Deployment plan.
- Target MOIC/IRR.
- Fee/carry impact.
- Portfolio construction.

PE/private company view:

- Revenue/EBITDA trend.
- EBITDA multiple range.
- Scenario valuation.
- Exit assumptions.

Hedge fund view:

- AUM.
- Return.
- Volatility.
- Sharpe ratio.
- Max drawdown.
- Liquidity terms.

Private credit view:

- Yield.
- Tenor.
- Coverage.
- First-loss protection.
- Risk controls.

## 7.11 AI Matching Page

Purpose:

Demonstrate the core feature.

Views:

- Raising profile to capital providers.
- Deploying profile to opportunities.
- Dual-intent profile with both tabs.

Each match card should show:

- Match score.
- Match type.
- Fit explanation.
- Key financial alignment.
- Strategic alignment.
- Risk concerns.
- Suggested next step.

Suggested visual:

- Match score ring.
- Mandate fit table.
- "Why this match" explanation panel.
- Risk flags.

## 7.12 Opportunity Marketplace

Purpose:

Allow capital-deploying profiles to browse opportunities.

Components:

- Filter bar.
- Opportunity cards.
- Verification badges.
- Match scores.
- Risk labels.
- Asset-class tags.

Filters:

- Asset class.
- Profile type.
- Sector.
- Geography.
- Stage.
- Ticket size.
- Valuation.
- Yield.
- Risk level.
- Verification level.

## 7.13 AI Investor Memo Page

Purpose:

Show generated memo for each opportunity.

Sections:

- Executive summary.
- Investment thesis.
- Market.
- Product/company/fund overview.
- Financial analysis.
- Valuation.
- Deal terms.
- Risks.
- Mitigants.
- Open questions.
- AI recommendation.

## 7.14 Data Room Simulation

Purpose:

Show investor-ready document organization.

Components:

- Folder tree.
- Required document checklist.
- Document status.
- Completeness score.
- AI summaries.
- Access state.

Document statuses:

- Uploaded.
- Verified.
- Needs review.
- Missing.

## 7.15 Deal Room Simulation

Purpose:

Show post-match workflow.

Components:

- Deal status pipeline.
- Q&A panel.
- Document requests.
- Internal notes.
- Meeting notes.
- AI next steps.
- Decision log.

## 7.16 Admin Review Page

Purpose:

Show trust, verification, and governance.

Components:

- Verification queue.
- Flagged profiles.
- Risk alerts.
- Document issues.
- Admin action buttons.
- Compliance notes.

## 8. Development Phases

## Phase 1: Product Structure And Design Foundation

Goal:

Create the base frontend structure and visual identity.

Tasks:

- Set up frontend project.
- Configure routing.
- Configure styling system.
- Create design tokens.
- Create layout components.
- Create button, card, badge, tab, modal, table, progress, and chart components.
- Define mock data structure.

Deliverables:

- Running frontend app.
- Base design system.
- Landing layout shell.
- Dashboard shell.

## Phase 2: Landing Page And Demo Entry

Goal:

Create the first impression and demo entry path.

Tasks:

- Build landing page.
- Build AI workflow section.
- Build supported profile/intent matrix.
- Build matching engine preview.
- Build demo account selector.

Deliverables:

- Complete landing page.
- Demo login/account selector.
- Route into dashboard.

## Phase 3: Dashboard And Intent System

Goal:

Implement the generic account/profile/intent experience.

Tasks:

- Build profile switcher.
- Build intent switcher.
- Build raise-capital dashboard.
- Build deploy-capital dashboard.
- Build dual-intent dashboard.
- Connect dashboard content to mock data.

Deliverables:

- Multi-profile dashboard.
- Intent-based UI switching.
- Demo accounts showing different workflows.

## Phase 4: AI-Assisted Profile Builder

Goal:

Show the most important onboarding experience.

Tasks:

- Build profile builder stepper.
- Build upload simulation.
- Build website URL simulation.
- Build AI extraction progress.
- Build auto-filled form.
- Build confidence and missing-field indicators.

Deliverables:

- Full profile creation simulation.
- Document-to-profile auto-fill demo.

## Phase 5: AI Analysis, Verification, And Valuation

Goal:

Show how AI prepares a profile before investors review it.

Tasks:

- Build AI agent timeline.
- Build verification summary.
- Build financial analysis cards.
- Build valuation pages by profile type.
- Build risk flag panel.
- Build readiness scoring.

Deliverables:

- AI analysis page.
- Valuation/financial intelligence page.
- Risk and verification simulation.

## Phase 6: Matching Engine Simulation

Goal:

Demonstrate the core product advantage.

Tasks:

- Build match listing.
- Build match score cards.
- Build "why this match" explanation.
- Build mandate fit comparison.
- Build raising/deploying/both match tabs.
- Build suggested next action.

Deliverables:

- AI matching page.
- Match explanations for each profile type.
- Dual-intent matching demo.

## Phase 7: Marketplace, Memo, Data Room, And Deal Room

Goal:

Complete the investor workflow after matching.

Tasks:

- Build opportunity marketplace.
- Build AI investor memo page.
- Build data room simulation.
- Build deal room simulation.
- Build Q&A and document request panels.

Deliverables:

- Opportunity marketplace.
- Investor memo.
- Data room.
- Deal room.

## Phase 8: Admin Review And Final Polish

Goal:

Make the POC feel complete, trustworthy, and ready to present.

Tasks:

- Build admin review page.
- Add responsive refinements.
- Add loading and transition animations.
- Add empty states.
- Add demo simulation labels.
- QA all demo journeys.
- Polish copy and visual hierarchy.

Deliverables:

- Complete frontend POC.
- Tested demo flows.
- Presentation-ready experience.

## 9. Suggested Build Timeline

The timeline can be adjusted based on team size.

### Fast Solo / Small Team Timeline

- Phase 1: 1-2 days.
- Phase 2: 1-2 days.
- Phase 3: 2-3 days.
- Phase 4: 2-3 days.
- Phase 5: 2-3 days.
- Phase 6: 2 days.
- Phase 7: 3-4 days.
- Phase 8: 1-2 days.

Estimated total: 14-21 days.

### Compressed Demo Timeline

If time is short, prioritize:

1. Landing page.
2. Demo login.
3. Dashboard shell.
4. Profile builder upload simulation.
5. AI analysis page.
6. Matching page.
7. Investor memo page.

Estimated total: 7-10 days.

## 10. POC Interaction Requirements

The POC should include realistic interactions:

- Click demo account.
- Switch profile.
- Switch intent.
- Upload fake document.
- Watch AI progress.
- Review extracted data.
- Confirm profile.
- View valuation.
- View matches.
- Open opportunity.
- Open AI memo.
- Open data room.
- Start deal room.

## 11. Simulation Mechanics

## 11.1 Fake Upload

The fake upload should:

- Accept any selected file visually.
- Not store the file.
- Show progress.
- Trigger predefined extracted data.

## 11.2 AI Progress

AI progress should use staged timers or button-controlled steps:

1. Reading document.
2. Extracting fields.
3. Checking entity consistency.
4. Running financial analysis.
5. Running valuation.
6. Scoring risk.
7. Generating matches.
8. Creating memo.

## 11.3 Mocked State

Use local state to move profiles through:

- Draft.
- Uploading.
- Analyzing.
- Needs info.
- Verified.
- Investor-ready.
- Matched.
- In diligence.

## 12. Design System Requirements

Components needed:

- App shell.
- Sidebar.
- Top bar.
- Card.
- Metric card.
- Badge.
- Progress bar.
- Progress ring.
- Tabs.
- Stepper.
- Upload zone.
- Table.
- Chart.
- Drawer.
- Modal.
- Timeline.
- Kanban/pipeline.
- Data room folder list.
- Memo layout.

Design tokens:

- Background colors.
- Surface colors.
- Accent colors.
- Success/warning/error colors.
- Typography scale.
- Spacing scale.
- Border radius.
- Shadows.

## 13. Quality Requirements

The POC must be:

- Visually premium.
- Easy to navigate.
- Clear for finance users.
- Fast enough for live demos.
- Responsive at common desktop sizes.
- Stable with no broken demo paths.
- Consistent in terminology.
- Clear that AI outputs are simulated.

## 14. Demo QA Checklist

Before presenting, verify:

- Landing page loads correctly.
- All demo account cards work.
- Profile switcher works.
- Intent switcher works.
- Upload simulation works.
- AI progress completes.
- Extracted fields appear.
- Valuation page shows correct profile-specific metrics.
- Matching page shows relevant matches.
- Investor memo opens.
- Data room page shows documents and statuses.
- Deal room page shows pipeline and Q&A.
- Admin page shows flagged items.
- No placeholder text remains.
- No broken links.
- No overlapping UI on target screen sizes.

## 15. Recommended First Demo Path

The first demo path should be:

1. Landing page.
2. Startup / Company Raising demo.
3. Upload pitch deck.
4. AI extraction and profile auto-fill.
5. AI verification and valuation.
6. AI match recommendations.
7. Switch to Family Office / Allocator.
8. Review the same opportunity from investor perspective.
9. Open AI memo.
10. Open data room.
11. Open deal room.
12. Switch to Multi-Role VC Firm.
13. Show raising from LPs and investing in startups from the same account.

This path proves the main product story and the generic multi-intent model.

## 16. Risks And Mitigations

## 16.1 Risk: POC Feels Like Static Screens

Mitigation:

- Add state transitions.
- Add upload simulation.
- Add AI progress animations.
- Add profile and intent switching.

## 16.2 Risk: Product Feels Too Startup-Focused

Mitigation:

- Include fund, PE, hedge fund, family office, and fund of funds demos.
- Show dual-intent workflows.
- Use generic labels like profile, mandate, opportunity, allocation, and capital provider.

## 16.3 Risk: AI Claims Feel Unrealistic

Mitigation:

- Label as demo simulation.
- Show assumptions and confidence scores.
- Avoid claiming legal or investment advice.

## 16.4 Risk: UI Feels Generic

Mitigation:

- Use strong visual identity.
- Use financial dashboards and memo layouts.
- Prioritize premium motion and data presentation.

## 17. Final POC Deliverable

The final deliverable should be a frontend web application that can be opened in a browser and used as a realistic product demo.

It should include:

- Landing page.
- Demo account selector.
- Multi-profile dashboard.
- Intent switching.
- AI-assisted profile creation.
- AI verification simulation.
- Valuation simulation.
- Matching engine simulation.
- Opportunity review.
- AI memo.
- Data room.
- Deal room.
- Admin review.

The POC should make viewers believe the full platform is worth building.

