const DOCUMENT_STAGES = [
  "File received",
  "Classified",
  "Text and table extraction",
  "Key field mapping",
  "Cross-document checks",
  "Financial normalization",
  "Risk flags",
  "Profile update"
];

const DATA = {
  accounts: [
    {
      id: "founder",
      name: "Company / Startup / Asset Owner",
      org: "Sabai Health AI",
      description: "Shows document-first onboarding for any company or asset owner that can raise capital, find strategic buyers, or deploy treasury into vetted opportunities.",
      icon: "rocket",
      profiles: [{ id: "sabai", name: "Sabai Health AI", type: "Startup", intents: ["both", "raise", "deploy"], defaultIntent: "raise" }]
    },
    {
      id: "vc",
      name: "Multi-Role VC Firm",
      org: "NexBridge Capital",
      description: "Shows a VC fund raising from LPs while also reviewing startup opportunities that fit its mandate.",
      icon: "network",
      profiles: [
        { id: "nexbridge", name: "NexBridge Ventures Fund I", type: "VC Fund", intents: ["both", "raise", "deploy"], defaultIntent: "both" },
        { id: "nexbridge-mandate", name: "Seed AI Investment Mandate", type: "Investment Mandate", intents: ["both", "raise", "deploy"], defaultIntent: "deploy" }
      ]
    },
    {
      id: "pe",
      name: "Private Equity Firm",
      org: "Meridian Private Equity",
      description: "Shows PE fund raising plus company acquisition review with EBITDA multiple and diligence workflow.",
      icon: "building-2",
      profiles: [{ id: "meridian", name: "Meridian Growth Fund II", type: "PE Fund", intents: ["both", "raise", "deploy"], defaultIntent: "both" }]
    },
    {
      id: "hedge",
      name: "Hedge Fund Manager",
      org: "Orion Macro Alpha",
      description: "Shows hedge fund allocator diligence, risk metrics, liquidity terms, and document verification.",
      icon: "line-chart",
      profiles: [{ id: "orion", name: "Orion Macro Alpha Fund", type: "Hedge Fund", intents: ["both", "raise", "deploy"], defaultIntent: "both" }]
    },
    {
      id: "family",
      name: "Family Office / Allocator",
      org: "Atlas Family Office",
      description: "Shows investor-side review, mandate-fit analysis, data room readiness, and memo workflow.",
      icon: "landmark",
      profiles: [
        { id: "atlas-direct", name: "Direct Investment Mandate", type: "Family Office", intents: ["both", "raise", "deploy"], defaultIntent: "deploy" },
        { id: "atlas-fund", name: "Fund Allocation Mandate", type: "Allocator", intents: ["both", "raise", "deploy"], defaultIntent: "deploy" }
      ]
    },
    {
      id: "fof",
      name: "Fund of Funds",
      org: "HarborGate FoF",
      description: "Shows manager allocation review across VC, PE, hedge funds, and private credit.",
      icon: "layers-3",
      profiles: [{ id: "harborgate", name: "Emerging Manager Allocation", type: "Fund of Funds", intents: ["both", "raise", "deploy"], defaultIntent: "deploy" }]
    },
    {
      id: "admin",
      name: "Platform Admin",
      org: "Allocentra Trust Desk",
      description: "Shows KYB, document inconsistency, manual review, and compliance workflow.",
      icon: "shield-check",
      profiles: [{ id: "admin", name: "Trust & Verification Queue", type: "Admin", intents: ["admin"], defaultIntent: "admin" }]
    }
  ],
  profiles: {
    sabai: {
      id: "sabai",
      name: "Sabai Health AI",
      legalName: "SabaiHealth Pte. Ltd.",
      type: "Startup",
      status: "Verified Plus",
      sector: "AI Health Companion",
      geography: "Singapore / Global",
      website: "sabaihealth.com",
      registration: "202506814N",
      jurisdiction: "Singapore",
      incorporation: "2025-01-18",
      stage: "Seed / SAFE",
      ask: "SAFE now; institutional round up to USD 10M",
      summary: "Message-first AI health companion delivered through LINE, WhatsApp, and Telegram with human-in-loop governance.",
      directors: [
        ["Rohit Nambiar", "Co-founder / Director", "Product, distribution, strategic partnerships"],
        ["San Eng", "Co-founder / Director", "Clinical safety, operations, AI governance"],
        ["Asha Menon", "Independent advisor", "Healthcare compliance and regional expansion"]
      ],
      shareholders: [
        ["Founders", "71.0%", "Ordinary shares"],
        ["Angel syndicate", "12.5%", "Ordinary / SAFE conversion rights"],
        ["Option pool", "10.0%", "Unallocated ESOP"],
        ["Strategic advisors", "6.5%", "Vested advisory equity"]
      ],
      terms: {
        instrument: "SAFE",
        raise: "USD 1.0M strategic angels; up to USD 10M institutional",
        valuationCap: "USD 24M",
        discount: "20%",
        proRata: "Major investors only",
        liquidation: "Converts into next priced equity round",
        useOfFunds: "Clinical safety layer, model orchestration, distribution partnerships, regulatory readiness"
      },
      documents: [
        doc("Pitch Deck", "Sabai_Seed_Deck_Apr2026.pdf", "18 pages", "92%", "Extracted problem, solution, market, team, ask, traction narrative", ["Use of funds needs board-approved budget backup"]),
        doc("SAFE Agreement", "Sabai_SAFE_Template.doc", "14 clauses", "88%", "Extracted valuation cap, discount, conversion mechanics, pro rata rights", ["Jurisdiction-specific counsel review required"]),
        doc("Financial Model", "Sabai_3Y_Model.xlsx", "9 sheets", "81%", "Parsed subscription revenue, enterprise pipeline, CAC, burn, runway", ["Retention cohort data is still early"]),
        doc("Company Profile", "Sabai_Company_Profile.pdf", "6 pages", "90%", "Mapped directors, product, markets, distribution channels", []),
        doc("Cap Table", "Sabai_CapTable.xlsx", "4 sheets", "84%", "Identified shareholder classes, option pool, SAFE conversion impact", ["Advisor equity vesting schedule missing"]),
        doc("Website URL", "https://sabaihealth.com", "Public site", "86%", "Validated product claim consistency and contact domain", [])
      ],
      financialReview: [
        ["ARR exit year 1", "USD 1.2M", "Model", "Base case assumes 3% premium conversion"],
        ["Gross margin", "76%", "Financial model", "Cloud and human-review costs included"],
        ["Monthly burn", "USD 185k", "Cash flow model", "Runway depends on hiring plan"],
        ["Runway post-round", "16 months", "Model", "Assumes USD 2.5M initial close"],
        ["LTV/CAC", "4.1x", "Unit economics", "Needs cohort validation"]
      ],
      valuation: [
        ["Venture method", "USD 18M - 26M pre-money", "Assumes 10x revenue at exit and 30x seed return target"],
        ["Revenue multiple", "USD 16M - 23M", "Based on early AI-health SaaS comps with haircut"],
        ["SAFE dilution", "7.7% - 11.1%", "Depends on final raise size and valuation cap"],
        ["Downside case", "USD 11M - 15M", "Lower conversion and higher safety review cost"]
      ],
      matchBreakdown: [
        ["Sector fit", 96, "Healthtech and AI access mandate"],
        ["Stage fit", 92, "Seed / pre-Series A"],
        ["Ticket fit", 88, "USD 250k - 1M family office checks"],
        ["Data room readiness", 84, "Core docs present, cohort evidence still thin"],
        ["Risk appetite fit", 77, "Regulated healthcare exposure"]
      ],
      risks: ["Clinical safety claims require jurisdiction-specific review", "Retention evidence remains early", "SAFE template requires counsel review"],
      mitigants: ["Human-in-loop governance", "Message-first distribution", "Lean launch and multiple revenue streams"]
    },
    ladderpro: {
      id: "ladderpro",
      name: "LadderPro Impact Receivables",
      legalName: "LadderPro Holdings Pte. Ltd.",
      type: "Private Credit",
      status: "Verified",
      sector: "Impact Receivables / Structured Debt",
      geography: "ASEAN / Global",
      website: "ladder-pro.com",
      registration: "202312904R",
      jurisdiction: "Singapore",
      incorporation: "2023-09-03",
      stage: "Series 1 Issuance",
      ask: "USD 40M senior impact debt",
      summary: "Structured financing platform using future NGO donation receivables as investable collateral-like cash flows.",
      directors: [
        ["Yee Tieng Chew", "Managing Director", "Impact capital and investor relations"],
        ["Daniel Koh", "Credit Committee Chair", "Receivables risk and portfolio monitoring"],
        ["Maya Rahman", "Independent Director", "Governance and NGO compliance"]
      ],
      shareholders: [
        ["Founder group", "64.0%", "Ordinary shares"],
        ["Impact anchor", "18.0%", "Preference shares"],
        ["Management pool", "8.0%", "Options"],
        ["Strategic partners", "10.0%", "Ordinary shares"]
      ],
      terms: {
        instrument: "Senior asset-backed impact debt",
        raise: "USD 40M",
        yield: "8% for 2-year tranche; 9-10% for 3-5-year tranche",
        security: "Future NGO receivables contracts; controlled disbursement",
        firstLoss: "10% proposed junior / first-loss layer",
        useOfFunds: "Fund donor acquisition campaigns, underwriting systems, monitoring infrastructure"
      },
      documents: [
        doc("Investor Teaser", "LadderPro_Investor_Teaser_v20.pdf", "4 pages", "91%", "Extracted raise, tranche, yield, risk controls, target investors", []),
        doc("Receivables Model", "LadderPro_Cashflow_Model.xlsx", "12 sheets", "83%", "Parsed donor LTV, attrition, repayment curves, coverage", ["Scenario tabs need formula trace"]),
        doc("Risk Framework", "NGO_Rating_Framework.pdf", "22 pages", "87%", "Mapped governance, financial, compliance, impact, sentiment ratings", []),
        doc("Term Sheet", "Series1_SeniorDebt_Terms.docx", "18 clauses", "78%", "Extracted tenor, covenants, waterfall, first-loss mechanics", ["Security package wording incomplete"]),
        doc("Data Tape", "Donor_Data_Tape_Summary.csv", "6.6M records summary", "80%", "Validated aggregate fields only; raw PII not included", ["Independent audit needed"])
      ],
      financialReview: [
        ["Target raise", "USD 40M", "Teaser", "Tranche allocation USD 10M / USD 30M"],
        ["Indicative yield", "8-10%", "Term sheet", "Tenor-linked pricing"],
        ["Average donor LTV", "4-5 years", "Model", "Repayment in 1-1.5 years"],
        ["First-loss layer", "10%", "Risk framework", "Anchor or LadderPro funded"],
        ["Portfolio records", "6.6M", "Data tape", "16 countries / 30 years"]
      ],
      valuation: [
        ["Coverage scenario", "1.35x - 1.75x", "Base case cash-flow coverage"],
        ["Yield benchmark", "Premium to impact bond range", "5-8% benchmark vs 8-10% target"],
        ["Default stress", "10-18% receivables underperformance", "Still covered with first-loss"],
        ["Liquidity profile", "2Y / 3-5Y", "Tranche-specific investor fit"]
      ],
      matchBreakdown: [
        ["Yield fit", 94, "Family offices and private credit allocators"],
        ["Impact fit", 96, "DFI / impact mandate"],
        ["Data room readiness", 79, "Security package not final"],
        ["Risk appetite fit", 82, "Unrated but data-backed"],
        ["Liquidity fit", 86, "Tranche options"]
      ],
      risks: ["Receivables underperformance", "Unrated instrument", "Security package requires counsel review"],
      mitigants: ["30-year donor data", "5-dimension NGO rating", "Controlled disbursement and clawback"]
    },
    cups: {
      id: "cups",
      name: "Cups Manufacturing",
      legalName: "Cups Packaging Sdn. Bhd.",
      type: "Private Company",
      status: "Verified",
      sector: "Medical / F&B Packaging",
      geography: "Malaysia",
      website: "private",
      registration: "199501338221",
      jurisdiction: "Malaysia",
      incorporation: "1995-06-12",
      stage: "Majority PE equity sale",
      ask: "Sale of 50.06% PE investor stake",
      summary: "Extrusion and thermoforming manufacturer with medical and F&B packaging customers, certifications, and export growth opportunities.",
      directors: [
        ["Dato Lim Wei Han", "Chairman", "Manufacturing governance"],
        ["Tan Mei Ling", "CEO", "Operations and client relationships"],
        ["Arif Jamal", "CFO", "Finance, audit, and PE sale process"]
      ],
      shareholders: [
        ["Existing PE investor", "50.06%", "Ordinary shares for sale"],
        ["Founder family", "34.20%", "Ordinary shares"],
        ["Management", "7.10%", "Ordinary shares"],
        ["Minority investors", "8.64%", "Ordinary shares"]
      ],
      terms: {
        instrument: "Majority equity sale",
        stake: "50.06%",
        valuationBasis: "EBITDA multiple on 2027 forecast",
        buyerRights: "Board control, reserved matters, information rights",
        useOfFunds: "Secondary sale proceeds to selling shareholder; growth capex separately discussed"
      },
      documents: [
        doc("Investment Teaser", "Project_Cups_1Pager.pdf", "2 pages", "89%", "Extracted background, certifications, deal parameters, growth roadmap", []),
        doc("Management Accounts", "Cups_FY2020_FY2024.xlsx", "5 years", "82%", "Parsed revenue, EBITDA, margins, gearing", ["Audited statements required"]),
        doc("Customer List", "Cups_Key_Customers.pdf", "12 customers", "76%", "Identified Medline, Huhtamaki, McDonald's, airline customers", ["Customer concentration needs contract evidence"]),
        doc("Certifications", "ISO_HACCP_FSSC_Certificates.zip", "8 documents", "94%", "Validated ISO9001, ISO14001, ISO13485, HACCP, FSSC", []),
        doc("Term Sheet Draft", "Cups_PE_Sale_Terms.docx", "11 clauses", "70%", "Extracted stake sale and control terms", ["Purchase price not final"])
      ],
      financialReview: [
        ["2024 revenue", "RM25.7M", "Teaser", "Medical contribution increasing"],
        ["2027 revenue forecast", "RM45.9M", "Model", "Driven by USA medical export"],
        ["2027 EBITDA forecast", "RM10.3M", "Model", "22.4% EBITDA margin"],
        ["Gearing", "Low", "Management accounts", "Debt capacity available"],
        ["Solar capacity", "800kWp", "Company profile", "Sustainability credential"]
      ],
      valuation: [
        ["EBITDA multiple", "6.0x - 8.5x", "2027 forecast EBITDA"],
        ["Enterprise value", "RM61.8M - RM87.6M", "Based on RM10.3M EBITDA"],
        ["Stake value", "RM30.9M - RM43.8M", "50.06% stake before adjustments"],
        ["Downside case", "RM40M - RM52M EV", "Lower export conversion"]
      ],
      matchBreakdown: [
        ["PE mandate fit", 93, "Majority stake and EBITDA visibility"],
        ["Sector fit", 88, "Medical packaging and export tailwinds"],
        ["Data room readiness", 76, "Audited financials pending"],
        ["Customer evidence", 70, "Contracts need review"],
        ["Exit path", 82, "Strategic packaging buyer universe"]
      ],
      risks: ["Customer concentration", "Forecast export conversion risk", "Purchase price not final"],
      mitigants: ["Certifications", "Blue-chip client history", "Low gearing and expansion space"]
    },
    nexbridge: {
      id: "nexbridge",
      name: "NexBridge Ventures Fund I",
      legalName: "NexBridge Ventures Fund I, L.P.",
      type: "VC Fund",
      status: "Verified",
      sector: "AI / Healthtech / Fintech / B2B",
      geography: "Southeast Asia",
      website: "nexbridge.vc",
      registration: "Cayman ELP-905412",
      jurisdiction: "Cayman / Singapore manager",
      incorporation: "2026-02-01",
      stage: "LP fundraising + startup deployment",
      ask: "USD 50M target fund size",
      summary: "Emerging VC manager raising Fund I while deploying into seed and Series A AI-native companies in Southeast Asia.",
      directors: [
        ["Amir Shah", "Managing Partner", "AI and SaaS investing"],
        ["Clara Wong", "Partner", "Healthcare and fintech"],
        ["Victor Lee", "Venture Partner", "Enterprise GTM"]
      ],
      shareholders: [
        ["General Partner", "2.0% GP commitment", "GP economics"],
        ["Anchor LP soft circle", "USD 12M", "Non-binding indication"],
        ["Family office pipeline", "USD 18M", "In diligence"],
        ["Institutional target", "USD 20M", "Open"]
      ],
      terms: {
        instrument: "Limited Partnership Interests",
        targetSize: "USD 50M",
        minimumCommitment: "USD 500k",
        feeCarry: "2% management fee / 20% carry",
        fundLife: "10 years + two 1-year extensions",
        useOfFunds: "Seed and Series A investments with 35% reserve ratio"
      },
      documents: [
        doc("Fund Deck", "NexBridge_Fund_I_Deck.pdf", "24 slides", "90%", "Extracted thesis, target fund size, pipeline, team", []),
        doc("Portfolio Construction Model", "Fund_I_Model.xlsx", "8 sheets", "85%", "Parsed check sizes, reserves, loss ratio, MOIC target", ["Gross-to-net bridge needs LP review"]),
        doc("LPA Summary", "NexBridge_LPA_Terms.docx", "20 clauses", "78%", "Extracted fee, carry, fund life, key person, extensions", ["Full LPA not uploaded"]),
        doc("Pipeline List", "NexBridge_Pipeline.csv", "37 companies", "82%", "Classified stage, sector, geography, check size", []),
        doc("Manager Track Record", "Partner_Track_Record.pdf", "14 deals", "74%", "Mapped realized and unrealized examples", ["Attribution support required"])
      ],
      financialReview: [
        ["Target fund size", "USD 50M", "Fund deck", "Emerging manager scale"],
        ["Avg initial check", "USD 750k", "Portfolio model", "Seed / Series A blend"],
        ["Reserve ratio", "35%", "Portfolio model", "Follow-on capacity"],
        ["Target gross MOIC", "3.0x", "Fund model", "Net target 2.2x"],
        ["Loss ratio assumption", "45%", "Fund model", "Power-law return dependence"]
      ],
      valuation: [
        ["Gross fund value target", "USD 150M", "3.0x gross MOIC"],
        ["Net LP value target", "USD 110M", "After fees/carry model"],
        ["Required winners", "2-3 companies", "Return fund scenario"],
        ["Downside case", "1.3x net MOIC", "No breakout outcome"]
      ],
      matchBreakdown: [
        ["LP mandate fit", 89, "SEA emerging manager allocation"],
        ["Sector fit", 94, "AI, healthtech, fintech"],
        ["Track record confidence", 72, "Attribution documentation pending"],
        ["Portfolio model quality", 84, "Reserve strategy visible"],
        ["Co-investment fit", 90, "Pipeline supports family-office co-invest"]
      ],
      risks: ["Emerging manager risk", "Track record attribution support pending", "LPA full draft missing"],
      mitigants: ["Clear thesis", "Pipeline depth", "GP commitment and anchor soft circle"]
    },
    orion: {
      id: "orion",
      name: "Orion Macro Alpha Fund",
      legalName: "Orion Macro Alpha SPC",
      type: "Hedge Fund",
      status: "Verified",
      sector: "Global Macro / Systematic",
      geography: "Global",
      website: "orionmacro.example",
      registration: "CIMA-199250",
      jurisdiction: "Cayman",
      incorporation: "2022-04-05",
      stage: "Allocator fundraising",
      ask: "Family office and fund-of-funds allocations",
      summary: "Global macro fund using discretionary macro views and systematic signal overlays with monthly liquidity.",
      directors: [
        ["Elena Petrova", "CIO", "Global macro portfolio"],
        ["Marcus Tan", "COO", "Operations, risk, service providers"],
        ["Helen Briggs", "Independent Director", "Fund governance"]
      ],
      shareholders: [
        ["Class A investors", "USD 48M AUM", "Monthly liquidity"],
        ["Founder class", "USD 6M AUM", "Fee discount"],
        ["Seed investor", "USD 14M AUM", "Revenue share side letter"]
      ],
      terms: {
        instrument: "Fund shares",
        liquidity: "Monthly dealing, 30-day notice",
        fees: "1.5% management / 15% performance",
        lockup: "Soft 12-month lock",
        hurdle: "SOFR + 2%",
        useOfFunds: "Increase trading capital and diversify LP base"
      },
      documents: [
        doc("Fund Factsheet", "Orion_Monthly_Factsheet.pdf", "4 pages", "91%", "Extracted AUM, returns, Sharpe, drawdown, liquidity", []),
        doc("Return Tearsheet", "Orion_Returns.xlsx", "36 months", "87%", "Parsed monthly returns, vol, Sortino, beta, correlation", ["Administrator verification pending"]),
        doc("Offering Memorandum", "Orion_OM.pdf", "96 pages", "74%", "Extracted fees, liquidity, risk factors, restrictions", ["Side-letter summary missing"]),
        doc("Risk Report", "Orion_Risk_Report.pdf", "18 pages", "81%", "Mapped VaR, exposure, drawdown, stress scenarios", []),
        doc("DDQ", "Orion_DDQ.docx", "52 questions", "76%", "Extracted service providers, controls, disaster recovery", ["Auditor letter not uploaded"])
      ],
      financialReview: [
        ["AUM", "USD 68M", "Factsheet", "Across Class A, founder, seed"],
        ["Annualized return", "12.4%", "Return tear sheet", "36-month sample"],
        ["Volatility", "8.7%", "Return tear sheet", "Monthly series annualized"],
        ["Sharpe", "1.42", "Return tear sheet", "Risk-free adjusted"],
        ["Max drawdown", "-8.7%", "Risk report", "Peak-to-trough"]
      ],
      valuation: [
        ["Allocator fit", "Institutional review ready", "Subject to DDQ completion"],
        ["Return quality", "High", "Sharpe above 1.2"],
        ["Liquidity profile", "Monthly", "Fits family office mandate"],
        ["Operational risk", "Medium", "Auditor letter pending"]
      ],
      matchBreakdown: [
        ["Return target fit", 90, "Family office alternatives sleeve"],
        ["Liquidity fit", 88, "Monthly dealing"],
        ["Risk control fit", 82, "Drawdown within mandate"],
        ["Operational diligence", 70, "Auditor letter missing"],
        ["FoF mandate fit", 86, "Global macro diversifier"]
      ],
      risks: ["Administrator verification pending", "Side-letter summary missing", "Auditor letter not uploaded"],
      mitigants: ["Monthly return series", "DDQ partially complete", "Independent director listed"]
    }
  }
};

const state = {
  route: "home",
  accountId: "family",
  profileId: "atlas-direct",
  intent: "deploy",
  selectedProfileId: "sabai",
  selectedDocument: 0,
  profileTab: "Overview",
  processRunning: false
};

const nav = [
  ["dashboard", "Dashboard", "layout-dashboard"],
  ["intelligence", "AI Deal Intelligence", "brain-circuit"],
  ["profiles", "Profiles", "building-2"],
  ["documents", "Documents", "file-stack"],
  ["processing", "AI Processing", "scan-search"],
  ["financial", "Financial Review", "table-2"],
  ["valuation", "Valuation", "calculator"],
  ["matches", "Matches", "network"],
  ["opportunities", "Opportunities", "search"],
  ["memo", "Investor Memo", "file-text"],
  ["dataroom", "Data Room", "folder-lock"],
  ["dealroom", "Deal Room", "messages-square"],
  ["admin", "Admin Review", "shield-alert"]
];

function doc(type, name, scope, confidence, extracted, flags) {
  return { type, name, scope, confidence, extracted, flags, status: flags.length ? "Needs review" : "Verified" };
}

function currentAccount() {
  return DATA.accounts.find(a => a.id === state.accountId) || DATA.accounts[0];
}

function currentAccountProfile() {
  const a = currentAccount();
  return a.profiles.find(p => p.id === state.profileId) || a.profiles[0];
}

function activeProfile() {
  return DATA.profiles[state.selectedProfileId] || DATA.profiles.sabai;
}

function visibleProfiles() {
  const p = currentAccountProfile();
  if (state.accountId === "founder") return [DATA.profiles.sabai];
  if (state.accountId === "vc") return [DATA.profiles.nexbridge, DATA.profiles.sabai, DATA.profiles.ladderpro];
  if (state.accountId === "pe") return [DATA.profiles.cups, DATA.profiles.ladderpro, DATA.profiles.nexbridge];
  if (state.accountId === "hedge") return [DATA.profiles.orion, DATA.profiles.ladderpro];
  if (state.accountId === "fof") return [DATA.profiles.nexbridge, DATA.profiles.orion, DATA.profiles.ladderpro];
  if (state.accountId === "admin") return Object.values(DATA.profiles);
  if (p.id === "atlas-fund") return [DATA.profiles.nexbridge, DATA.profiles.orion, DATA.profiles.ladderpro];
  return [DATA.profiles.sabai, DATA.profiles.ladderpro, DATA.profiles.cups, DATA.profiles.nexbridge, DATA.profiles.orion];
}

function icon(name, size = 17) {
  return `<i data-lucide="${name}" style="width:${size}px;height:${size}px"></i>`;
}

function badge(text, color = "") {
  return `<span class="badge ${color}">${text}</span>`;
}

function labelIntent(intent) {
  return ({ raise: "Raise Capital", deploy: "Deploy Capital", both: "Raise + Deploy", admin: "Admin" })[intent] || intent;
}

function setRoute(route) {
  state.route = route;
  render();
  requestAnimationFrame(() => window.scrollTo({ top: 0, left: 0 }));
}

function loginAs(id) {
  const account = DATA.accounts.find(a => a.id === id);
  state.accountId = id;
  state.profileId = account.profiles[0].id;
  state.intent = account.profiles[0].defaultIntent;
  state.selectedProfileId = id === "admin" ? "sabai" : (id === "vc" ? "nexbridge" : id === "hedge" ? "orion" : id === "pe" ? "cups" : "sabai");
  state.profileTab = "Overview";
  state.route = id === "admin" ? "admin" : "dashboard";
  render();
  requestAnimationFrame(() => window.scrollTo({ top: 0, left: 0 }));
}

function render() {
  const app = document.querySelector("#app");
  app.innerHTML = state.route === "home" ? renderLanding() : state.route === "login" ? renderLogin() : renderShell();
  if (window.lucide) window.lucide.createIcons();
}

function renderLanding() {
  return `
    <div class="page">
      <nav class="marketing-nav">
        <div class="container marketing-nav-inner">
          <div class="brand"><span class="brand-mark">${icon("landmark")}</span>Allocentra AI</div>
          <div class="marketing-links">
            <button class="nav-link" onclick="document.getElementById('workflow').scrollIntoView()">Workflow</button>
            <button class="nav-link" onclick="document.getElementById('profiles').scrollIntoView()">Profiles</button>
            <button class="nav-link" onclick="document.getElementById('demo').scrollIntoView()">Workspaces</button>
            <button class="btn primary" onclick="setRoute('login')">${icon("play")} Open platform</button>
          </div>
        </div>
      </nav>
      <section class="hero">
        <div class="container hero-grid">
          <div>
            <span class="eyebrow">${icon("shield-check", 14)} Institutional capital diligence workspace</span>
            <h1>Capital-ready profiles before diligence begins.</h1>
            <p class="lead">A bi-directional capital network that converts pitch decks, term sheets, financial models, fund documents, websites, and mandates into verified dossiers, valuation support, risk flags, and matches across startups, PE, private credit, hedge funds, family offices, funds of funds, strategic buyers, and LPs.</p>
            <div class="hero-actions">
              <button class="btn primary" onclick="setRoute('login')">${icon("briefcase-business")} Open stakeholder workspace</button>
              <button class="btn" onclick="document.getElementById('workflow').scrollIntoView()">${icon("workflow")} Review workflow</button>
            </div>
          </div>
          <div class="hero-panel">
            <div class="hero-panel-head"><strong>AI diligence workflow</strong>${badge("Sandbox", "amber")}</div>
            <div class="workflow-list">
              ${[
                ["file-stack", "Document intake", "Pitch deck, financial model, term sheet, cap table, incorporation docs"],
                ["scan-search", "Extraction and classification", "Fields, tables, clauses, directors, shareholders, and assumptions"],
                ["shield-check", "Verification and cross-checks", "Entity consistency, financial consistency, missing evidence, legal term flags"],
                ["calculator", "Financial review and valuation", "SAFE conversion, EBITDA multiples, fund MOIC, hedge fund risk metrics"],
                ["network", "Bi-directional matching", "Raise capital, deploy capital, find LPs, find targets, syndicate deals, or screen fund managers"]
              ].map(x => `<div class="workflow-item"><span class="icon-box">${icon(x[0])}</span><div><strong>${x[1]}</strong><span>${x[2]}</span></div>${badge("Done", "green")}</div>`).join("")}
            </div>
          </div>
        </div>
      </section>
      <section class="section" id="workflow">
        <div class="container">
          <div class="section-head">
            <div><h2 class="section-title">Institutional workflow coverage</h2><p class="section-copy">This version is built around institutional diligence surfaces: dossiers, document processing, financial model review, valuation support, data room status, and investor memo output.</p></div>
          </div>
          <div class="feature-grid">
            ${[
              ["file-search", "Document processing", "Each document shows parser type, extraction confidence, cross-check status, red flags, and profile fields updated."],
              ["building-2", "Full profile dossiers", "Legal entity, directors, shareholders, terms, financials, commercial traction, and AI confidence per section."],
              ["table-2", "Financial model vetting", "Revenue, EBITDA, CAC/LTV, fund MOIC, hedge metrics, credit coverage, assumptions, and warnings."],
              ["calculator", "Valuation support", "SAFE dilution, revenue multiples, EBITDA multiples, fund return model, private credit coverage, and scenario ranges."],
              ["network", "Bi-directional match matrix", "Matches capital seekers to investors and capital deployers to targets, funds, LPs, co-investors, credit, PE, strategic buyers, and allocators."],
              ["file-text", "IC-style memo", "Investment thesis, key terms, risks, mitigants, source references, and open diligence questions."]
            ].map(f => `<div class="feature"><span class="icon-box">${icon(f[0])}</span><h3>${f[1]}</h3><p>${f[2]}</p></div>`).join("")}
          </div>
        </div>
      </section>
      <section class="section" id="profiles">
        <div class="container">
          <div class="section-head"><div><h2 class="section-title">Generic, multi-intent profile model</h2><p class="section-copy">Any entity can raise capital, deploy capital, or do both: startups, operating companies, private credit vehicles, VC funds, PE funds, hedge funds, family offices, funds of funds, and strategic investors.</p></div></div>
          ${renderAccountCards()}
        </div>
      </section>
      <section class="section" id="demo">
        <div class="container">
          <div class="section-head"><div><h2 class="section-title">Open a workspace</h2><p class="section-copy">Choose any profile, switch between Raise, Deploy, or Raise + Deploy, and show how the matching matrix adapts to the entity and intent.</p></div><button class="btn primary" onclick="setRoute('login')">${icon("log-in")} Choose workspace</button></div>
        </div>
      </section>
    </div>
  `;
}

function renderLogin() {
  return `
    <div class="page">
      <nav class="marketing-nav"><div class="container marketing-nav-inner"><button class="btn" onclick="setRoute('home')">${icon("arrow-left")} Landing</button><div class="brand"><span class="brand-mark">${icon("landmark")}</span>Workspace selector</div>${badge("Sandbox environment", "amber")}</div></nav>
      <section class="section"><div class="container"><div class="section-head"><div><h2 class="section-title">Select a stakeholder demo path</h2><p class="section-copy">Every account uses mocked local data. No backend, no real file upload, no real AI call.</p></div></div>${renderAccountCards()}</div></section>
    </div>
  `;
}

function renderAccountCards() {
  return `<div class="accounts-grid">${DATA.accounts.map(a => `
    <div class="account-card">
      <span class="icon-box">${icon(a.icon)}</span>
      <h3>${a.name}</h3>
      <p>${a.description}</p>
      <div class="tag-row">${a.profiles.map(p => badge(p.type, "blue")).join("")}${[...new Set(a.profiles.flatMap(p => p.intents))].map(i => badge(labelIntent(i), i === "deploy" ? "green" : i === "raise" ? "amber" : "blue")).join("")}</div>
      <button class="btn primary full" onclick="loginAs('${a.id}')">${icon("log-in")} Enter workspace</button>
    </div>`).join("")}</div>`;
}

function renderShell() {
  const account = currentAccount();
  return `
    <div class="app-shell">
      <aside class="sidebar">
        <div class="side-brand"><span class="brand-mark">${icon("landmark")}</span><div>Allocentra AI<small>${account.org}</small></div></div>
        <span class="demo-label">${icon("flask-conical", 14)} Sandbox mode</span>
        <nav class="side-nav">
          ${nav.filter(([route]) => account.id === "admin" || route !== "admin").map(([route, label, ic]) => `<button class="side-link ${state.route === route ? "active" : ""}" onclick="setRoute('${route}')">${icon(ic)} ${label}</button>`).join("")}
        </nav>
        <div class="sidebar-bottom">
          <button class="btn full" onclick="setRoute('login')">${icon("users")} Switch account</button>
          <button class="btn full" onclick="setRoute('home')">${icon("home")} Landing page</button>
        </div>
      </aside>
      <main class="main">
        ${renderTopbar()}
        <div class="content">${renderRoute()}</div>
      </main>
    </div>
  `;
}

function renderTopbar() {
  const a = currentAccount();
  const ap = currentAccountProfile();
  return `<div class="topbar">
    <div><strong>${a.name}</strong><div class="context-subtitle">${ap.name} · ${ap.type} · ${labelIntent(state.intent)}</div></div>
    <div class="switchers">
      ${badge("Verified workspace", "green")}
      ${badge("Sandbox data", "amber")}
      <select class="select" onchange="state.profileId=this.value; const p=currentAccountProfile(); state.intent=p.defaultIntent; render()">${a.profiles.map(p => `<option value="${p.id}" ${p.id === state.profileId ? "selected" : ""}>${p.name}</option>`).join("")}</select>
      <select class="select" onchange="state.intent=this.value; render()">${ap.intents.map(i => `<option value="${i}" ${i === state.intent ? "selected" : ""}>${labelIntent(i)}</option>`).join("")}</select>
      <select class="select" onchange="state.selectedProfileId=this.value; state.selectedDocument=0; state.profileTab='Overview'; render()">${visibleProfiles().map(p => `<option value="${p.id}" ${p.id === state.selectedProfileId ? "selected" : ""}>Review: ${p.name}</option>`).join("")}</select>
    </div>
  </div>`;
}

function renderRoute() {
  return ({
    dashboard: renderDashboard,
    intelligence: renderIntelligence,
    profiles: renderProfiles,
    documents: renderDocuments,
    processing: renderProcessing,
    financial: renderFinancial,
    valuation: renderValuation,
    matches: renderMatches,
    opportunities: renderOpportunities,
    memo: renderMemo,
    dataroom: renderDataRoom,
    dealroom: renderDealRoom,
    admin: renderAdmin
  }[state.route] || renderDashboard)();
}

function pageTitle(title, copy, action = "") {
  return `<div class="page-title"><div><h2>${title}</h2><p>${copy}</p></div>${action}</div>`;
}

function kpi(label, value, note) {
  return `<div class="kpi"><span>${label}</span><strong>${value}</strong><small>${note}</small></div>`;
}

function renderDashboard() {
  const p = activeProfile();
  return `
    ${pageTitle("Institutional diligence dashboard", `Active review profile: ${p.name}. The workspace shows what has been extracted, vetted, and prepared before investor review.`, `<div class="row-actions"><button class="btn primary" onclick="setRoute('intelligence')">${icon("brain-circuit")} AI intelligence</button><button class="btn" onclick="setRoute('documents')">${icon("file-stack")} Process documents</button></div>`)}
    <div class="kpi-grid">
      ${kpi("Verification status", p.status, "Entity, website, documents")}
      ${kpi("Data room completeness", avgConfidence(p.documents), "Weighted document readiness")}
      ${kpi("Open diligence flags", p.documents.reduce((n, d) => n + d.flags.length, 0) + p.risks.length, "Documents and profile risks")}
      ${kpi("Best match score", `${Math.max(...p.matchBreakdown.map(m => m[1]))}%`, "Mandate-fit component")}
    </div>
    ${renderTechnicalKpis(p)}
    <div class="grid-2">
      <div class="panel">
        <div class="panel-head"><h3>Diligence work queue</h3>${badge("Investor-ready workflow", "blue")}</div>
        <div class="work-queue">
          ${[
            ["Document classification", `${p.documents.length} documents classified`, "All core documents mapped to profile sections", "green"],
            ["Term extraction", p.terms.instrument, "Deal terms extracted and available for legal review", "blue"],
            ["Financial model review", p.financialReview[0][1], "Model metrics normalized with source references", "amber"],
            ["Open diligence", p.risks[0], "Requires investor or advisor follow-up", "red"]
          ].map(q => `<div class="queue-item"><div><strong>${q[0]}</strong><p>${q[2]}</p></div>${badge(q[1], q[3])}</div>`).join("")}
        </div>
      </div>
      <div class="panel">
        <div class="panel-head"><h3>Recommended next actions</h3>${badge("AI suggested", "amber")}</div>
        <table class="table">
          <thead><tr><th>Action</th><th>Owner</th><th>Priority</th></tr></thead>
          <tbody>
            <tr><td>Confirm extracted legal entity and director details</td><td>Founder / advisor</td><td>${badge("High", "red")}</td></tr>
            <tr><td>Review term-sheet clauses and counsel flags</td><td>Legal</td><td>${badge("High", "red")}</td></tr>
            <tr><td>Attach evidence for top financial assumption</td><td>Finance</td><td>${badge("Medium", "amber")}</td></tr>
            <tr><td>Send verified memo to matched investors</td><td>IR</td><td>${badge("Ready", "green")}</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function avgConfidence(docs) {
  const n = Math.round(docs.reduce((s, d) => s + Number(d.confidence.replace("%", "")), 0) / docs.length);
  return `${n}%`;
}

function profileTechnicalModel(p) {
  const type = p.type.toLowerCase();
  if (type.includes("hedge")) {
    return {
      engine: "Hedge fund allocation analytics",
      methods: ["Rolling return attribution", "Volatility and drawdown normalization", "Liquidity and redemption gate review", "Administrator and auditor verification"],
      benchmarks: [["Sharpe ratio", "1.35x", "Peer range 0.9x - 1.4x"], ["Max drawdown", "-8.5%", "Within allocator tolerance"], ["Beta to equities", "0.22", "Low correlation diversifier"], ["Liquidity", "Monthly", "Matches family office liquidity policy"]],
      cases: [["Stress", "NAV -9.5%", "Equity beta shock + widening liquidity discount"], ["Base", "9.1% net return", "Uses monthly return stream and current fee terms"], ["Upside", "12.4% net return", "Requires attribution evidence and administrator confirmation"]],
      formula: "Risk-adjusted score = 35% return quality + 25% drawdown + 20% liquidity + 20% operational verification"
    };
  }
  if (type.includes("private equity")) {
    return {
      engine: "Private equity enterprise-value workbench",
      methods: ["EBITDA multiple bridge", "Revenue multiple cross-check", "Debt capacity and leverage screen", "Purchase price sensitivity"],
      benchmarks: [["EV / EBITDA", "5.8x - 7.4x", "Haircut for customer concentration"], ["Net debt / EBITDA", "1.2x", "Below conservative ceiling"], ["FCF conversion", "68%", "Supports acquisition financing"], ["Exit multiple", "6.5x", "Base-case underwriting assumption"]],
      cases: [["Downside", "1.7x MOIC", "Lower export conversion and 5.8x exit"], ["Base", "2.4x MOIC", "Management forecast with haircut"], ["Upside", "3.1x MOIC", "Export wins and margin expansion"]],
      formula: "Equity value = normalized EBITDA x selected multiple - net debt - risk adjustments"
    };
  }
  if (type.includes("vc fund")) {
    return {
      engine: "Fund underwriting and LP allocation model",
      methods: ["Gross-to-net fund return bridge", "Reserve ratio model", "DPI / TVPI pacing", "Portfolio construction stress test"],
      benchmarks: [["Target gross MOIC", "3.0x", "Seed fund benchmark"], ["Net TVPI", "2.4x", "After 2/20 economics"], ["Loss ratio", "45%", "Modeled against seed-stage power law"], ["Follow-on reserve", "52%", "Supports pro-rata discipline"]],
      cases: [["Downside", "1.35x net TVPI", "Weak follow-on conversion"], ["Base", "2.4x net TVPI", "2 winners above 20x return"], ["Upside", "3.2x net TVPI", "One fund-returning company plus reserves"]],
      formula: "Net LP value = gross portfolio value - fees - carry - fund expenses"
    };
  }
  if (type.includes("private credit")) {
    return {
      engine: "Credit risk and receivables underwriting",
      methods: ["Borrowing base eligibility", "Coverage ratio review", "Default and recovery stress", "Cash-flow waterfall simulation"],
      benchmarks: [["Expected yield", "14% - 17%", "Premium to private credit peer set"], ["Default stress", "8%", "Uses donor attrition history"], ["Recovery rate", "72%", "Based on controlled disbursement"], ["Coverage ratio", "1.45x", "Above minimum covenant case"]],
      cases: [["Stress", "1.05x coverage", "Default spike and delayed repayment"], ["Base", "1.45x coverage", "Historical donor repayment curve"], ["Upside", "1.82x coverage", "Lower attrition and faster collections"]],
      formula: "Expected loss = probability of default x loss given default x exposure at default"
    };
  }
  return {
    engine: "Startup valuation and SAFE dilution engine",
    methods: ["Venture method", "Revenue multiple cross-check", "SAFE conversion and dilution", "Downside runway and retention sensitivity"],
    benchmarks: [["ARR multiple", "8.0x - 12.0x", "Early AI-health SaaS peer haircut"], ["Seed ownership", "7.7% - 11.1%", "Based on SAFE cap and raise size"], ["Revenue quality", "Message-first usage", "Needs retention evidence"], ["Runway", "18 months", "Assumes lean launch plan"]],
    cases: [["Downside", "USD 11M - 15M", "Lower conversion and added regulatory review cost"], ["Base", "USD 18M - 23M", "Revenue multiple with benchmark haircut"], ["Upside", "USD 24M - 31M", "Requires retention and pipeline evidence"]],
    formula: "Pre-money range = benchmark revenue multiple x normalized forward revenue x evidence haircut"
  };
}

function confidenceNumber(p) {
  return Math.round(p.documents.reduce((s, d) => s + Number(d.confidence.replace("%", "")), 0) / p.documents.length);
}

function timeSavedEstimate(p) {
  const docs = p.documents.length;
  const flags = p.documents.reduce((n, d) => n + d.flags.length, 0) + p.risks.length;
  const manual = 18 + docs * 3 + flags * 1.5;
  const automated = 3 + docs * 0.45 + flags * 0.35;
  return { manual: Math.round(manual), automated: Math.round(automated), saved: Math.round((1 - automated / manual) * 100) };
}

function renderTechnicalKpis(p) {
  const t = timeSavedEstimate(p);
  const confidence = confidenceNumber(p);
  const riskCount = p.documents.reduce((n, d) => n + d.flags.length, 0) + p.risks.length;
  return `<div class="technical-strip">
    <div><span>Diligence time saved</span><strong>${t.saved}%</strong><small>${t.manual}h manual to ${t.automated}h reviewed</small></div>
    <div><span>Source confidence</span><strong>${confidence}%</strong><small>Weighted by document parser confidence</small></div>
    <div><span>Risk-adjusted readiness</span><strong>${Math.max(58, confidence - riskCount * 3)}%</strong><small>Confidence minus unresolved flags</small></div>
    <div><span>Technical engine</span><strong>${profileTechnicalModel(p).engine}</strong><small>Selected from profile type and instrument</small></div>
  </div>`;
}

function renderTechnicalWorkbench(p) {
  const model = profileTechnicalModel(p);
  return `<div class="panel technical-panel">
    <div class="panel-head"><h3>Technical valuation engine</h3>${badge("Explainable model", "blue")}</div>
    <div class="field-grid">
      ${field("Selected engine", model.engine)}
      ${field("Formula", model.formula)}
      ${field("Primary source", p.documents.find(d => /Financial|Model|Return|LPA|Cap|SAFE|Term/i.test(d.type))?.name || p.documents[0].name)}
      ${field("Human review gate", p.risks.length ? "Required before investor release" : "Ready for IC memo")}
    </div>
    <h3 class="subsection-title">Method stack</h3>
    <div class="tech-method-grid">${model.methods.map((m, i) => `<div class="tech-method"><span>${String(i + 1).padStart(2, "0")}</span><strong>${m}</strong><p>${technicalMethodDetail(m)}</p></div>`).join("")}</div>
  </div>`;
}

function technicalMethodDetail(method) {
  if (/multiple|EBITDA|Revenue|EV/i.test(method)) return "Compares extracted metrics against benchmark range and applies evidence haircut.";
  if (/SAFE|dilution|conversion/i.test(method)) return "Models post-money ownership, cap, discount, and conversion mechanics.";
  if (/risk|drawdown|stress|default|liquidity/i.test(method)) return "Runs downside cases and highlights suitability or covenant pressure.";
  if (/fund|portfolio|reserve|TVPI|MOIC/i.test(method)) return "Simulates fund economics, loss ratio, reserves, fees, and carry.";
  return "Uses extracted data, parser confidence, and cross-document evidence checks.";
}

function renderBenchmarkTable(p) {
  const model = profileTechnicalModel(p);
  return `<div class="panel">
    <div class="panel-head"><h3>Benchmark and comparable checks</h3>${badge("Market-aware", "green")}</div>
    <table class="table"><thead><tr><th>Metric</th><th>Extracted / Modeled</th><th>Benchmark Interpretation</th></tr></thead><tbody>
      ${model.benchmarks.map(r => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}
    </tbody></table>
  </div>`;
}

function renderScenarioTable(p) {
  const model = profileTechnicalModel(p);
  return `<div class="panel">
    <div class="panel-head"><h3>Probability-weighted scenarios</h3>${badge("Downside aware", "amber")}</div>
    <table class="table"><thead><tr><th>Case</th><th>Output</th><th>Drivers</th><th>Weight</th></tr></thead><tbody>
      ${model.cases.map((r, i) => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td><td>${[25, 55, 20][i]}%</td></tr>`).join("")}
    </tbody></table>
  </div>`;
}

function renderAssumptionProvenance(p) {
  return `<div class="panel">
    <div class="panel-head"><h3>Assumption provenance map</h3>${badge("Auditable", "blue")}</div>
    <table class="table"><thead><tr><th>Assumption</th><th>Source</th><th>Confidence</th><th>Investor Action</th></tr></thead><tbody>
      ${p.financialReview.slice(0, 5).map((r, i) => `<tr><td><strong>${r[0]}</strong></td><td>${r[2]}</td><td>${Math.max(72, confidenceNumber(p) - i * 4)}%</td><td>${i < 2 ? "Accept with source reference" : "Request supporting evidence"}</td></tr>`).join("")}
    </tbody></table>
  </div>`;
}

function matchCounterparties(p) {
  const type = p.type.toLowerCase();
  if (type.includes("hedge")) {
    return [
      ["Atlas Family Office", 91, "Alternatives sleeve needs lower-correlation diversifier", "Send DDQ, monthly return series, administrator letter"],
      ["HarborGate Fund of Funds", 86, "Global macro allocation screen with operational diligence gate", "Upload auditor letter before full outreach"],
      ["Sovereign Liquidity Program", 78, "Return profile fits, but redemption terms need side-letter clarity", "Clarify gates, lock-up, and side-pocket language"],
      ["Endowment Alternatives Desk", 73, "Useful diversifier, but track-record attribution still thin", "Provide attribution pack and independent verification"]
    ];
  }
  if (type.includes("vc fund")) {
    return [
      ["HarborGate Fund of Funds", 93, "Emerging manager program fits fund size and thesis", "Send LPA summary, track-record attribution, pipeline evidence"],
      ["Atlas Family Office", 88, "Direct LP check size and AI-first mandate fit", "Lead with GP commitment and anchor soft circle"],
      ["Regional Innovation FoF", 84, "Geography and seed strategy aligned", "Add reserve model and ownership target sensitivity"],
      ["Strategic Corporate LP", 76, "Sector adjacency strong, but fund economics need IC review", "Send portfolio construction model first"]
    ];
  }
  if (type.includes("private equity")) {
    return [
      ["Meridian PE", 92, "EBITDA profile and export expansion thesis fit buyout mandate", "Send normalized EBITDA bridge and customer concentration memo"],
      ["Atlas Family Office", 84, "Co-invest ticket size fits lower-leverage acquisition", "Lead with downside case and debt capacity"],
      ["Strategic acquirer", 81, "Operational synergy likely, but valuation gap possible", "Prepare synergy bridge and integration assumptions"],
      ["HarborGate Fund of Funds", 72, "Indirect exposure fit, but direct control deal may be outside mandate", "Position as co-invest alongside sponsor"]
    ];
  }
  if (type.includes("private credit")) {
    return [
      ["Impact Credit Fund", 94, "Receivables strategy matches yield and impact mandate", "Send borrowing base, default stress, and NGO rating files"],
      ["Atlas Family Office", 87, "Private credit allocation can absorb USD 500K-1M ticket", "Lead with coverage ratio and downside protection"],
      ["Insurance Asset Manager", 80, "Yield fits, but unrated instrument needs risk committee work", "Provide covenant package and recovery analysis"],
      ["HarborGate Fund of Funds", 74, "May fit private-credit sleeve after security review", "Complete counsel review before outreach"]
    ];
  }
  return [
    ["Atlas Family Office", 94, "Best mandate fit based on AI health, check size, and early-stage risk appetite", "Send investor memo, SAFE summary, and product evidence"],
    ["NexBridge Ventures", 89, "Seed AI infrastructure thesis overlaps with health companion workflow", "Lead with retention evidence and model assumptions"],
    ["HarborGate Fund of Funds", 82, "Indirect exposure possible through early-stage allocation partners", "Complete counsel review before institutional LP outreach"],
    ["Strategic healthcare investor", 78, "Strong sector relevance, but regulatory claim review is required", "Prepare clinical governance and safety review note"]
  ];
}

function matchReadinessPenalties(p) {
  const penalties = p.risks.slice(0, 3).map((r, i) => [r, [9, 7, 5][i] || 4, p.mitigants[i] || "Upload supporting evidence"]);
  const docFlags = p.documents.flatMap(d => d.flags.map(f => [`${d.type}: ${f}`, 4, "Resolve document-level flag"]));
  return [...penalties, ...docFlags].slice(0, 5);
}

function mandateExtractionRows(p) {
  const type = p.type.toLowerCase();
  const base = [
    ["Profile type", p.type, "Determines investor universe and underwriting framework"],
    ["Capital intent", p.ask, "Maps ask size to ticket-size constraints"],
    ["Sector / strategy", p.sector, "Matches mandate taxonomy and sector exclusions"],
    ["Geography", p.geography, "Filters jurisdiction and regional exposure rules"]
  ];
  if (type.includes("hedge")) return [...base, ["Liquidity", p.terms.lockup || "Monthly liquidity", "Screens redemption and gate compatibility"], ["Return objective", p.financialReview[0][1], "Compared with allocator hurdle and drawdown budget"]];
  if (type.includes("vc fund")) return [...base, ["Fund economics", `${p.terms.managementFee || "2%"} / ${p.terms.carry || "20%"}`, "Normalizes GP economics for LP review"], ["Portfolio construction", p.financialReview[1][1], "Checks reserve ratio and ownership targets"]];
  if (type.includes("private equity")) return [...base, ["Valuation basis", p.terms.valuationBasis || "EBITDA multiple", "Routes to PE enterprise-value model"], ["Leverage capacity", p.financialReview.find(r => /Debt|leverage/i.test(r[0]))?.[1] || "Model-derived", "Checks debt capacity and downside protection"]];
  if (type.includes("private credit")) return [...base, ["Security package", p.terms.security || "Receivables-backed structure", "Screens recovery and covenant strength"], ["Coverage", p.financialReview.find(r => /coverage|DSCR|default/i.test(r[0]))?.[1] || "Model-derived", "Checks covenant headroom"]];
  return [...base, ["Stage", p.stage, "Filters seed, growth, PE, credit, and fund mandates"], ["Instrument", p.terms.instrument, "Checks SAFE, equity, debt, LP, or fund terms"]];
}

function portfolioFitRows(p) {
  return [
    ["Diversification", `${Math.max(66, confidenceNumber(p) - 8)}%`, "Adds exposure without over-concentrating current strategy bucket"],
    ["Valuation discipline", `${Math.max(62, confidenceNumber(p) - p.risks.length * 4)}%`, "Compares valuation method against mandate tolerance"],
    ["Liquidity compatibility", `${p.type.includes("Hedge") ? 88 : p.type.includes("Credit") ? 81 : 72}%`, "Assesses exit horizon, lock-up, redemption, or follow-on timing"],
    ["IC readiness", `${Math.max(58, confidenceNumber(p) - matchReadinessPenalties(p).length * 5)}%`, "Measures whether the opportunity can move to committee without heavy rework"]
  ];
}

function improvementLevers(p) {
  const levers = [
    ["Resolve top red flag", `+${Math.min(14, 6 + p.risks.length * 2)} pts`, p.risks[0] || "No major red flag"],
    ["Upload missing proof document", "+8 pts", p.documents.find(d => d.flags.length)?.flags[0] || "Add third-party validation"],
    ["Add downside scenario", "+6 pts", "Improves allocator and IC confidence"],
    ["Clarify terms", "+5 pts", p.terms.instrument ? `${p.terms.instrument} terms become easier to compare` : "Improves legal compatibility"]
  ];
  return levers;
}

function outreachStrategyRows(p) {
  const counterparties = matchCounterparties(p);
  return counterparties.slice(0, 3).map((c, i) => [
    c[0],
    i === 0 ? "Contact first" : i === 1 ? "Contact after evidence update" : "Nurture / wait",
    c[3],
    i === 0 ? "Investor memo + data room summary" : i === 1 ? "Targeted diligence pack" : "One-page teaser only"
  ]);
}

function capitalMode() {
  return state.intent === "deploy" ? "deploy" : state.intent === "both" ? "both" : "raise";
}

function capitalModeCopy(mode) {
  if (mode === "deploy") {
    return {
      title: "Deploy capital mode",
      copy: "The platform treats this entity as a capital allocator and finds investable companies, funds, credit opportunities, co-investments, secondaries, or strategic acquisition targets.",
      primary: "Find opportunities"
    };
  }
  if (mode === "both") {
    return {
      title: "Raise + deploy mode",
      copy: "The platform runs both sides of the matrix: who can fund this entity and where this entity can invest, allocate, acquire, lend, or syndicate.",
      primary: "Run dual matrix"
    };
  }
  return {
    title: "Raise capital mode",
    copy: "The platform treats this entity as a capital seeker and finds the best LPs, investors, lenders, PE sponsors, strategic buyers, family offices, or allocators.",
    primary: "Find capital"
  };
}

function capitalUniverseRows(p, mode = capitalMode()) {
  const type = p.type.toLowerCase();
  const raiseRows = [
    ["Family offices", "Flexible checks, faster diligence, direct or fund allocations", type.includes("startup") ? "High" : "Medium"],
    ["Funds of funds / LPs", "Best for VC, PE, hedge, private credit, and emerging manager fundraising", type.includes("fund") || type.includes("credit") ? "High" : "Conditional"],
    ["Private equity firms", "Best for profitable operating companies, buyouts, growth equity, and roll-ups", type.includes("company") ? "High" : "Selective"],
    ["Private credit funds", "Best for asset-backed, receivables, cash-flowing, or covenant-backed raises", type.includes("credit") ? "High" : "Medium"],
    ["Strategic investors / acquirers", "Best when commercial synergy, distribution, technology, or acquisition logic exists", "Medium"]
  ];
  const deployRows = [
    ["Tech startups", "VC-style venture opportunities with product, market, and founder scoring", type.includes("vc") || type.includes("family") ? "High" : "Selective"],
    ["Private companies", "PE-style EBITDA, revenue, margin, customer, and exit-path analysis", type.includes("private equity") || type.includes("family") ? "High" : "Medium"],
    ["Private credit assets", "Yield, coverage, security, default, recovery, and covenant analysis", type.includes("credit") || type.includes("family") ? "High" : "Medium"],
    ["Funds / managers", "LP allocation analysis across VC, PE, hedge, credit, real assets, and emerging managers", type.includes("fund") || type.includes("allocator") || type.includes("family") ? "High" : "Medium"],
    ["Co-investments / syndicates", "Matches investors with other investors based on mandate overlap and ticket gaps", "High"]
  ];
  return mode === "raise" ? raiseRows : mode === "deploy" ? deployRows : [...raiseRows.slice(0, 3), ...deployRows.slice(0, 3)];
}

function broadMatchRows(p, mode = capitalMode()) {
  const rows = mode === "deploy" ? [
    ["Operating company target", "Meridian PE / Family Office", "EBITDA multiple, customer concentration, exit path", 91],
    ["Private credit deal", "Impact credit / Family Office", "Yield, coverage, security, default stress", 88],
    ["VC opportunity", "VC / strategic investor", "Stage, sector thesis, traction, valuation cap", 86],
    ["Fund manager allocation", "FoF / LP / Family Office", "Track record, fees, liquidity, operations", 84],
    ["Co-investor syndicate", "PE / VC / Family Office", "Mandate overlap, ticket gap, governance", 81]
  ] : mode === "raise" ? [
    ["LP / fund investor", "FoF / Family Office / Endowment", "Fund thesis, track record, fees, portfolio model", 92],
    ["Direct investor", "VC / PE / Strategic / Angel", "Sector, stage, valuation, data-room readiness", 89],
    ["Private credit lender", "Credit fund / specialty lender", "Coverage, collateral, covenants, downside stress", 86],
    ["Strategic buyer / partner", "Corporate venture / acquirer", "Synergy, distribution, product fit, control terms", 80],
    ["Syndicate lead", "Family office / lead investor", "Check size, terms, risk appetite, speed", 78]
  ] : [
    ["Capital sources for this entity", "LPs, family offices, FoFs, lenders, PE, strategic investors", "Raise-side mandate fit and readiness", 91],
    ["Investable opportunities for this entity", "Startups, companies, credit assets, fund managers", "Deploy-side mandate fit and portfolio construction", 88],
    ["Co-investor / syndicate partners", "VC, PE, family office, strategic investors", "Ticket complement and thesis overlap", 85],
    ["Strategic counterparties", "Buyers, commercial partners, platform companies", "Synergy, distribution, sector overlap", 82],
    ["Follow-on capital pathways", "Bridge, Series A, LP close, credit tranche, buyout process", "Next round readiness and terms", 79]
  ];
  return rows.map((r, i) => ({ category: r[0], counterparties: r[1], technicalBasis: r[2], score: r[3] - Math.max(0, p.risks.length - 2) * 2 - i }));
}

function matrixCellBadge(score) {
  return score >= 88 ? "green" : score >= 80 ? "blue" : "amber";
}

function readinessRows(p) {
  const confidence = confidenceNumber(p);
  return [
    ["Document readiness", avgConfidence(p.documents), "Core data room has been parsed and classified", "green"],
    ["Valuation readiness", `${Math.max(60, confidence - p.risks.length * 3)}%`, `${profileTechnicalModel(p).engine} has benchmark and downside support`, "blue"],
    ["Legal readiness", `${Math.max(52, confidence - matchReadinessPenalties(p).length * 5)}%`, "Terms and entity data reviewed against source documents", matchReadinessPenalties(p).length > 3 ? "amber" : "blue"],
    ["Financial readiness", `${Math.max(58, confidence - p.documents.filter(d => /Financial|Model|Return/i.test(d.type) && d.flags.length).length * 9)}%`, "Model assumptions and source tie-outs visible", "blue"],
    ["IC memo readiness", `${Math.max(55, confidence - p.risks.length * 4)}%`, "Memo can be generated with open questions included", p.risks.length > 2 ? "amber" : "green"]
  ];
}

function riskRadarRows(p) {
  const base = [
    ["Legal / terms", p.risks.some(r => /counsel|legal|term|lpa|side-letter|jurisdiction/i.test(r)) ? "Needs evidence" : "Accepted", "Checks instrument, rights, jurisdiction, and investor restrictions"],
    ["Valuation", p.risks.some(r => /valuation|forecast|conversion|price/i.test(r)) ? "Needs sensitivity" : "Accepted", "Checks pricing method, haircut, comps, and downside case"],
    ["Financial model", p.documents.some(d => /Financial|Model|Return/i.test(d.type) && d.flags.length) ? "Needs review" : "Accepted", "Checks formulas, hardcodes, source tie-outs, and scenarios"],
    ["Market / strategy", p.risks.some(r => /customer|retention|track|market|pipeline/i.test(r)) ? "Needs evidence" : "Accepted", "Checks market proof, concentration, traction, or manager attribution"],
    ["Operational diligence", p.risks.some(r => /administrator|auditor|director|governance/i.test(r)) ? "Blocks IC" : "Accepted", "Checks service providers, governance, directors, and verification"]
  ];
  return base.map((r, i) => ({ risk: r[0], status: r[1], detail: r[2], score: Math.max(54, confidenceNumber(p) - i * 5 - (r[1] === "Accepted" ? 0 : 12)) }));
}

function sourceEvidenceRows(p) {
  const docs = p.documents.slice(0, 5);
  return docs.map((d, i) => [
    d.type,
    d.extracted,
    d.confidence,
    d.flags.length ? "Human review required" : "Accepted for memo",
    `Source ref ${i + 1}.${(i + 2) * 3}`
  ]);
}

function analystSummary(p) {
  const mode = capitalModeCopy(capitalMode());
  const best = matchCounterparties(p)[0];
  return [
    ["What I found", `${p.name} is being evaluated in ${mode.title.toLowerCase()} with ${avgConfidence(p.documents)} source confidence and ${p.documents.length} parsed evidence sources.`],
    ["What I trust", `${p.financialReview[0][0]} (${p.financialReview[0][1]}) and ${p.terms.instrument || p.terms.fees || "core terms"} are source-backed and tied into the valuation engine.`],
    ["What worries me", p.risks[0] || "No critical blocker detected, but final human approval is still required."],
    ["Best next match", `${best[0]} at ${best[1]}% because ${best[2].toLowerCase()}.`],
    ["Recommended action", improvementLevers(p)[0][2]]
  ];
}

function renderIntelligence() {
  const p = activeProfile();
  const readiness = readinessRows(p);
  return `
    ${pageTitle("AI deal intelligence", "A board-level AI analyst view showing what the system trusts, what blocks IC, which sources support the analysis, and how to improve the match before outreach.", `<button class="btn primary" onclick="setRoute('matches')">${icon("network")} Open match matrix</button>`)}
    ${renderTechnicalKpis(p)}
    <div class="grid-2">
      <div class="panel ai-analyst-panel">
        <div class="panel-head"><h3>AI analyst summary</h3>${badge("Decision support", "blue")}</div>
        <div class="analyst-list">${analystSummary(p).map(r => `<div class="analyst-note"><span>${r[0]}</span><strong>${r[1]}</strong></div>`).join("")}</div>
      </div>
      <div class="panel">
        <div class="panel-head"><h3>IC readiness score</h3>${badge(`${readiness[4][1]} memo-ready`, readiness[4][3])}</div>
        <div class="metric-table">${readiness.map(r => `<div class="metric-row"><strong>${r[0]}</strong><span>${r[1]}</span><div class="bar"><div style="--value:${r[1]}"></div></div><span>${r[2]}</span></div>`).join("")}</div>
      </div>
    </div>
    <div class="grid-2" style="margin-top:14px">
      <div class="panel">
        <div class="panel-head"><h3>AI risk radar</h3>${badge("Red-flag aware", "amber")}</div>
        <div class="risk-radar">${riskRadarRows(p).map(r => `<div class="risk-radar-row"><div><strong>${r.risk}</strong><span>${r.detail}</span></div>${badge(r.status, r.status === "Accepted" ? "green" : r.status === "Blocks IC" ? "red" : "amber")}<div class="bar"><div style="--value:${r.score}%"></div></div></div>`).join("")}</div>
      </div>
      <div class="panel">
        <div class="panel-head"><h3>What improves this deal</h3>${badge("Actionable", "green")}</div>
        <table class="table"><thead><tr><th>Lever</th><th>Lift</th><th>Reason</th></tr></thead><tbody>
          ${improvementLevers(p).map(r => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}
        </tbody></table>
      </div>
    </div>
    <div class="panel" style="margin-top:14px">
      <div class="panel-head"><h3>Source-backed AI evidence</h3>${badge("Auditable", "blue")}</div>
      <table class="table"><thead><tr><th>Source</th><th>Extracted Evidence</th><th>Confidence</th><th>Decision Use</th><th>Reference</th></tr></thead><tbody>
        ${sourceEvidenceRows(p).map(r => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td></tr>`).join("")}
      </tbody></table>
    </div>
    <div class="grid-2" style="margin-top:14px">
      ${renderAssumptionProvenance(p)}
      <div class="panel">
        <div class="panel-head"><h3>Analyst work saved</h3>${badge("ROI view", "green")}</div>
        <table class="table"><thead><tr><th>Workstream</th><th>Manual</th><th>AI-Assisted</th><th>Output</th></tr></thead><tbody>
          <tr><td>Document classification</td><td>${p.documents.length * 2}h</td><td>12 min</td><td>${p.documents.length} parser routes selected</td></tr>
          <tr><td>Financial extraction</td><td>8h</td><td>35 min</td><td>${p.financialReview.length} metrics normalized</td></tr>
          <tr><td>Risk review</td><td>6h</td><td>20 min</td><td>${p.risks.length} profile risks mapped</td></tr>
          <tr><td>Match research</td><td>12h</td><td>40 min</td><td>${matchCounterparties(p).length} ranked counterparties</td></tr>
        </tbody></table>
      </div>
    </div>
  `;
}

function renderProfiles() {
  const p = activeProfile();
  const tabs = ["Overview", "Legal", "People", "Ownership", "Terms", "Risks"];
  const activeTab = tabs.includes(state.profileTab) ? state.profileTab : "Overview";
  return `
    ${pageTitle("Profile dossier", "A complete investor-ready profile assembled from documents, website extraction, financial model review, and human confirmation.", `<button class="btn" onclick="setRoute('memo')">${icon("file-text")} Generate memo</button>`)}
    <div class="tabs" role="tablist" aria-label="Profile dossier sections">${tabs.map(x => `<button class="tab ${x === activeTab ? "active" : ""}" role="tab" aria-selected="${x === activeTab}" onclick="state.profileTab='${x}'; render()">${x}</button>`).join("")}</div>
    ${renderProfileTab(p, activeTab)}
  `;
}

function renderProfileTab(p, tab) {
  if (tab === "Legal") {
    return `<div class="dossier-grid">
      <div class="dossier-card"><h4>Legal Entity</h4><div class="field-grid">
        ${field("Legal entity", p.legalName)}${field("Registration", p.registration)}${field("Jurisdiction", p.jurisdiction)}${field("Incorporated", p.incorporation)}${field("Website", p.website)}${field("Verification status", p.status)}
      </div></div>
      <div class="dossier-card"><h4>Source Documents</h4>${documentSourceTable(p, ["Company Profile", "Website URL", "SAFE Agreement", "Term Sheet"])}</div>
      <div class="dossier-card"><h4>Legal Review Notes</h4><div class="work-queue">${p.documents.filter(d => /Agreement|Term|Profile|Website|Incorporation/i.test(d.type)).map(d => `<div class="issue-card"><strong>${d.type}</strong><p>${d.flags.length ? d.flags.join("; ") : "No material legal inconsistency detected in sandbox review."}</p></div>`).join("")}</div></div>
    </div>`;
  }

  if (tab === "People") {
    return `<div class="dossier-grid">
      <div class="dossier-card"><h4>Directors And Principals</h4>${peopleTable(p.directors)}</div>
      <div class="dossier-card"><h4>People Verification</h4><div class="field-grid">
        ${field("Identity source", "Company profile / registry extract")}${field("Role extraction", "Directors, principals, and signatories mapped")}${field("Open checks", `${p.risks.filter(r => /director|administrator|auditor|manager|advisor/i.test(r)).length} people-related flags`)}${field("Review owner", "Legal / operations")}
      </div></div>
      <div class="dossier-card"><h4>Evidence Trail</h4>${documentSourceTable(p, ["Company Profile", "Fund DDQ", "Auditor Letter", "Website URL"])}</div>
    </div>`;
  }

  if (tab === "Ownership") {
    return `<div class="dossier-grid">
      <div class="dossier-card"><h4>Shareholders / Ownership</h4>${shareholderTable(p.shareholders)}</div>
      <div class="dossier-card"><h4>Ownership Intelligence</h4><div class="field-grid">
        ${field("Cap table source", p.documents.find(d => /Cap Table|Ownership|LPA|DDQ/i.test(d.type))?.name || "Not uploaded")}${field("Control review", "Beneficial ownership and control parties mapped")}${field("Dilution review", p.terms.conversion || p.terms.waterfall || p.terms.fees || "Pending term confirmation")}${field("Investor visibility", "Available in gated data room")}
      </div></div>
      <div class="dossier-card"><h4>Ownership Flags</h4><div class="work-queue">${p.risks.filter(r => /ownership|shareholder|cap|control|waterfall|side-letter/i.test(r)).map(r => `<div class="issue-card"><strong>${r}</strong><p>Requires source evidence before investor memo distribution.</p></div>`).join("") || `<div class="issue-card"><strong>No ownership-specific issue detected</strong><p>Ownership data is ready for investor review in this sandbox profile.</p></div>`}</div></div>
    </div>`;
  }

  if (tab === "Terms") {
    return `<div class="dossier-grid">
      <div class="dossier-card"><h4>Capital Raise / Investment Terms</h4><div class="field-grid">${Object.entries(p.terms).map(([k, v]) => field(titleCase(k), v)).join("")}</div></div>
      <div class="dossier-card"><h4>Term Source Review</h4>${documentSourceTable(p, ["SAFE Agreement", "Term Sheet", "LPA", "PPM", "Subscription", "Loan Tape"])}</div>
      <div class="dossier-card"><h4>Term Intelligence</h4><div class="work-queue">
        <div class="issue-card"><strong>Investor-ready extraction</strong><p>Instrument, raise size, economics, conversion, governance, and conditions are normalized for memo generation.</p></div>
        <div class="issue-card"><strong>AI consistency check</strong><p>Terms are compared against pitch materials, model assumptions, and data room metadata.</p></div>
      </div></div>
    </div>`;
  }

  if (tab === "Risks") {
    return `<div class="dossier-grid">
      <div class="dossier-card"><h4>AI Risk Summary</h4><div class="work-queue">${p.risks.map((r, i) => `<div class="issue-card"><strong>${r}</strong><p>${p.mitigants[i] || "Request supporting evidence before IC."}</p></div>`).join("")}</div></div>
      <div class="dossier-card"><h4>Risk Controls</h4><div class="field-grid">
        ${field("Risk count", p.risks.length)}${field("Mitigants mapped", p.mitigants.length)}${field("Data room completeness", avgConfidence(p.documents))}${field("Memo status", "Open risks included in IC memo")}
      </div></div>
      <div class="dossier-card"><h4>Flagged Document Evidence</h4><table class="table"><thead><tr><th>Document</th><th>Flag</th><th>Status</th></tr></thead><tbody>${p.documents.flatMap(d => d.flags.length ? d.flags.map(f => `<tr><td>${d.type}</td><td>${f}</td><td>${badge("Review", "amber")}</td></tr>`) : []).join("") || `<tr><td>All reviewed documents</td><td>No document-level flags detected</td><td>${badge("Clear", "green")}</td></tr>`}</tbody></table></div>
    </div>`;
  }

  return `<div class="dossier-grid">
    <div class="dossier-card"><h4>Entity Overview</h4><div class="field-grid">
      ${field("Legal entity", p.legalName)}${field("Trading name", p.name)}${field("Registration", p.registration)}${field("Jurisdiction", p.jurisdiction)}${field("Incorporated", p.incorporation)}${field("Website", p.website)}${field("Sector", p.sector)}${field("Stage", p.stage)}
    </div></div>
    <div class="dossier-card"><h4>Capital Raise / Investment Terms</h4><div class="field-grid">${Object.entries(p.terms).slice(0, 6).map(([k, v]) => field(titleCase(k), v)).join("")}</div></div>
    <div class="dossier-card"><h4>Directors And Principals</h4>${peopleTable(p.directors)}</div>
    <div class="dossier-card"><h4>Shareholders / Ownership</h4>${shareholderTable(p.shareholders)}</div>
    <div class="dossier-card"><h4>AI Risk Summary</h4><div class="work-queue">${p.risks.map((r, i) => `<div class="issue-card"><strong>${r}</strong><p>${p.mitigants[i] || "Request supporting evidence before IC."}</p></div>`).join("")}</div></div>
    <div class="dossier-card"><h4>Document Sources</h4>${documentSourceTable(p)}</div>
  </div>`;
}

function documentSourceTable(p, preferredTypes = []) {
  const docs = preferredTypes.length ? p.documents.filter(d => preferredTypes.some(t => d.type.includes(t))) : p.documents;
  const rows = docs.length ? docs : p.documents.slice(0, 3);
  return `<table class="table"><thead><tr><th>Document</th><th>Status</th><th>Confidence</th></tr></thead><tbody>${rows.map(d => `<tr><td>${d.type}</td><td>${badge(d.status, d.status === "Verified" ? "green" : "amber")}</td><td>${d.confidence}</td></tr>`).join("")}</tbody></table>`;
}

function field(label, value) {
  return `<div class="field"><span>${label}</span><strong>${value}</strong></div>`;
}

function peopleTable(rows) {
  return `<table class="table"><thead><tr><th>Name</th><th>Role</th><th>Coverage</th></tr></thead><tbody>${rows.map(r => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</tbody></table>`;
}

function shareholderTable(rows) {
  return `<table class="table"><thead><tr><th>Holder</th><th>Interest</th><th>Class</th></tr></thead><tbody>${rows.map(r => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</tbody></table>`;
}

function renderDocuments() {
  const p = activeProfile();
  const selected = p.documents[state.selectedDocument] || p.documents[0];
  return `
    ${pageTitle("Document processing workspace", "This shows how each uploaded document is classified, parsed, cross-checked, and used to populate the profile.")}
    <div class="document-layout">
      <div class="panel">
        <div class="panel-head"><h3>Uploaded document set</h3>${badge(`${p.documents.length} files`, "blue")}</div>
        <div class="doc-list">${p.documents.map((d, i) => `<button class="doc-card ${i === state.selectedDocument ? "active" : ""}" onclick="state.selectedDocument=${i}; render()"><span class="icon-box">${icon(docIcon(d.type))}</span><div><strong>${d.type}</strong><p>${d.name} · ${d.scope}</p></div>${badge(d.status, d.status === "Verified" ? "green" : "amber")}</button>`).join("")}</div>
      </div>
      <div class="panel">
        <div class="panel-head"><h3>${selected.type} processing detail</h3>${badge(selected.confidence, "blue")}</div>
        <div class="field-grid">${field("File", selected.name)}${field("Scope detected", selected.scope)}${field("AI extraction", selected.extracted)}${field("Output destination", outputDestination(selected.type))}</div>
        <h3 style="margin-top:16px">Processing pipeline</h3>
        <div class="pipeline-steps">${DOCUMENT_STAGES.map((s, i) => `<div class="pipeline-step"><span class="step-icon">${icon("check", 14)}</span><div><strong>${s}</strong><p>${stageDetail(s, selected)}</p></div>${badge(i < 6 ? "Complete" : selected.flags.length ? "Review" : "Complete", i < 6 || !selected.flags.length ? "green" : "amber")}</div>`).join("")}</div>
        <h3 style="margin-top:16px">Flags</h3>
        <div class="work-queue">${selected.flags.length ? selected.flags.map(f => `<div class="issue-card"><strong>${f}</strong><p>Flagged for human confirmation before investor distribution.</p></div>`).join("") : `<div class="issue-card"><strong>No material issue detected</strong><p>Document passed simulated consistency checks.</p></div>`}</div>
      </div>
    </div>
  `;
}

function docIcon(type) {
  if (type.includes("Financial") || type.includes("Model") || type.includes("Return")) return "sheet";
  if (type.includes("Term") || type.includes("SAFE") || type.includes("Memorandum") || type.includes("Agreement")) return "file-signature";
  if (type.includes("Website")) return "globe";
  if (type.includes("Cap")) return "pie-chart";
  return "file-text";
}

function outputDestination(type) {
  if (type.includes("Term") || type.includes("SAFE") || type.includes("Agreement")) return "Deal terms and legal flags";
  if (type.includes("Financial") || type.includes("Model") || type.includes("Return")) return "Financial review and valuation engine";
  if (type.includes("Cap")) return "Ownership and dilution model";
  if (type.includes("Website")) return "Public claim verification";
  return "Profile overview and investment memo";
}

function stageDetail(stage, doc) {
  const map = {
    "File received": `${doc.name} accepted into simulated data room.`,
    "Classified": `Classified as ${doc.type}; parser route selected.`,
    "Text and table extraction": `Extracted clauses, tables, metrics, and metadata from ${doc.scope}.`,
    "Key field mapping": doc.extracted,
    "Cross-document checks": "Compared against profile, website, term sheet, cap table, and financial model.",
    "Financial normalization": "Normalized currencies, dates, ownership percentages, and forecast periods.",
    "Risk flags": doc.flags.length ? doc.flags.join("; ") : "No material red flag detected.",
    "Profile update": `${outputDestination(doc.type)} updated with source reference.`
  };
  return map[stage];
}

function renderProcessing() {
  const p = activeProfile();
  return `
    ${pageTitle("AI processing and verification", "Specialized agents classify documents, extract fields, run consistency checks, vet financials, and prepare outputs for investor review.")}
    <div class="grid-3">
      ${[
        ["Document Classifier", "Routes pitch decks, terms, models, cap tables, fund documents, and websites to the right parser.", "98%", "green"],
        ["Entity Verification", "Checks legal name, registration, jurisdiction, website domain, directors, and document consistency.", "91%", "green"],
        ["Term Sheet Extractor", "Identifies instrument, valuation, discount, liquidation preference, rights, covenants, and conditions.", "84%", "amber"],
        ["Financial Model Auditor", "Reviews formulas, hardcoded cells, forecast assumptions, unit economics, and sensitivity tabs.", "82%", "amber"],
        ["Risk Agent", "Flags missing evidence, inconsistent claims, legal gaps, financial assumptions, and investor suitability concerns.", "89%", "green"],
        ["Memo And Matching Agent", "Creates IC-style memo and ranks investors or opportunities based on mandate fit.", "93%", "green"]
      ].map(a => `<div class="panel"><div class="panel-head"><h3>${a[0]}</h3>${badge(a[2], a[3])}</div><p>${a[1]}</p></div>`).join("")}
    </div>
    <div class="panel" style="margin-top:14px">
      <div class="panel-head"><h3>Cross-document consistency checks</h3>${badge(p.status, "blue")}</div>
      <table class="table"><thead><tr><th>Check</th><th>Source A</th><th>Source B</th><th>Result</th></tr></thead><tbody>
        <tr><td>Legal name consistency</td><td>Incorporation document</td><td>Company profile / website</td><td>${badge("Matched", "green")}</td></tr>
        <tr><td>Raise amount consistency</td><td>Pitch deck / teaser</td><td>Term sheet</td><td>${badge("Matched", "green")}</td></tr>
        <tr><td>Financial forecast consistency</td><td>Financial model</td><td>Investor deck</td><td>${badge("Review", "amber")}</td></tr>
        <tr><td>Ownership consistency</td><td>Cap table</td><td>Term sheet conversion scenario</td><td>${badge("Review", "amber")}</td></tr>
      </tbody></table>
    </div>
    <div class="grid-2" style="margin-top:14px">
      ${renderAssumptionProvenance(p)}
      <div class="panel">
        <div class="panel-head"><h3>Agent control plane</h3>${badge("Traceable", "green")}</div>
        <table class="table"><thead><tr><th>Agent</th><th>Input</th><th>Output</th><th>Gate</th></tr></thead><tbody>
          <tr><td>Document router</td><td>${p.documents.length} uploaded files</td><td>Parser selected per file</td><td>${badge("Complete", "green")}</td></tr>
          <tr><td>Evidence checker</td><td>Deck, model, terms, website</td><td>Conflict map and missing evidence</td><td>${badge("Review", "amber")}</td></tr>
          <tr><td>Valuation agent</td><td>${profileTechnicalModel(p).engine}</td><td>Range, scenarios, benchmark checks</td><td>${badge("Ready", "green")}</td></tr>
          <tr><td>Memo agent</td><td>Verified profile and open flags</td><td>IC memo draft with source notes</td><td>${badge("Human approval", "amber")}</td></tr>
        </tbody></table>
      </div>
    </div>
  `;
}

function renderFinancial() {
  const p = activeProfile();
  return `
    ${pageTitle("Financial model vetting", "A finance-grade review surface showing extracted metrics, source documents, AI comments, and diligence warnings.")}
    ${renderTechnicalKpis(p)}
    <div class="panel">
      <div class="panel-head"><h3>${p.name} · financial review</h3>${badge("Source-referenced", "blue")}</div>
      <div class="metric-table">
        ${p.financialReview.map(r => `<div class="metric-row"><strong>${r[0]}</strong><span>${r[1]}</span><span>${badge(r[2], "blue")}</span><span>${r[3]}</span></div>`).join("")}
      </div>
    </div>
    <div class="grid-2" style="margin-top:14px">
      <div class="panel"><div class="panel-head"><h3>Model audit checks</h3>${badge("Sandbox", "amber")}</div>
        <table class="table"><thead><tr><th>Audit Item</th><th>Status</th><th>AI Comment</th></tr></thead><tbody>
          <tr><td>Formula continuity</td><td>${badge("Pass", "green")}</td><td>Forecast formulas consistent across visible periods.</td></tr>
          <tr><td>Hardcoded assumptions</td><td>${badge("Review", "amber")}</td><td>Revenue growth and retention assumptions require supporting evidence.</td></tr>
          <tr><td>Scenario tabs</td><td>${badge("Partial", "amber")}</td><td>Base case available; downside sensitivity needs more stress assumptions.</td></tr>
          <tr><td>Source tie-out</td><td>${badge("Review", "amber")}</td><td>Deck figures tie to model except one forecast period.</td></tr>
        </tbody></table>
      </div>
      <div class="panel"><div class="panel-head"><h3>Open finance diligence questions</h3>${badge("AI generated", "blue")}</div>
        <div class="work-queue">${p.risks.map(r => `<div class="issue-card"><strong>${r}</strong><p>Request source evidence, management explanation, or sensitivity case.</p></div>`).join("")}</div>
      </div>
    </div>
    <div class="grid-2" style="margin-top:14px">
      ${renderAssumptionProvenance(p)}
      <div class="panel">
        <div class="panel-head"><h3>Model integrity scorecard</h3>${badge("Finance-grade", "green")}</div>
        <table class="table"><thead><tr><th>Control</th><th>Result</th><th>Why it matters</th></tr></thead><tbody>
          <tr><td>Formula drift</td><td>${badge("Low", "green")}</td><td>Detects broken formulas across forecast periods.</td></tr>
          <tr><td>Hardcoded cells</td><td>${badge("Medium", "amber")}</td><td>Highlights assumptions that may hide unsupported growth.</td></tr>
          <tr><td>Unit economics tie-out</td><td>${badge("Review", "amber")}</td><td>Checks whether CAC, LTV, margin, or default curves support valuation.</td></tr>
          <tr><td>Scenario completeness</td><td>${badge("Partial", "amber")}</td><td>Investor needs downside, base, and upside before IC.</td></tr>
        </tbody></table>
      </div>
    </div>
  `;
}

function renderValuation() {
  const p = activeProfile();
  return `
    ${pageTitle("Valuation and scenario support", "Shows methods, assumptions, ranges, source references, and limitations rather than a single black-box score.")}
    ${renderTechnicalWorkbench(p)}
    <div class="panel">
      <div class="panel-head"><h3>${p.name} valuation methods</h3>${badge("Decision support only", "amber")}</div>
      <table class="table"><thead><tr><th>Method</th><th>Output</th><th>Assumption / Comment</th></tr></thead><tbody>${p.valuation.map(v => `<tr><td><strong>${v[0]}</strong></td><td>${v[1]}</td><td>${v[2]}</td></tr>`).join("")}</tbody></table>
    </div>
    <div class="grid-2" style="margin-top:14px">
      ${renderBenchmarkTable(p)}
      ${renderScenarioTable(p)}
    </div>
    <div class="panel" style="margin-top:14px">
      <div class="panel-head"><h3>Sensitivity matrix</h3>${badge("Illustrative", "blue")}</div>
      <table class="table"><thead><tr><th>Scenario</th><th>Low</th><th>Base</th><th>High</th><th>AI note</th></tr></thead><tbody>
        <tr><td>Conservative</td><td>0.65x base</td><td>0.75x base</td><td>0.85x base</td><td>Used when evidence is thin or market risk is elevated.</td></tr>
        <tr><td>Base case</td><td>0.9x base</td><td>1.0x base</td><td>1.1x base</td><td>Uses extracted model assumptions and benchmark haircut.</td></tr>
        <tr><td>Upside</td><td>1.15x base</td><td>1.3x base</td><td>1.5x base</td><td>Requires proof of pipeline conversion or superior retention.</td></tr>
      </tbody></table>
    </div>
  `;
}

function renderMatches() {
  const p = activeProfile();
  const blended = p.matchBreakdown.reduce((s, x) => s + x[1], 0) / p.matchBreakdown.length | 0;
  const counterparties = matchCounterparties(p);
  const penalties = matchReadinessPenalties(p);
  const mode = capitalMode();
  const modeCopy = capitalModeCopy(mode);
  return `
    ${pageTitle("AI match intelligence", "A versatile capital-matching matrix for any entity: raise capital, deploy capital, acquire, lend, allocate to funds, find LPs, or syndicate with co-investors.")}
    ${renderTechnicalKpis(p)}
    <div class="panel match-hero">
      <div>
        <span class="eyebrow">${icon("sparkles", 14)} ${modeCopy.title}</span>
        <h3>${blended}% blended match confidence</h3>
        <p>${modeCopy.copy} The AI combines mandate fit, capital intent, risk appetite, valuation compatibility, data-room readiness, portfolio construction, and open diligence flags.</p>
      </div>
      <div class="match-score-ring"><strong>${blended}</strong><span>/100</span></div>
    </div>
    <div class="panel" style="margin-bottom:14px">
      <div class="panel-head"><h3>Bi-directional capital matrix</h3>${badge(modeCopy.primary, "green")}</div>
      <table class="table"><thead><tr><th>Match Category</th><th>Counterparty Universe</th><th>Technical Basis</th><th>Score</th></tr></thead><tbody>
        ${broadMatchRows(p, mode).map(r => `<tr><td><strong>${r.category}</strong></td><td>${r.counterparties}</td><td>${r.technicalBasis}</td><td>${badge(`${r.score}%`, matrixCellBadge(r.score))}</td></tr>`).join("")}
      </tbody></table>
    </div>
    <div class="grid-2">
      <div class="panel"><div class="panel-head"><h3>Match score decomposition</h3>${badge(`${blended}% blended`, "blue")}</div>
        <div class="metric-table">${p.matchBreakdown.map(m => `<div class="metric-row"><strong>${m[0]}</strong><span>${m[1]}%</span><div class="bar"><div style="--value:${m[1]}%"></div></div><span>${m[2]}</span></div>`).join("")}</div>
      </div>
      <div class="panel"><div class="panel-head"><h3>Mandate parser output</h3>${badge("Extracted", "green")}</div>
        <table class="table"><thead><tr><th>Signal</th><th>Value</th><th>Matching Use</th></tr></thead><tbody>
          ${mandateExtractionRows(p).map(r => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}
        </tbody></table>
      </div>
    </div>
    <div class="panel" style="margin-top:14px">
      <div class="panel-head"><h3>Broader counterparty universe</h3>${badge("Not startup-only", "blue")}</div>
      <table class="table"><thead><tr><th>Universe</th><th>Why It Matters</th><th>Fit</th></tr></thead><tbody>
        ${capitalUniverseRows(p, mode).map(r => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${badge(r[2], r[2] === "High" ? "green" : r[2] === "Medium" ? "blue" : "amber")}</td></tr>`).join("")}
      </tbody></table>
    </div>
    <div class="panel" style="margin-top:14px">
      <div class="panel-head"><h3>Recommended counterparties</h3>${badge("Ranked with rationale", "green")}</div>
      <div class="counterparty-grid">
        ${counterparties.map((c, i) => `<div class="counterparty-card">
          <div class="counterparty-head"><div><strong>${c[0]}</strong><span>${i === 0 ? "Primary target" : i === 1 ? "Secondary target" : "Conditional target"}</span></div>${badge(`${c[1]}%`, c[1] >= 88 ? "green" : c[1] >= 80 ? "blue" : "amber")}</div>
          <p>${c[2]}</p>
          <div class="next-action"><span>Next action</span><strong>${c[3]}</strong></div>
        </div>`).join("")}
      </div>
    </div>
    <div class="grid-2" style="margin-top:14px">
      <div class="panel">
        <div class="panel-head"><h3>Readiness-adjusted penalties</h3>${badge("Risk aware", "amber")}</div>
        <table class="table"><thead><tr><th>Penalty Driver</th><th>Score Impact</th><th>Resolution</th></tr></thead><tbody>
          ${penalties.map(r => `<tr><td><strong>${r[0]}</strong></td><td>-${r[1]} pts</td><td>${r[2]}</td></tr>`).join("")}
        </tbody></table>
      </div>
      <div class="panel">
        <div class="panel-head"><h3>Portfolio construction fit</h3>${badge("Allocator view", "blue")}</div>
        <div class="metric-table">${portfolioFitRows(p).map(r => `<div class="metric-row"><strong>${r[0]}</strong><span>${r[1]}</span><div class="bar"><div style="--value:${r[1]}"></div></div><span>${r[2]}</span></div>`).join("")}</div>
      </div>
    </div>
    <div class="panel" style="margin-top:14px">
      <div class="panel-head"><h3>Mandate vector explanation</h3>${badge("Not black box", "blue")}</div>
      <table class="table"><thead><tr><th>Vector</th><th>Signal</th><th>How the platform uses it</th></tr></thead><tbody>
        <tr><td>Investment mandate</td><td>${p.type} / ${p.stage}</td><td>Filters investors by strategy, stage, sector, geography, and ticket size.</td></tr>
        <tr><td>Risk appetite</td><td>${p.risks.length} open risks</td><td>Penalizes matches when evidence is thin or legal review is pending.</td></tr>
        <tr><td>Valuation fit</td><td>${profileTechnicalModel(p).engine}</td><td>Compares valuation method to investor underwriting style.</td></tr>
        <tr><td>Data readiness</td><td>${avgConfidence(p.documents)} document confidence</td><td>Prioritizes opportunities that can move quickly into diligence.</td></tr>
      </tbody></table>
    </div>
    <div class="grid-2" style="margin-top:14px">
      <div class="panel">
        <div class="panel-head"><h3>Score improvement simulator</h3>${badge("What-if", "green")}</div>
        <table class="table"><thead><tr><th>Lever</th><th>Estimated Lift</th><th>Why It Helps</th></tr></thead><tbody>
          ${improvementLevers(p).map(r => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}
        </tbody></table>
      </div>
      <div class="panel">
        <div class="panel-head"><h3>AI outreach strategy</h3>${badge("Next-best action", "blue")}</div>
        <table class="table"><thead><tr><th>Counterparty</th><th>Timing</th><th>Recommended Angle</th><th>Send</th></tr></thead><tbody>
          ${outreachStrategyRows(p).map(r => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join("")}
        </tbody></table>
      </div>
    </div>
  `;
}

function renderOpportunities() {
  const profiles = visibleProfiles();
  return `
    ${pageTitle("Opportunity review queue", "Investor-side list of verified and AI-reviewed opportunities with data room, valuation, risk, and match context.")}
    <div class="panel">
      <table class="table"><thead><tr><th>Opportunity</th><th>Type</th><th>Ask</th><th>Status</th><th>Readiness</th><th>Action</th></tr></thead><tbody>
        ${profiles.map(p => `<tr><td><strong>${p.name}</strong><br><span style="color:var(--muted)">${p.sector}</span></td><td>${p.type}</td><td>${p.ask}</td><td>${badge(p.status, p.status.includes("Verified") ? "green" : "amber")}</td><td>${avgConfidence(p.documents)}</td><td><button class="btn small" onclick="state.selectedProfileId='${p.id}'; setRoute('memo')">Open review</button></td></tr>`).join("")}
      </tbody></table>
    </div>
  `;
}

function renderMemo() {
  const p = activeProfile();
  return `
    ${pageTitle("Investment committee memo", "AI-generated memo simulation with source references, terms, valuation support, risks, mitigants, and open questions.", `<button class="btn primary" onclick="setRoute('dataroom')">${icon("folder-lock")} Open data room</button>`)}
    <article class="memo-paper">
      <div class="panel-head"><h3>${p.name}</h3><div class="tag-row">${badge(p.type, "blue")}${badge(p.status, "green")}${badge(p.stage, "amber")}</div></div>
      <div class="memo-section"><h4>Deal Snapshot</h4><p><strong>${p.ask}</strong>. ${p.summary}</p></div>
      <div class="memo-section"><h4>Key Terms</h4><table class="table"><tbody>${Object.entries(p.terms).map(([k, v]) => `<tr><td><strong>${titleCase(k)}</strong></td><td>${v}</td></tr>`).join("")}</tbody></table></div>
      <div class="memo-section"><h4>Financial Review</h4><ul>${p.financialReview.slice(0, 4).map(r => `<li><strong>${r[0]}:</strong> ${r[1]} (${r[3]})</li>`).join("")}</ul></div>
      <div class="memo-section"><h4>Valuation Support</h4><ul>${p.valuation.map(v => `<li><strong>${v[0]}:</strong> ${v[1]} — ${v[2]}</li>`).join("")}</ul></div>
      <div class="memo-section"><h4>Risks And Mitigants</h4><table class="table"><thead><tr><th>Risk</th><th>Mitigant / Required Follow-up</th></tr></thead><tbody>${p.risks.map((r, i) => `<tr><td>${r}</td><td>${p.mitigants[i] || "Request supporting evidence before IC."}</td></tr>`).join("")}</tbody></table></div>
      <div class="memo-section"><h4>Source References</h4><p>Generated from ${p.documents.map(d => d.type).join(", ")}. Sections marked as simulated require human confirmation in production.</p></div>
    </article>
  `;
}

function renderDataRoom() {
  const p = activeProfile();
  const categories = ["Corporate / Legal", "Directors & Shareholders", "Pitch & Investor Materials", "Financials", "Term Sheet / Legal Terms", "Commercial Evidence", "Compliance"];
  return `
    ${pageTitle("Data room readiness", "Document categories, access control status, AI summaries, missing evidence, and investor permission state.")}
    <div class="grid-2">
      <div class="panel"><div class="panel-head"><h3>Folders</h3>${badge(`${avgConfidence(p.documents)} complete`, "blue")}</div>
        <table class="table"><thead><tr><th>Folder</th><th>Status</th><th>Owner</th></tr></thead><tbody>${categories.map((c, i) => `<tr><td><strong>${c}</strong></td><td>${badge(i < 5 ? "Ready" : "Review", i < 5 ? "green" : "amber")}</td><td>${i < 2 ? "Legal" : i === 3 ? "Finance" : "IR"}</td></tr>`).join("")}</tbody></table>
      </div>
      <div class="panel"><div class="panel-head"><h3>Document access log</h3>${badge("NDA gated", "amber")}</div>
        <table class="table"><thead><tr><th>Event</th><th>User</th><th>Status</th></tr></thead><tbody>
          <tr><td>Data room requested</td><td>Atlas Family Office</td><td>${badge("Pending NDA", "amber")}</td></tr>
          <tr><td>Memo viewed</td><td>HarborGate FoF</td><td>${badge("Complete", "green")}</td></tr>
          <tr><td>Financial model requested</td><td>Meridian PE</td><td>${badge("Permission required", "amber")}</td></tr>
        </tbody></table>
      </div>
    </div>
  `;
}

function renderDealRoom() {
  const p = activeProfile();
  return `
    ${pageTitle("Deal room", "Post-match workflow for NDA, data room, diligence questions, term sheet review, IC decision, and closing preparation.")}
    <div class="pipeline">${["Interested", "NDA", "Data Room", "Diligence", "IC / Term Sheet"].map((s, i) => `<div class="pipe-col"><h4>${s}</h4><div class="pipe-card"><strong>${p.name}</strong><p>${i === 0 ? "AI match accepted" : i === 1 ? "NDA pending" : i === 2 ? "Core docs available" : i === 3 ? `${p.risks.length} open questions` : "Not yet advanced"}</p></div></div>`).join("")}</div>
    <div class="grid-2" style="margin-top:14px">
      <div class="panel"><div class="panel-head"><h3>Diligence Q&A</h3>${badge("AI generated", "blue")}</div><div class="work-queue">${p.risks.map(r => `<div class="issue-card"><strong>${r}</strong><p>Assigned to management / advisor for evidence upload.</p></div>`).join("")}</div></div>
      <div class="panel"><div class="panel-head"><h3>Term sheet tracker</h3>${badge("Draft", "amber")}</div><table class="table"><tbody>${Object.entries(p.terms).slice(0, 5).map(([k, v]) => `<tr><td><strong>${titleCase(k)}</strong></td><td>${v}</td></tr>`).join("")}</tbody></table></div>
    </div>
  `;
}

function renderAdmin() {
  return `
    ${pageTitle("Admin review and compliance queue", "Internal trust desk for KYB, document inconsistencies, risk severity, reviewer notes, and manual status overrides.")}
    <div class="kpi-grid">${kpi("KYB Queue", "14", "Entities awaiting review")}${kpi("Document Conflicts", "9", "Cross-checks requiring review")}${kpi("Restricted Profiles", "2", "Manual hold")}${kpi("Approved Today", "21", "Verified / Verified Plus")}</div>
    <div class="panel"><div class="panel-head"><h3>Review queue</h3>${badge("Operations review", "red")}</div><table class="table"><thead><tr><th>Profile</th><th>Issue</th><th>Severity</th><th>Action</th></tr></thead><tbody>${Object.values(DATA.profiles).map(p => `<tr><td><strong>${p.name}</strong><br>${p.type}</td><td>${p.risks[0]}</td><td>${badge(p.status.includes("Verified Plus") ? "Low" : "Medium", p.status.includes("Verified Plus") ? "green" : "amber")}</td><td><button class="btn small">Request info</button></td></tr>`).join("")}</tbody></table></div>
  `;
}

function titleCase(s) {
  return s.replace(/([A-Z])/g, " $1").replace(/^./, c => c.toUpperCase());
}

render();
