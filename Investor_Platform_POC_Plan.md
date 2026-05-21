# AI Investor Platform - Frontend POC Plan

## 1. POC Objective

The POC will be a frontend-only simulation of the AI Investor Platform. It should feel like a real product, but it will not require a backend, database, live AI model, payment system, or real verification service.

The goal is to demonstrate the product vision clearly:

- How investors discover verified opportunities faster.
- How startups, funds, hedge funds, and private companies create investor-ready profiles.
- How any organization can operate with more than one intent: raising capital, deploying capital, or doing both.
- How AI extracts information from uploaded documents.
- How AI verifies documents and calculates investment readiness.
- How AI performs valuation and financial analysis.
- How the smart matching engine recommends the best investors or opportunities.
- How the platform reduces investor due diligence time.

The POC should feel like a clickable pitch deck and product demo combined.

## 2. POC Positioning

The landing page should pitch the product as:

**An AI-powered investor intelligence and capital-matching platform that verifies opportunities, analyzes financials, performs valuation support, and matches capital-raising profiles, capital-deploying profiles, and dual-role investment organizations.**

The POC must communicate that the platform is not just a directory. It is a smart investment workflow platform that prepares every opportunity before it reaches an investor, and it also helps investment organizations raise capital from allocators while discovering deals to invest in.

## 3. POC Scope

## 3.1 In Scope

The POC includes:

- Futuristic landing page.
- Simulated authentication.
- Role/profile selection.
- Intent selection: raise capital, invest/deploy capital, or both.
- Demo accounts for flexible organization profiles.
- Raising-capital onboarding.
- Deploying-capital onboarding.
- Document upload simulation.
- AI document extraction simulation.
- AI profile auto-fill simulation.
- AI verification simulation.
- AI valuation and financial analysis simulation.
- AI matching engine simulation.
- Deploy-capital dashboard.
- Raise-capital dashboard.
- Data room simulation.
- Deal room simulation.
- AI investment memo simulation.
- Admin/compliance review simulation.

## 3.2 Out of Scope

The POC will not include:

- Real backend.
- Real database.
- Real user authentication.
- Real file storage.
- Real AI model integration.
- Real web scraping.
- Real KYC/KYB.
- Real investment execution.
- Real payments.
- Real legal/compliance approval.

All data will be mocked locally inside the frontend.

## 4. POC Experience Design

The POC should be designed as a polished investor-facing demo.

The experience should show:

1. A visitor lands on the homepage.
2. They understand the platform value immediately.
3. They select a demo login.
4. They experience the platform from a chosen account, profile, and intent.
5. They simulate uploading documents.
6. AI appears to extract and verify information.
7. The user sees auto-filled profile data.
8. The system generates scores, valuation, risk flags, and investor memo.
9. The matching engine recommends relevant investors or deals.
10. The user enters a simulated deal room.

## 4.1 Generic Account And Intent Model

The POC must avoid treating user types as fixed roles. A VC, private equity fund, hedge fund, family office, fund of funds, corporate investor, or advisor may have more than one activity inside the platform.

Each demo account should support:

- One user account.
- One or more organization profiles.
- One or more investment profiles under each organization.
- One or more active intents.

Core intents:

- **Raise Capital**: the profile is looking for investors, LPs, allocators, lenders, buyers, or strategic capital.
- **Deploy Capital**: the profile is looking for startups, funds, companies, private credit, structured products, or other investment opportunities.
- **Raise And Deploy**: the profile is doing both at the same time.
- **Advise Or Represent**: the profile manages fundraising or investment workflows for clients.

Examples:

- A VC fund can raise from LPs and also search for startups.
- A private equity firm can raise a new fund and also review mature company opportunities.
- A hedge fund can seek family office allocations and also review structured/private credit opportunities.
- A family office can invest directly into companies, allocate into funds, and co-invest with other investors.
- A fund of funds can raise from institutions and allocate into VC, PE, hedge funds, or private credit managers.

The UI should make this visible with an **Intent Switcher** in the dashboard, such as:

- Raising
- Investing
- Both
- Advisor Mode

## 5. Visual Direction

The UI should feel premium, futuristic, and finance-grade.

Design qualities:

- Clean but impressive.
- Modern investment-bank meets AI command center.
- Sophisticated dashboards.
- High-trust visual language.
- Clear data cards.
- Smooth animations.
- Strong typography.
- Dark mode preferred, with sharp contrast and elegant accent colors.
- Avoid toy-like UI.
- Avoid generic SaaS landing page feel.

Suggested visual style:

- Deep charcoal or black background.
- Electric cyan, emerald, silver, or gold accents.
- Glass-like panels used carefully.
- Data-grid inspired layouts.
- AI scanning animations.
- Progress rings and verification badges.
- Investor memo cards.
- Match score meters.
- Timeline-based deal flow.

The UI should feel like the user is entering a serious financial intelligence platform.

## 6. Homepage / Landing Page

The homepage must act like a pitch deck.

## 6.1 Landing Page Goals

The landing page should explain:

- What the platform does.
- Who it is for.
- Why investors need it.
- How AI reduces diligence time.
- How matching works.
- What profiles are supported.
- What the demo will show.

## 6.2 Landing Page Sections

Recommended sections:

### Hero Section

Purpose:

Immediately explain the platform.

Suggested headline:

**AI-Verified Capital Matching for Investors, Funds, and Founders**

Suggested supporting text:

**Verify opportunities, analyze financials, generate investor memos, and match capital-raising profiles with the right capital providers before diligence begins.**

Primary CTA:

**Launch Demo**

Secondary CTA:

**View AI Workflow**

### Problem Section

Show the investor pain:

- Too many unverified opportunities.
- Too much manual due diligence.
- Incomplete data rooms.
- Poorly structured pitch decks.
- Unclear valuation assumptions.
- Weak investor fit.
- Time wasted on mismatched deals.

### Solution Section

Show the platform solution:

- AI extracts data from documents and websites.
- AI verifies entities and documents.
- AI fills profile forms automatically.
- AI calculates valuation and financial metrics.
- AI generates risk flags.
- AI creates investment memos.
- AI matches investors with qualified opportunities.

### Supported Profiles Section

Show the platform supports:

- Startups.
- Founders.
- VC funds.
- Hedge funds.
- Private equity firms.
- Family offices.
- Funds of funds.
- Institutional investors.
- Private credit.
- Structured debt.
- Advisors.

This section should make clear that these are not locked roles. They are profile types that can choose different intents. For example, a VC fund profile can be both a capital-raising profile and a capital-deploying profile.

### AI Engine Section

Show the AI modules:

- Document Extraction Agent.
- Verification Agent.
- Financial Analyst Agent.
- Valuation Agent.
- Risk Agent.
- Matching Agent.
- Investment Memo Agent.

### Matching Engine Section

Highlight the core differentiator:

- Mandate-aware matching.
- Sector, stage, geography, ticket size, risk, return, liquidity, valuation, yield, and asset-class matching.
- Explanation for every match.
- Key concerns and next steps.

### Demo CTA Section

Invite the user into demo mode:

- Multi-Role Investment Firm Demo.
- Startup / Company Raising Demo.
- Fund Raising And Investing Demo.
- Allocator / Family Office Demo.
- Admin Demo.

## 7. Demo Accounts And Profiles

The POC should include simulated login accounts. No real authentication is needed.

## 7.1 Demo Login Screen

The user selects one of the available demo accounts. Each account can contain multiple profiles and intents.

Demo accounts:

1. **Founder / Startup Operator**
2. **Multi-Role VC Firm**
3. **Private Equity Firm**
4. **Hedge Fund Manager**
5. **Family Office / Allocator**
6. **Fund of Funds**
7. **Advisor / Investment Banker**
8. **Platform Admin**

Each demo account should lead to a dashboard with a profile switcher and an intent switcher.

## 7.2 Profile And Intent Switcher

The POC should show that the platform is generic and flexible.

After login, the user should see:

- Active organization profile.
- Active investment/fund profile, if applicable.
- Current intent.
- Ability to switch between raising, investing, or both.

Example for a VC account:

- Organization: NexBridge Capital
- Profile 1: NexBridge Ventures Fund I
- Intent: Raise from LPs
- Profile 2: NexBridge Ventures Investment Mandate
- Intent: Invest in startups

Example for a PE account:

- Organization: Meridian Private Equity
- Profile 1: Meridian Growth Fund II
- Intent: Raise from LPs
- Profile 2: PE Acquisition Mandate
- Intent: Find mature companies

Example for a family office:

- Organization: Atlas Family Office
- Profile 1: Direct Investment Mandate
- Intent: Invest in companies
- Profile 2: Fund Allocation Mandate
- Intent: Invest in funds
- Profile 3: Co-Investment Mandate
- Intent: Find co-investment partners

## 8. Demo Data

The POC should include realistic sample opportunities inspired by the investor corpus.

## 8.1 Startup Example

Name:

**Sabai Health AI**

Type:

AI health companion startup.

Demo details:

- Raising SAFE round.
- Messaging-first AI health assistant.
- Multilingual.
- Human-in-the-loop.
- Multiple revenue streams.
- AI-generated valuation range.
- Investor readiness score.
- Matched with healthtech investors and impact funds.

## 8.2 Private Credit / Impact Debt Example

Name:

**LadderPro Impact Receivables**

Type:

Senior impact debt / receivables-backed product.

Demo details:

- Raising USD 40M.
- 8-10 percent indicative yield.
- 2-year and 3-5-year tranches.
- Underlying future NGO receivables.
- AI verifies risk controls and donor data.
- Matched with DFIs, impact funds, family offices, and private credit investors.

## 8.3 Private Company / PE Example

Name:

**Cups Manufacturing**

Type:

Plastic extrusion and thermoforming manufacturer.

Demo details:

- Majority equity sale.
- Medical and F&B packaging.
- Revenue and EBITDA trend.
- Certifications.
- AI generates EBITDA multiple analysis.
- Matched with PE firms and strategic investors.

## 8.4 Deeptech Manufacturing Example

Name:

**Vision AOI Systems**

Type:

Automated optical inspection equipment company.

Demo details:

- Semiconductor and AI-GPU supply chain exposure.
- Proprietary inspection technology.
- AI generates market and technology thesis.
- Matched with deeptech funds, strategic investors, and PE growth investors.

## 8.5 Hospitality Platform Example

Name:

**Zaques Hospitality Platform**

Type:

Capital-light hospitality operating platform.

Demo details:

- Raising RM15M.
- Platform-level investment.
- Multi-asset exposure.
- Exit multiple simulation.
- Matched with PE, family offices, and real estate/hospitality investors.

## 8.6 VC Fund Example

Name:

**NexBridge Ventures Fund I**

Type:

VC fund profile with dual intent.

Demo details:

- Target fund size: USD 50M.
- Focus: Southeast Asia AI, healthtech, fintech, and B2B software.
- Intent 1: Raise capital from LPs, funds of funds, family offices, and institutional allocators.
- Intent 2: Deploy capital into seed and Series A startups.
- AI analyzes fund thesis and portfolio construction.
- Matched with family offices, funds of funds, and institutional LPs.
- Also matched with startup opportunities that fit the fund mandate.

## 8.7 Hedge Fund Example

Name:

**Orion Macro Alpha Fund**

Type:

Hedge fund profile with allocator and investment discovery workflows.

Demo details:

- Strategy: global macro and systematic signals.
- AUM, returns, Sharpe ratio, drawdown, liquidity terms.
- Intent 1: Raise allocations from family offices, funds of funds, and institutions.
- Intent 2: Discover private credit, structured products, and complementary alternative opportunities.
- AI generates allocator memo.
- Matched with family offices, funds of funds, and institutional allocators.

## 8.8 Private Equity Fund Example

Name:

**Meridian Growth Fund II**

Type:

Private equity fund profile with dual intent.

Demo details:

- Intent 1: Raise capital from LPs and family offices.
- Intent 2: Find mature companies for minority or majority investment.
- AI analyzes fund strategy, sector mandate, target EBITDA range, and deal preferences.
- Matched with mature companies like Cups Manufacturing and platform opportunities like Zaques Hospitality.

## 8.9 Family Office Example

Name:

**Atlas Family Office**

Type:

Allocator and direct investor profile.

Demo details:

- Intent 1: Invest directly into companies.
- Intent 2: Allocate into VC, PE, hedge funds, and private credit funds.
- Intent 3: Review co-investment opportunities.
- AI matches opportunities based on mandate, risk, liquidity, geography, sector, and expected return.

## 9. Main POC Pages

## 9.1 Landing Page

Purpose:

Pitch the platform and provide demo entry points.

Key components:

- Hero pitch.
- Animated AI workflow.
- Supported profile types and flexible intents.
- Feature blocks.
- Matching engine preview.
- Demo account selector.

## 9.2 Demo Login Page

Purpose:

Let users choose a demo account and then switch between profiles or intents inside that account.

Key components:

- Demo account cards.
- Short description of available profiles and intents.
- "Enter Demo" button.

## 9.3 Dashboard

Purpose:

Profile-specific and intent-specific overview.

The dashboard should not be limited to one fixed role. It should show a profile switcher and intent switcher so the same organization can move between raising capital and deploying capital.

Deploy Capital dashboard should show:

- Recommended opportunities.
- Match scores.
- Verification status.
- AI risk summaries.
- Data room completeness.
- Saved opportunities.
- Active deal rooms.

Raise Capital dashboard should show:

- Profile readiness.
- Verification progress.
- Missing documents.
- Valuation summary.
- Recommended investors.
- Investor interest.
- Deal room activity.

Dual-intent fund dashboard should show:

- Fund profile status.
- LP match list.
- Startup/deal match list, if investing.
- Fund memo.
- Data room readiness.
- Toggle between "Raise From LPs" and "Invest In Opportunities".

Admin dashboard should show:

- Flagged profiles.
- Verification queue.
- AI risk alerts.
- Recently approved profiles.

## 9.4 Profile Builder

Purpose:

Simulate creation of a profile with AI assistance.

Key components:

- Intent selection.
- Profile type selection.
- Upload document step.
- Website URL step.
- AI extraction progress.
- Auto-filled profile form.
- Missing fields.
- User confirmation step.
- Profile readiness score.

The form should feel easy. The demo should show that most fields are already filled by AI.

## 9.5 Document Upload Simulation

Purpose:

Show how a user uploads pitch deck, company profile, fund deck, financial model, or term sheet.

Simulation behavior:

- User drags a file into upload area.
- UI shows fake upload progress.
- UI displays "AI reading document".
- UI shows extracted fields.
- UI marks fields as high/medium/low confidence.
- UI asks user to confirm missing information.

Example extracted fields:

- Company name.
- Sector.
- Country.
- Funding ask.
- Round type.
- Revenue.
- EBITDA.
- Valuation expectation.
- Use of funds.
- Team.
- Market.
- Risk factors.

## 9.6 AI Analysis Page

Purpose:

Simulate AI verification, valuation, and diligence.

Key components:

- AI agent progress timeline.
- Document extraction status.
- Entity verification status.
- Financial analysis status.
- Valuation status.
- Risk review status.
- Matching readiness status.

Each AI agent should show:

- Completed status.
- Findings.
- Confidence score.
- Warnings, if any.

## 9.7 Valuation Page

Purpose:

Show simulated valuation analysis.

Startup valuation view:

- Pre-money/post-money calculator.
- SAFE conversion simulation.
- Dilution chart.
- Revenue multiple range.
- Venture method scenario.
- AI valuation range.
- Key assumptions.

Private company valuation view:

- Revenue trend.
- EBITDA trend.
- EBITDA multiple range.
- Scenario valuation.
- Exit valuation simulation.

Fund analysis view:

- Fund size.
- Deployment plan.
- Target returns.
- MOIC/IRR assumptions.
- Portfolio construction.
- Fee/carry effect.

Hedge fund analysis view:

- AUM.
- Historical return.
- Volatility.
- Sharpe ratio.
- Max drawdown.
- Liquidity.
- Correlation.

## 9.8 AI Matching Page

Purpose:

Show the platform's most important feature.

Key components:

- Match score.
- Matched profiles.
- Explanation.
- Fit factors.
- Concerns.
- Suggested next step.
- Investor mandate comparison.

Example match explanation:

"This opportunity matches because the investor prefers Southeast Asia healthtech, seed-stage AI companies, USD 250k-1M checks, and impact-oriented healthcare access. Main concern: retention data needs more evidence."

Matching page views:

- For profiles raising capital: recommended investors, LPs, allocators, lenders, buyers, or strategic partners.
- For profiles deploying capital: recommended startups, funds, mature companies, private credit products, structured opportunities, or co-investments.
- For dual-intent profiles: two tabs, one for capital raising matches and one for investment opportunity matches.
- For advisors: recommended investors and opportunities across managed client profiles.

## 9.9 Opportunity Marketplace

Purpose:

Allow investors to browse simulated opportunities.

Cards should show:

- Opportunity name.
- Type.
- Sector.
- Geography.
- Funding ask.
- Valuation/yield/target return.
- Verification status.
- Match score.
- Risk score.
- Data room completeness.

Filters:

- Profile type.
- Sector.
- Geography.
- Stage.
- Ticket size.
- Asset class.
- Risk level.
- Verification status.
- Match score.

## 9.10 Investor Memo Page

Purpose:

Show AI-generated memo.

Sections:

- Executive summary.
- Investment thesis.
- Company/fund overview.
- Market.
- Business model or investment strategy.
- Traction or track record.
- Financial analysis.
- Valuation.
- Risks.
- Mitigants.
- Open questions.
- AI recommendation summary.

The memo should look professional and investor-grade.

## 9.11 Data Room Page

Purpose:

Simulate secure document readiness.

Key components:

- Folder structure.
- Required documents checklist.
- Document completeness score.
- AI document classification.
- AI summary per document.
- Permission status.
- NDA-gated documents.

Document statuses:

- Uploaded.
- Verified.
- Needs review.
- Missing.

## 9.12 Deal Room Page

Purpose:

Simulate what happens after a capital provider and a capital-raising profile connect.

Key components:

- Deal status pipeline.
- Chat/Q&A simulation.
- Document request list.
- Meeting notes.
- Term sheet upload placeholder.
- AI-generated next steps.
- Investor decision log.

Deal statuses:

- Interested.
- NDA requested.
- Data room opened.
- First meeting.
- Due diligence.
- Term sheet.
- Negotiation.
- Committed.
- Closed.
- Passed.

## 9.13 Admin Review Page

Purpose:

Show platform trust and safety workflow.

Key components:

- Profiles awaiting review.
- Flagged documents.
- AI risk flags.
- Verification override.
- Suspicious activity summary.
- Compliance notes.

## 10. AI Feature Simulations

The POC must simulate these AI features convincingly.

## 10.1 AI Document Reader

Demo behavior:

- Shows upload progress.
- Shows "AI extracting company details".
- Displays extracted fields with confidence scores.
- Highlights source document names.

## 10.2 AI Profile Auto-Fill

Demo behavior:

- Fields appear automatically populated.
- Missing fields are highlighted.
- User can edit or confirm extracted values.

## 10.3 AI Verification

Demo behavior:

- Shows entity verification.
- Shows website consistency check.
- Shows document consistency check.
- Shows data room completeness.
- Produces verification badge.

## 10.4 AI Financial Analysis

Demo behavior:

- Shows calculated revenue growth, margins, burn, runway, CAC/LTV, EBITDA, IRR, Sharpe ratio, or yield depending on profile type.
- Shows financial quality score.
- Shows warnings for weak assumptions.

## 10.5 AI Valuation

Demo behavior:

- Produces valuation range.
- Shows method used.
- Shows assumptions.
- Shows scenario analysis.
- Shows dilution or return impact.

## 10.6 AI Risk Detection

Demo behavior:

- Shows red, amber, and green risk flags.
- Shows what needs more evidence.
- Shows mitigation suggestions.

## 10.7 AI Investment Memo

Demo behavior:

- Generates a professional memo after analysis.
- Shows source-based sections.
- Shows open investor questions.

## 10.8 AI Matching Engine

Demo behavior:

- Ranks matches.
- Shows why each match exists.
- Shows financial and mandate fit.
- Shows concerns.
- Shows next action.

## 11. Suggested POC User Journeys

## 11.1 Journey A: Startup Or Company Raising Capital

1. User enters Startup / Company Raising demo.
2. Dashboard shows incomplete profile.
3. User uploads pitch deck and financial model.
4. AI extracts company details.
5. Profile form auto-fills.
6. AI identifies missing cap table and customer evidence.
7. AI calculates valuation range.
8. AI generates investor memo.
9. AI recommends matched investors.
10. User sends connection request.
11. Deal room opens.

## 11.2 Journey B: Capital Provider Reviewing Opportunities

1. User enters Family Office / Allocator demo.
2. Dashboard shows top recommended opportunities.
3. Investor opens Sabai Health AI.
4. Investor sees match score and reason.
5. Investor reviews verification badge.
6. Investor opens AI memo.
7. Investor checks valuation and risk flags.
8. Investor requests data room access.
9. Investor moves opportunity to due diligence.

## 11.3 Journey C: VC Fund Raising From LPs And Investing In Startups

1. User enters VC Fund Manager demo.
2. Dashboard opens in dual-intent mode.
3. User selects "Raise From LPs".
4. User uploads fund deck and website.
5. AI extracts thesis, fund size, team, and strategy.
6. AI creates fund profile.
7. AI analyzes portfolio construction.
8. AI recommends family offices and funds of funds.
9. User switches to "Invest In Startups".
10. AI shows startup opportunities that fit the fund mandate.
11. User opens both LP match explanation and startup match explanation.

## 11.4 Journey D: Hedge Fund Manager Raising Allocations And Discovering Opportunities

1. User enters Hedge Fund demo.
2. User selects "Raise Allocations".
3. User uploads fund factsheet.
4. AI extracts AUM, strategy, returns, Sharpe, drawdown, and liquidity terms.
5. AI verifies missing compliance documents.
6. AI generates allocator memo.
7. AI matches the fund with family offices and funds of funds.
8. User switches to "Discover Opportunities".
9. AI shows private credit and structured product opportunities that match the hedge fund's risk and liquidity preferences.

## 11.5 Journey E: Private Equity Firm Raising A Fund And Finding Companies

1. User enters Private Equity Firm demo.
2. Dashboard shows both "Raise Fund" and "Find Companies" modes.
3. User opens "Raise Fund" to view LP matches.
4. User switches to "Find Companies".
5. Dashboard shows mature company opportunities.
6. Investor opens Cups Manufacturing.
7. AI shows EBITDA trend and valuation multiple analysis.
8. Investor sees key risks and certifications.
9. Investor opens data room checklist.
10. Investor starts deal room diligence.

## 11.6 Journey F: Family Office Allocating Across Multiple Asset Classes

1. User enters Family Office demo.
2. Dashboard shows direct investments, fund allocations, and co-investments.
3. User opens direct company opportunities.
4. User switches to fund allocation mode.
5. AI recommends VC, PE, hedge fund, and private credit managers.
6. User opens a fund memo and mandate-fit explanation.
7. User saves one direct deal and one fund allocation into active review.

## 12. POC Data States

The frontend should simulate different profile states:

- Draft profile.
- Uploading documents.
- AI analyzing.
- Needs user input.
- Verified.
- Investor-ready.
- Matched.
- In deal room.
- Flagged for admin review.

These states can be controlled by buttons or prebuilt demo paths.

## 13. Suggested Frontend Interactions

Important interactions:

- Demo account selector.
- Profile switcher.
- Intent switcher: raise, invest, both, advisor.
- Drag-and-drop upload simulation.
- Animated AI analysis progress.
- Auto-fill profile animation.
- Editable extracted fields.
- Score cards.
- Match score ring.
- AI memo drawer or page.
- Data room folder accordion.
- Deal pipeline kanban.
- Risk flag panel.
- Investor mandate comparison table.

## 14. Recommended POC Navigation

Main navigation:

- Home.
- Demo Login.
- Dashboard.
- Profile Builder.
- AI Analysis.
- Valuation.
- Matches.
- Opportunities.
- Data Room.
- Deal Room.
- AI Memo.
- Admin Review.

Navigation should adapt to the active profile and intent. For example, a VC profile in "Raise From LPs" mode should emphasize LP matches and fund data room readiness, while the same VC profile in "Invest In Startups" mode should emphasize startup opportunities, mandate fit, and deal rooms.

## 15. POC Content Tone

The copy should be confident, clear, and finance-native.

Use terms like:

- Verified opportunity.
- Investor-ready profile.
- Mandate fit.
- Data room completeness.
- Valuation range.
- Financial quality score.
- Risk flags.
- Diligence summary.
- Allocator memo.
- LP match.
- Capital-raising profile.
- Opportunity profile.

Avoid vague phrases like:

- Revolutionary platform.
- Disrupting investing.
- Magical AI.
- One-click funding.

The platform should feel credible, not exaggerated.

## 16. POC Success Criteria

The POC is successful if a viewer understands:

- The platform saves investor time.
- AI verifies and structures opportunities before investors see them.
- Profiles raising capital can create strong investor-ready profiles with minimal manual work.
- The system supports startups, funds, hedge funds, PE, family offices, funds of funds, and any investment organization with flexible capital-raising or capital-deploying intent.
- A VC, PE fund, hedge fund, family office, or fund of funds can raise capital and invest from the same account.
- The AI matching engine is the main product advantage.
- The platform is serious enough for professional investors.

## 17. Recommended Build Order

1. Create design system and visual theme.
2. Build landing page.
3. Build demo login/account selector.
4. Build shared dashboard layout.
5. Build mocked data model in frontend.
6. Build profile and intent switcher.
7. Build generic profile builder for raising, investing, or both.
8. Build document upload and AI extraction simulation.
9. Build AI analysis and verification page.
10. Build valuation simulation page.
11. Build matching engine simulation page.
12. Build investor opportunity dashboard.
13. Build data room simulation.
14. Build investor memo page.
15. Build deal room simulation.
16. Build admin review page.
17. Polish animations and demo flow.

## 18. Demo Script

Suggested demo storyline:

1. Start on the landing page and explain the investor pain.
2. Open the Startup / Company Raising demo.
3. Upload a pitch deck and show AI auto-filling the profile.
4. Show AI verification, valuation, risk flags, and investor memo.
5. Show matched investors with reasons.
6. Switch to Family Office / Allocator demo.
7. Open the same opportunity from investor view.
8. Show how the investor sees verified data, valuation, risk, and memo immediately.
9. Open the data room and deal room.
10. Switch to a VC or PE demo account and show the same organization raising from LPs and investing in opportunities.
11. End by showing that the platform supports funds, hedge funds, PE, family offices, and funds of funds as flexible multi-intent profiles.

## 19. Important Notes

- The POC should never pretend that real verification or real investment advice has occurred.
- Use labels like "Demo Simulation" where appropriate.
- AI outputs should be realistic but clearly mocked.
- Financial numbers should be sample data.
- The POC should prioritize storytelling, usability, and investor confidence.
- The product should feel much bigger than a form-based marketplace.
