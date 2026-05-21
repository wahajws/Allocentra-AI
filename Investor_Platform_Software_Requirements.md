# AI Investor Platform - Software Engineering Requirements Document

## 1. Product Overview

The AI Investor Platform is a verified capital-matching and due-diligence platform for investors, fund managers, venture capital firms, private equity firms, hedge funds, family offices, funds of funds, startups, founders, and other organizations seeking or providing capital.

The main purpose of the platform is to make the investor's life easier. Before an opportunity reaches an investor, the system should collect required documents, extract key data, verify the entity, analyze financials, perform valuation support, identify risks, and produce an investor-ready profile. Investors should spend less time on basic verification, document chasing, and manual financial calculations, and more time on high-quality decision-making.

The platform should support a broad capital ecosystem, not only startup fundraising. A user may be a startup founder raising seed capital, a VC fund raising from limited partners, a private equity firm evaluating mature companies, a hedge fund looking for capital or deals, a family office investing directly, or a fund of funds allocating into managers.

## 2. Core Product Goal

Build an AI-assisted investment platform that:

- Allows capital seekers to create verified funding profiles with minimal manual data entry.
- Uses documents, websites, and uploaded materials to auto-populate structured profiles.
- Uses AI agents and ML models to verify entities, analyze financials, assess risk, and support valuation.
- Creates a trusted, investor-ready deal profile before investors review it.
- Matches investors and capital seekers using a smart financial matching engine.
- Supports startup, VC, private equity, hedge fund, fund of funds, family office, institutional, and alternative investment use cases.

## 3. Key Product Principles

### 3.1 Investor-First Experience

The platform must reduce investor workload by preparing clean, verified, and structured information before an opportunity is presented.

The investor should quickly understand:

- Who is raising capital.
- What type of opportunity it is.
- Whether the entity is verified.
- What documents are available.
- What valuation or financial analysis has been performed.
- What risks exist.
- Why the opportunity matches the investor's mandate.

### 3.2 Minimal Manual Data Entry

Users should not be forced to fill long forms if they already have documents or a website.

The platform should extract information from:

- Company profile documents.
- Pitch decks.
- Investment teasers.
- Term sheets.
- SAFE documents.
- Financial models.
- Data room documents.
- Fund decks.
- Fund memorandums.
- Websites.
- LinkedIn/company pages where available.

If information cannot be extracted confidently, the system should ask the user to complete only the missing fields.

### 3.3 Generic But Finance-Smart

The platform must support many capital-seeking profiles, but it must understand financial context deeply.

It should be able to distinguish between:

- Startup equity round.
- SAFE or convertible note.
- Venture capital fund raise.
- Private equity transaction.
- Hedge fund capital raise.
- Family office allocation.
- Fund of funds allocation.
- Private credit or debt opportunity.
- Asset-backed or receivables-backed investment.
- Strategic acquisition or majority equity sale.

### 3.4 Verification Before Matching

The platform should not simply list opportunities. It should verify, score, and structure them first.

An investor should be able to trust that the platform has already performed baseline diligence, document checks, financial review, and risk flagging.

## 4. User Personas

## 4.1 Founder / Entrepreneur

A person or team raising capital for a startup or early-stage business.

Primary needs:

- Create a fundraising profile quickly.
- Upload pitch deck, company profile, financial model, term sheet, or website.
- Get AI help completing missing information.
- Receive valuation support.
- Prepare data room.
- Match with relevant investors.
- Understand investor questions and readiness gaps.

## 4.2 Startup Company

A company seeking seed, Series A, growth, strategic, debt, or alternative financing.

Primary needs:

- Present problem, solution, product, market, traction, team, financials, valuation, and funding ask.
- Upload required company and financial documents.
- Get AI-generated investor memo and readiness score.
- Match with angels, VCs, family offices, corporates, or institutional investors.

## 4.3 Venture Capital Fund

A VC firm or fund that may invest into startups and also raise capital from LPs.

Primary needs:

- Create fund profile.
- Present fund thesis, portfolio, pipeline, team, target fund size, track record, stage focus, and sector focus.
- Raise from LPs, funds of funds, family offices, DFIs, and institutional investors.
- Discover startups that match the fund thesis.

## 4.4 Fund Manager

A person managing a fund, SPV, syndicate, private credit vehicle, hedge fund, or alternative investment structure.

Primary needs:

- Present strategy, returns, risk controls, fund structure, target investors, and documents.
- Raise capital from LPs or allocators.
- Manage multiple fund or investment profiles.

## 4.5 Private Equity Firm

A firm investing in mature companies, buyouts, growth equity, or majority/minority transactions.

Primary needs:

- Discover mature businesses.
- Review EBITDA, revenue, growth roadmap, customer concentration, sector, margins, and deal terms.
- Compare valuation multiples.
- Use AI for financial analysis and risk review.

## 4.6 Hedge Fund

A fund manager seeking allocations or reviewing alternative investment opportunities.

Primary needs:

- Create verified fund profile.
- Present strategy, AUM, track record, risk metrics, liquidity terms, mandate, fund structure, and investor suitability.
- Match with family offices, funds of funds, institutional allocators, and qualified investors.

## 4.7 Family Office

A private wealth investment organization investing directly, into funds, or through co-investments.

Primary needs:

- Define mandate, sectors, geographies, check size, return expectations, risk appetite, liquidity preferences, and impact preferences.
- Discover startups, funds, private equity opportunities, hedge funds, and private credit deals.
- Receive AI-generated fit explanation and risk summary.

## 4.8 Fund of Funds

An investor allocating capital into VC funds, hedge funds, private equity funds, or emerging managers.

Primary needs:

- Discover verified fund managers.
- Compare strategy, track record, team, fund terms, risk metrics, and portfolio construction.
- Use AI to evaluate manager fit.

## 4.9 Institutional Investor / DFI / Impact Investor

An organization investing based on mandate, policy, ESG, impact, development finance, or institutional allocation requirements.

Primary needs:

- Find verified opportunities with strong documentation.
- Review impact claims, governance, compliance, risk controls, and financial structure.
- Match with opportunities based on mandate and suitability.

## 4.10 Advisor / Investment Banker / Broker

A professional assisting companies or funds with fundraising.

Primary needs:

- Manage multiple client profiles.
- Upload documents on behalf of clients.
- Prepare investor-ready profiles.
- Track investor interest and document requests.

## 4.11 Platform Admin / Compliance Reviewer

Internal platform operator responsible for oversight.

Primary needs:

- Review flagged profiles.
- Manage verification rules.
- Approve or restrict profiles.
- Monitor suspicious activity.
- Manage user reports and compliance workflows.

## 5. Account And Profile Model

The system must support multi-role users.

A single user account may own or participate in multiple profiles:

- Personal investor profile.
- Startup profile.
- Fund profile.
- Investment firm profile.
- Hedge fund profile.
- Family office profile.
- Advisor profile.
- Private company investment profile.

The platform should not assume one user equals one role. A person may be both investor and founder, or a VC may both raise capital and invest in startups.

## 6. Profile Types

## 6.1 Startup Funding Profile

Required sections:

- Company name.
- Website.
- Country and legal jurisdiction.
- Incorporation details.
- Founder/team details.
- Problem.
- Solution.
- Product/service.
- Target customer.
- Market size.
- Business model.
- Traction.
- Revenue.
- Unit economics.
- Financial projections.
- Current funding round.
- Instrument type.
- Valuation or valuation expectation.
- Use of funds.
- Existing investors.
- Cap table.
- Data room.
- Risk factors.

## 6.2 Fundraising Fund Profile

For VC, PE, hedge fund, private credit, impact fund, real estate fund, SPV, or alternative fund raising capital.

Required sections:

- Fund name.
- Fund manager.
- Investment firm.
- Fund type.
- Strategy.
- Thesis.
- Target fund size.
- Minimum commitment.
- Target investors.
- Stage/sector/geography focus.
- Historical performance or track record.
- Portfolio or pipeline.
- Fund structure.
- Fees and carry.
- Liquidity terms.
- Risk framework.
- Legal documents.
- Compliance disclosures.
- Data room.

## 6.3 Investor Profile

Required sections:

- Investor type.
- Individual or organization.
- Geography.
- Investment mandate.
- Preferred sectors.
- Preferred stages.
- Preferred asset classes.
- Check size.
- Target return.
- Risk appetite.
- Liquidity preference.
- Direct investment vs fund investment.
- Impact/ESG preference.
- Accreditation or qualification status where applicable.
- Confidentiality preferences.

## 6.4 Private Company Investment Profile

For mature companies seeking PE, strategic capital, debt, or acquisition.

Required sections:

- Company background.
- Sector.
- Revenue history.
- EBITDA history.
- Gross margin.
- Customers.
- Certifications.
- Assets.
- Debt.
- Growth roadmap.
- Deal type.
- Majority/minority sale.
- Valuation expectation.
- Use of proceeds.
- Exit options.
- Data room.

## 6.5 Structured Debt / Private Credit Profile

Required sections:

- Instrument type.
- Borrower or asset originator.
- Underlying asset.
- Target raise.
- Yield.
- Tenor.
- Security/collateral.
- Repayment source.
- First-loss or credit enhancement.
- Risk controls.
- Monitoring process.
- Legal structure.
- Eligible investor type.
- Data room.

## 7. Core Features

## 7.1 Intelligent Onboarding

The system must ask the user what they want to do:

- Raise capital for a startup.
- Raise capital for a fund.
- Raise capital for a hedge fund.
- Raise capital for a private company.
- Invest directly into startups.
- Invest into funds.
- Discover private equity opportunities.
- Discover hedge funds.
- Act as advisor.

The system should then create the right profile flow.

## 7.2 Document-First Profile Creation

Users should be able to start by uploading documents instead of filling forms.

Supported documents:

- Pitch deck.
- Company profile.
- Investment teaser.
- Executive summary.
- Business plan.
- Financial model.
- Cap table.
- Term sheet.
- SAFE agreement.
- Fund deck.
- Fund memorandum.
- Fund factsheet.
- Legal registration documents.
- Audited or unaudited financials.
- Website URL.

The system should extract:

- Company or fund name.
- Description.
- Sector.
- Geography.
- Team.
- Business model.
- Financial figures.
- Fundraising ask.
- Valuation expectation.
- Investment terms.
- Market information.
- Traction.
- Risks.
- Use of funds.

## 7.3 Website Data Extraction

Users should be able to provide a website link.

The system should scrape and analyze public website content to extract:

- Company description.
- Product/service.
- Team.
- Contact information.
- Sector.
- Market positioning.
- Customer claims.
- Case studies.
- Pricing, if public.
- Public credibility signals.

The system should show extracted data to the user for confirmation.

## 7.4 Auto-Populated Forms

After document and website extraction, the system should auto-fill the profile.

Each field should have a confidence status:

- High confidence.
- Medium confidence.
- Low confidence.
- Missing.
- User-confirmed.

Users should only be asked to complete missing or low-confidence fields.

## 7.5 AI Verification System

The platform must include AI agents for verification.

Verification areas:

- Identity verification.
- Company/entity verification.
- Document completeness.
- Document consistency.
- Website consistency.
- Team and ownership verification.
- Financial consistency.
- Fundraising claim verification.
- Risk and red-flag detection.

Verification statuses:

- Draft.
- Submitted.
- AI reviewed.
- Needs information.
- Verified.
- Verified plus.
- Flagged.
- Restricted.

## 7.6 Financial Analysis Engine

The platform must analyze financial information and produce investor-friendly outputs.

For startups:

- Revenue analysis.
- Burn rate.
- Runway.
- Gross margin.
- CAC.
- LTV.
- LTV/CAC.
- Payback period.
- Churn.
- Retention.
- Growth rate.
- Revenue quality.
- Funding requirement.
- Use of funds analysis.

For funds:

- Target fund size.
- Deployment plan.
- Management fees.
- Carry structure.
- Historical return analysis.
- Portfolio construction.
- Loss ratio assumptions.
- TVPI, DPI, IRR, MOIC where applicable.
- Liquidity terms.
- Risk concentration.

For PE/private companies:

- Revenue and EBITDA trends.
- EBITDA margin.
- Comparable multiple support.
- Debt capacity.
- Customer concentration.
- Working capital needs.
- Growth roadmap.
- Exit multiple assumptions.

For hedge funds:

- Strategy classification.
- AUM.
- Historical returns.
- Volatility.
- Sharpe ratio.
- Drawdown.
- Liquidity.
- Lock-up terms.
- Correlation.
- Risk exposure.

## 7.7 Valuation Engine

The system must support valuation workflows by profile type.

Startup valuation methods:

- Pre-money/post-money calculation.
- SAFE conversion scenarios.
- Convertible note scenarios.
- Dilution calculation.
- Option pool impact.
- Venture method.
- Comparable startup benchmarks where available.
- Revenue multiple method where applicable.
- Milestone-based valuation support.

Private company valuation methods:

- EBITDA multiple.
- Revenue multiple.
- Discounted cash flow support.
- Comparable transaction support.
- Growth-adjusted valuation.
- Scenario valuation.

Fund valuation / allocator analysis:

- Fund return model.
- Target portfolio construction.
- Required exit outcomes.
- Loss-rate assumptions.
- Expected MOIC/IRR.
- Management fee and carry impact.

Debt/private credit analysis:

- Yield.
- Tenor.
- Coverage ratio.
- Collateral value.
- Default scenario.
- First-loss protection.
- Cash-flow coverage.

The platform should not present AI valuation as legal, tax, or investment advice. It should provide decision-support analysis and clearly flag assumptions.

## 7.8 AI Matching Engine

This is the most important feature of the platform.

The AI Matching Engine must match:

- Startups with investors.
- Funds with LPs.
- VC funds with funds of funds.
- Hedge funds with allocators.
- Private equity opportunities with PE firms and family offices.
- Private credit opportunities with yield-focused investors.
- Strategic investors with relevant companies.
- Co-investors with other investors.

Matching dimensions:

- Asset class.
- Stage.
- Sector.
- Geography.
- Check size.
- Fund size.
- Round size.
- Instrument type.
- Valuation range.
- Yield target.
- Risk appetite.
- Liquidity preference.
- Investment horizon.
- Impact/ESG mandate.
- Return expectation.
- Investor accreditation or eligibility.
- Minimum commitment.
- Data room completeness.
- Verification status.
- Financial quality score.
- Strategic fit.
- Past investment behavior.

Each match must include:

- Match score.
- Reason for match.
- Key fit factors.
- Key concerns.
- Missing information.
- Suggested next step.

Example:

"92% match because this family office prefers Southeast Asia healthcare startups, USD 250k-1M checks, seed-stage companies, strong AI-health thesis, and verified data room. Main concern: customer retention data is incomplete."

## 7.9 Investor Opportunity Dashboard

Investors should see opportunities in a clean dashboard.

Dashboard cards should show:

- Opportunity name.
- Profile type.
- Sector.
- Geography.
- Funding ask.
- Valuation/yield/target return.
- Verification status.
- Match score.
- Financial readiness score.
- Data room completeness.
- Key risks.
- Recommended action.

Investors should be able to filter by:

- Startup.
- Fund.
- Hedge fund.
- Private equity.
- Private credit.
- Geography.
- Sector.
- Stage.
- Ticket size.
- Valuation.
- Yield.
- Verification level.
- Risk level.
- Data room completeness.

## 7.10 Capital Seeker Dashboard

Capital seekers should see:

- Profile completeness.
- Verification status.
- Missing documents.
- AI readiness score.
- Valuation summary.
- Investor match list.
- Investor interest.
- Data room views.
- Questions received.
- Next recommended actions.

## 7.11 Data Room

The platform must include secure data rooms.

Features:

- Document upload.
- Folder structure by profile type.
- Required document checklist.
- AI document classification.
- AI document summary.
- Investor access controls.
- NDA-gated access.
- View/download permissions.
- Access logs.
- Version history.
- Missing document alerts.

Startup data room categories:

- Company formation.
- Cap table.
- Pitch materials.
- Financials.
- Product.
- Customers.
- Legal.
- IP.
- Team.
- Fundraising documents.

Fund data room categories:

- Fund documents.
- Legal structure.
- Track record.
- Portfolio.
- Pipeline.
- Financial model.
- LP terms.
- Risk framework.
- Compliance.

## 7.12 AI Investment Memo Generator

The system should generate investor memos.

Memo sections:

- Executive summary.
- Opportunity overview.
- Investment thesis.
- Market.
- Product or strategy.
- Business model.
- Team.
- Traction or track record.
- Financial analysis.
- Valuation analysis.
- Deal terms.
- Risk factors.
- Mitigants.
- Open questions.
- Recommendation summary.

The memo should be editable and should clearly show which parts are based on uploaded documents and which parts are AI interpretation.

## 7.13 AI Due Diligence Assistant

The platform should generate due diligence questions.

Question categories:

- Company.
- Market.
- Product.
- Customers.
- Competition.
- Financials.
- Legal.
- IP.
- Team.
- Fund terms.
- Risk.
- Exit.
- Compliance.

The system should track which questions are answered and which remain open.

## 7.14 Deal Room

When both sides agree to connect, the platform should create a deal room.

Features:

- Secure messaging.
- Document request list.
- Q&A thread.
- Meeting notes.
- Task checklist.
- Status pipeline.
- Term sheet upload.
- Internal investor notes.
- Decision log.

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

## 7.15 Admin And Compliance Dashboard

Admins should be able to:

- Review flagged profiles.
- View verification results.
- Override verification status.
- Suspend profiles.
- Manage user reports.
- Monitor suspicious behavior.
- Review AI red flags.
- Manage platform taxonomies.
- Manage document templates.

## 8. AI Agent Requirements

The AI system should be composed of specialized agents.

## 8.1 Document Extraction Agent

Purpose:

Extract structured data from uploaded files and websites.

Outputs:

- Extracted fields.
- Source references.
- Confidence score.
- Missing fields.

## 8.2 Entity Verification Agent

Purpose:

Verify whether the entity appears legitimate and internally consistent.

Checks:

- Company name consistency.
- Registration document consistency.
- Website consistency.
- Team consistency.
- Email domain consistency.
- Document metadata.
- Legal name vs brand name.

## 8.3 Financial Analyst Agent

Purpose:

Analyze financial documents and calculate investor-facing metrics.

Outputs:

- Revenue growth.
- Margins.
- CAC/LTV.
- Burn/runway.
- Return assumptions.
- Risk notes.
- Financial inconsistencies.

## 8.4 Valuation Agent

Purpose:

Support valuation analysis by opportunity type.

Outputs:

- Suggested valuation range.
- Method used.
- Key assumptions.
- Scenario analysis.
- Dilution effects.
- Comparable logic where available.
- Warnings and limitations.

## 8.5 Risk Agent

Purpose:

Identify red flags before investors review the opportunity.

Examples:

- Missing incorporation documents.
- Inconsistent revenue numbers.
- Unrealistic growth assumptions.
- No clear use of funds.
- Weak customer evidence.
- Unclear ownership.
- Conflicting valuation claims.
- Poor data room completeness.
- Missing fund legal documents.

## 8.6 Matching Agent

Purpose:

Recommend the best investor, fund, startup, company, or opportunity match.

Outputs:

- Match score.
- Ranking.
- Explanation.
- Concerns.
- Suggested outreach angle.

## 8.7 Investor Memo Agent

Purpose:

Generate an investor-readable memo from verified profile data.

Outputs:

- Investment memo.
- Summary.
- Open questions.
- Risk/mitigant table.

## 9. Scoring System

The platform should calculate multiple scores.

## 9.1 Verification Score

Measures confidence that the entity is real and documents are consistent.

## 9.2 Data Room Completeness Score

Measures whether required documents are present.

## 9.3 Financial Quality Score

Measures quality of financial data and assumptions.

## 9.4 Investor Readiness Score

Measures whether the opportunity is ready to be shown to investors.

## 9.5 Match Score

Measures fit between capital seeker and capital provider.

## 9.6 Risk Score

Measures red flags and unresolved diligence issues.

## 10. Security And Privacy Requirements

The platform will handle sensitive financial and legal information.

Requirements:

- Role-based access control.
- Multi-factor authentication.
- Secure document storage.
- Encryption in transit.
- Encryption at rest.
- Audit logs.
- Granular data room permissions.
- NDA-gated access.
- Download control.
- Watermarking for sensitive documents.
- User activity logs.
- Admin access logging.
- Secure deletion workflow.

## 11. Compliance Requirements

The platform must be designed carefully because it relates to investments and securities.

Requirements:

- Jurisdiction-aware disclaimers.
- Investor qualification/accreditation workflows where required.
- KYC/KYB support.
- AML screening support.
- Risk disclosures.
- Suitability warnings.
- Clear distinction between AI analysis and investment advice.
- Terms of use for private offerings.
- Compliance review for public visibility of opportunities.

The platform should not automatically execute investments in the MVP unless legal and regulatory requirements are fully handled.

## 12. MVP Scope

The MVP should focus on the highest-value workflow: making opportunities investor-ready and matching them with the right investors.

MVP features:

- User account system.
- Multi-profile support.
- Startup profile.
- Fund profile.
- Investor profile.
- Document upload.
- Website URL intake.
- AI document extraction.
- Auto-populated profile forms.
- Missing information prompts.
- Verification status.
- Data room checklist.
- Financial analysis summary.
- Basic valuation support.
- AI matching engine.
- Investor dashboard.
- Capital seeker dashboard.
- AI investor memo.
- Secure connection request.
- Basic deal room.
- Admin review dashboard.

## 13. Post-MVP Features

Future features:

- Full KYC/KYB provider integration.
- External company registry integrations.
- LinkedIn enrichment.
- Advanced valuation benchmark database.
- Cap table scenario modeling.
- Advanced fund performance analytics.
- Investor CRM.
- Email outreach automation.
- Meeting scheduling.
- Term sheet negotiation assistant.
- E-signature integration.
- Payment or commitment workflow.
- Secondary transaction support.
- Portfolio monitoring.
- LP reporting.
- Mobile app.
- API for institutional investors.

## 14. Success Metrics

Platform success should be measured by:

- Time saved for investors during initial review.
- Percentage of profiles auto-populated from documents.
- Percentage of verified profiles.
- Data room completeness rate.
- Number of qualified investor matches.
- Investor response rate.
- Deal room conversion rate.
- Reduction in missing-document requests.
- Accuracy of extracted profile data.
- User satisfaction from investors and capital seekers.

## 15. Non-Functional Requirements

## 15.1 Usability

The platform must be easy to use for non-technical finance professionals.

Requirements:

- Clean dashboard.
- Guided onboarding.
- Minimal manual entry.
- Plain-language AI explanations.
- Clear next steps.
- Fast document upload.
- Easy correction of extracted data.

## 15.2 Performance

Requirements:

- Fast profile loading.
- Background processing for large documents.
- Progress indicators for AI analysis.
- Search and filtering should be responsive.

## 15.3 Reliability

Requirements:

- Uploaded documents must not be lost.
- AI extraction jobs should be retryable.
- Verification results should be versioned.
- Audit history must be preserved.

## 15.4 Scalability

Requirements:

- Support many user types and profile types.
- Support large document sets.
- Support future investment categories.
- Matching engine should scale with growing investor and opportunity database.

## 15.5 Explainability

AI decisions must be explainable.

Requirements:

- Show why a match was recommended.
- Show source documents for extracted fields.
- Show assumptions behind valuation.
- Show reasons behind risk flags.
- Allow human correction.

## 16. Recommended Initial Navigation

Main navigation:

- Dashboard.
- My Profiles.
- Opportunities.
- Matches.
- Data Room.
- Deal Rooms.
- AI Memos.
- Messages.
- Settings.
- Admin, for internal users only.

## 17. High-Level User Flow

## 17.1 Capital Seeker Flow

1. User signs up.
2. User selects profile type.
3. User uploads documents and website URL.
4. AI extracts data.
5. Profile is auto-populated.
6. User confirms or edits extracted data.
7. AI checks missing documents.
8. AI verifies entity and documents.
9. AI performs financial and valuation analysis.
10. AI generates investor memo.
11. Profile receives readiness score.
12. Matching engine recommends investors.
13. User sends connection requests.
14. Interested investors access deal room.

## 17.2 Investor Flow

1. Investor signs up.
2. Investor creates mandate/profile.
3. AI recommends matching opportunities.
4. Investor reviews dashboard cards.
5. Investor opens AI memo and verification summary.
6. Investor requests data room access.
7. Investor asks questions in deal room.
8. Investor tracks diligence status.
9. Investor passes, follows, or proceeds to term sheet.

## 18. Open Questions

- Which geography and regulatory jurisdiction should the MVP target first?
- Will the platform support only private introductions at first, or public opportunity browsing?
- Will investor accreditation be required before viewing deal details?
- Will AI valuation be displayed as a range, score, or full report?
- Should external registry verification be part of MVP or post-MVP?
- Should the first version prioritize startups, funds, or hedge/private equity profiles?
- What Alibaba/Qwen model deployment mode will be used: API, private cloud, or self-hosted?

