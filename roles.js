// Anthropic Economic Index (O*NET 2026-2027 Task Taxonomy) Resume Redactor Dataset
// 24 iconic roles + deterministic custom resume analyzer
(function () {
  const ROLES = [
    {
      id: "swe",
      title: "Software Engineer",
      shortTitle: "Software Engineer",
      category: "Tech & Data",
      candidate: "Alex Rivera",
      location: "San Francisco, CA",
      email: "alex.rivera@devmail.io",
      tenure: "2023 - Present",
      company: "CloudScale Systems · Senior Full-Stack Engineer",
      salary: "$168k median",
      aeiExposure: 79.4,
      salaryAtRisk: 58,
      verdictTier: "risk",
      verdictStamp: "63% REDACTED",
      verdictLabel: "AT RISK",
      summary: "Anthropic Economic Index shows Software Engineering leads all fields in Claude task share (37%+ of total platform usage). Pure ticket-to-PR implementation is heavily automated; system ownership and ambiguous tradeoffs remain human.",
      skills: [
        { name: "React / TypeScript CRUD", status: "red" },
        { name: "REST API Boilerplate", status: "red" },
        { name: "Jest / Pytest Unit Tests", status: "red" },
        { name: "SQL Migrations", status: "red" },
        { name: "Distributed Architecture", status: "green" },
        { name: "Prod Incident Ownership", status: "green" },
        { name: "AI Agent Orchestration", status: "green" }
      ],
      bullets: [
        {
          status: "auto",
          conf: 94,
          text: "Built responsive React & TypeScript dashboard components and form flows from Figma specs.",
          onet: "O*NET 15-1252 · Front-end UI implementation",
          why: "Claude generates production React, Tailwind, and TypeScript components directly from screenshots or Figma frames in seconds.",
          rewrite: "Owned end-to-end UX architecture and latency budgets across 14 product surfaces, directing AI codegen pipelines to ship 4.2x faster with zero regressions."
        },
        {
          status: "auto",
          conf: 92,
          text: "Developed Node.js REST API endpoints, validation schemas, and PostgreSQL CRUD queries for billing.",
          onet: "O*NET 15-1252 · Routine backend endpoint authoring",
          why: "Standard CRUD endpoints, Zod/OpenAPI schemas, and SQL queries are the single most automated engineering task in Anthropic's index.",
          rewrite: "Designed multi-region idempotent billing state machine handling $42M ARR, auditing edge-case race conditions and vendor ledger disputes."
        },
        {
          status: "auto",
          conf: 96,
          text: "Wrote unit and integration test suites in Jest and Playwright to raise code coverage from 48% to 86%.",
          onet: "O*NET 15-1253 · Automated test generation",
          why: "Claude Code autonomously inspects diffs, writes edge-case unit/E2E tests, runs them in CI, and fixes failing assertions end-to-end.",
          rewrite: "Architected deterministic chaos-testing and release-gating harness that prevented 3 SEV-1 outages across peak holiday traffic."
        },
        {
          status: "auto",
          conf: 89,
          text: "Refactored legacy Python microservices and migrated database tables with zero schema downtime.",
          onet: "O*NET 15-1252 · Codebase migration & refactoring",
          why: "Large-context coding agents map dependencies across repositories and execute mechanical refactors and SQL migrations autonomously.",
          rewrite: "Led cross-org deprecation of 3 legacy monoliths, negotiating rollout windows with 6 enterprise clients and cutting infra spend by $340k/yr."
        },
        {
          status: "auto",
          conf: 91,
          text: "Documented internal APIs, onboarding guides, and weekly sprint release notes in Notion and Confluence.",
          onet: "O*NET 15-1252 · Technical documentation",
          why: "Auto-generated architecture docs, PR summaries, and release notes are 90%+ replaced by repo-connected AI workflows.",
          rewrite: "Built self-updating engineering specs and eval benchmarks that aligned 4 product squads on reliability SLAs."
        },
        {
          status: "augment",
          conf: 52,
          text: "Optimized slow PostgreSQL queries and Redis caching layers, cutting p95 API latency from 640ms to 140ms.",
          onet: "O*NET 15-1252 · Performance profiling & tuning",
          why: "Claude diagnoses EXPLAIN plans rapidly, but diagnosing real production traffic spikes and cache invalidation tradeoffs still requires engineering judgment.",
          rewrite: "Diagnosed systemic lock contention under 40k RPS live load, combining AI query profiling with custom read-replica routing to slash p99 latency by 78%."
        },
        {
          status: "human",
          conf: 14,
          text: "Served as SEV-1 incident commander during payment processor outage, coordinating engineering, legal, and Fortune 500 CTOs.",
          onet: "Human Moat · High-stakes crisis ownership & trust",
          why: "Accountability under live financial blast radius and executive war-room judgment cannot be delegated to a model.",
          rewrite: "Served as SEV-1 incident commander during payment processor outage, coordinating engineering, legal, and Fortune 500 CTOs."
        },
        {
          status: "human",
          conf: 18,
          text: "Partnered directly with enterprise prospects on-site to scope custom security boundaries and close $1.8M in annual contracts.",
          onet: "Human Moat · Executive technical trust & ambiguity",
          why: "Translating unstated enterprise political constraints into architectural commitments remains overwhelmingly human.",
          rewrite: "Partnered directly with enterprise prospects on-site to scope custom security boundaries and close $1.8M in annual contracts."
        }
      ]
    },
    {
      id: "copywriter",
      title: "Copywriter & Content Writer",
      shortTitle: "Copywriter",
      category: "Creative & Legal",
      candidate: "Hannah Brooks",
      location: "Austin, TX",
      email: "hannah.brooks@inkstudio.co",
      tenure: "2022 - Present",
      company: "BrightPulse Digital · Senior Brand Copywriter",
      salary: "$76k median",
      aeiExposure: 88.2,
      salaryAtRisk: 79,
      verdictTier: "cooked",
      verdictStamp: "88% REDACTED",
      verdictLabel: "COOKED",
      summary: "SEO blogs, ad copy variants, email drips, and product descriptions show the steepest end-to-end automation rate in the Anthropic Economic Index. Survival hinges on proprietary human taste, original reporting, and live cultural positioning.",
      skills: [
        { name: "SEO Blog Articles", status: "red" },
        { name: "Email Drip Sequences", status: "red" },
        { name: "Meta & Google Ad Copy", status: "red" },
        { name: "Landing Page Variants", status: "red" },
        { name: "Social Media Captions", status: "red" },
        { name: "Category Narrative Strategy", status: "green" },
        { name: "Founder Voice Direction", status: "green" }
      ],
      bullets: [
        {
          status: "auto",
          conf: 97,
          text: "Wrote 16 long-form SEO blog posts per month targeting high-intent SaaS keywords and search snippets.",
          onet: "O*NET 27-3043 · Informational web copywriting",
          why: "Keyword-briefed SEO articles are almost 100% automated by Claude with live search grounding at near-zero marginal cost.",
          rewrite: "Produced original primary-data industry studies interviewing 40+ operators, earning 190 organic press backlinks AI content farms cannot replicate."
        },
        {
          status: "auto",
          conf: 95,
          text: "Drafted weekly lifecycle email newsletters, onboarding drip sequences, and win-back campaigns in Klaviyo.",
          onet: "O*NET 27-3043 · Marketing email sequences",
          why: "Segmented lifecycle copy, subject-line variants, and re-engagement drips are executed end-to-end by Claude inside CRM pipelines.",
          rewrite: "Architected multi-channel retention narratives tied to live customer churn cohorts, lifting 90-day LTV by 22%."
        },
        {
          status: "auto",
          conf: 94,
          text: "Produced 50+ paid social ad hooks, Google Search headlines, and A/B landing page copy variations monthly.",
          onet: "O*NET 27-3043 · Ad variation copywriting",
          why: "High-volume performance ad variants and headline matrices are now generated and rotated automatically.",
          rewrite: "Directed breakthrough brand campaign concepts rooted in live customer call recordings, cutting CAC by 31% across $1.4M spend."
        },
        {
          status: "auto",
          conf: 93,
          text: "Created product descriptions, help center articles, and release changelogs across 240 e-commerce SKUs.",
          onet: "O*NET 27-3043 · Catalog & product copy",
          why: "SKU descriptions, FAQs, and changelog summaries are trivial structured generation tasks for Claude.",
          rewrite: "Built automated brand-voice guardrails and human editorial QA benchmarks across 240 SKUs, maintaining consistent editorial standards."
        },
        {
          status: "auto",
          conf: 91,
          text: "Wrote daily LinkedIn, X, and Instagram captions to grow brand social engagement and newsletter signups.",
          onet: "O*NET 27-3031 · Routine social content drafting",
          why: "Calendar-driven social captions and repurposed threads are routinely generated autonomously.",
          rewrite: "Ghostwrote contrarian founder essays and real-time cultural commentary that generated 14M organic impressions and 62 enterprise demos."
        },
        {
          status: "auto",
          conf: 92,
          text: "Proofread, edited, and formatted whitepapers, case studies, and pitch decks for brand style consistency.",
          onet: "O*NET 27-3041 · Copyediting & style compliance",
          why: "Grammar, tone-matching, formatting, and style-guide enforcement are instantaneous with Claude.",
          rewrite: "Embedded with top enterprise customers on-site to uncover unvarnished ROI stories that closed $3.1M in pipeline."
        },
        {
          status: "auto",
          conf: 89,
          text: "Translated technical feature briefs from product managers into customer-facing one-pagers and FAQs.",
          onet: "O*NET 27-3042 · Feature-to-benefit translation",
          why: "Converting PRDs into sales one-pagers and customer FAQs is a core single-prompt Claude workflow.",
          rewrite: "Led category positioning sprint with CEO and sales VPs to reframe the company around a $500M market wedge."
        },
        {
          status: "human",
          conf: 19,
          text: "Interviewed 35 skeptical enterprise buyers in person to uncover taboo purchasing objections that reshaped company positioning.",
          onet: "Human Moat · Live human rapport & taste",
          why: "Extracting unspoken political truths in unscripted human rooms and exercising cultural taste stays resilient.",
          rewrite: "Interviewed 35 skeptical enterprise buyers in person to uncover taboo purchasing objections that reshaped company positioning."
        }
      ]
    },
    {
      id: "data-analyst",
      title: "Data Analyst",
      shortTitle: "Data Analyst",
      category: "Tech & Data",
      candidate: "Priya Nair",
      location: "Chicago, IL",
      email: "priya.nair@analytics.co",
      tenure: "2023 - Present",
      company: "Northstar Retail Group · Senior Business Data Analyst",
      salary: "$98k median",
      aeiExposure: 82.6,
      salaryAtRisk: 71,
      verdictTier: "cooked",
      verdictStamp: "75% REDACTED",
      verdictLabel: "COOKED",
      summary: "Ad-hoc SQL pulling, CSV cleaning, standard BI dashboards, and weekly KPI summaries are rapidly collapsing into natural-language Claude queries. Analysts who survive own messy metric governance and executive decision framing.",
      skills: [
        { name: "Ad-hoc SQL Queries", status: "red" },
        { name: "Excel Pivot Tables", status: "red" },
        { name: "Tableau / PowerBI Charts", status: "red" },
        { name: "Weekly KPI Decks", status: "red" },
        { name: "Python Pandas Cleaning", status: "red" },
        { name: "Causal Experiment Design", status: "green" },
        { name: "Executive Tradeoff Framing", status: "green" }
      ],
      bullets: [
        {
          status: "auto",
          conf: 95,
          text: "Wrote complex SQL queries in Snowflake and BigQuery to pull ad-hoc revenue, retention, and funnel reports.",
          onet: "O*NET 15-2051 · SQL data extraction",
          why: "Schema-aware Claude agents translate plain English stakeholder questions into verified Snowflake SQL in seconds.",
          rewrite: "Governed canonical semantic metric definitions across Finance and Growth, eliminating $6M in conflicting attribution reports."
        },
        {
          status: "auto",
          conf: 93,
          text: "Cleaned, joined, and deduplicated raw CSV exports using Python Pandas and Excel macros.",
          onet: "O*NET 15-2051 · Data wrangling & cleaning",
          why: "Automated Python scripts and AI code-execution sandboxes handle CSV cleanup and reconciliation autonomously.",
          rewrite: "Partnered with Data Eng to enforce upstream contract validation at ingestion, eliminating 40 hrs/week of manual cleanup."
        },
        {
          status: "auto",
          conf: 91,
          text: "Built and maintained 18 Tableau and Looker dashboards tracking daily sales, churn, and regional KPIs.",
          onet: "O*NET 15-2051 · Standard BI dashboarding",
          why: "Static BI dashboards are being replaced by live conversational analytics and auto-generated visualizations.",
          rewrite: "Replaced 18 unused dashboards with an executive decision cadence that directly reallocated $4.5M in quarterly ad spend."
        },
        {
          status: "auto",
          conf: 94,
          text: "Compiled weekly executive KPI summary decks and variance commentary for Monday leadership meetings.",
          onet: "O*NET 13-1111 · Recurring variance reporting",
          why: "Pulling week-over-week deltas and writing bulleted variance summaries is fully automated by Claude.",
          rewrite: "Challenged leadership's flawed discounting policy using incrementality analysis, protecting $2.2M in annual gross margin."
        },
        {
          status: "auto",
          conf: 90,
          text: "Automated recurring Excel pivot tables, VLOOKUP models, and finance reconciliation sheets.",
          onet: "O*NET 15-2051 · Spreadsheet automation",
          why: "Claude generates, audits, and executes multi-sheet spreadsheet formulas and VBA/Python pipelines natively.",
          rewrite: "Designed real-time unit-economics alerting system tied to live SKU margin thresholds across 12 warehouses."
        },
        {
          status: "auto",
          conf: 88,
          text: "Calculated basic A/B test p-values and conversion lifts for marketing landing page experiments.",
          onet: "O*NET 15-2041 · Routine statistical summaries",
          why: "Standard hypothesis tests and lift summaries are computed instantly by AI statistical notebooks.",
          rewrite: "Built quasi-experimental geo-holdout framework to measure offline retail lift where cookie tracking failed."
        },
        {
          status: "augment",
          conf: 49,
          text: "Modeled customer lifetime value cohorts and seasonal demand forecasts for inventory planning.",
          onet: "O*NET 15-2051 · Forecasting & segmentation",
          why: "Claude accelerates model building, while picking realistic business assumptions and spotting broken upstream data remains human-guided.",
          rewrite: "Led cross-functional demand forecasting council with Supply Chain VPs, cutting holiday stockouts by 27%."
        },
        {
          status: "human",
          conf: 16,
          text: "Resolved contentious KPI attribution dispute between VP of Sales and VP of Marketing during board prep.",
          onet: "Human Moat · Organizational alignment & politics",
          why: "No AI model can broker political alignment between executives whose bonuses depend on competing definitions.",
          rewrite: "Resolved contentious KPI attribution dispute between VP of Sales and VP of Marketing during board prep."
        }
      ]
    },
    {
      id: "marketing",
      title: "Digital Marketing Manager",
      shortTitle: "Marketing",
      category: "Business & Finance",
      candidate: "Jordan Vance",
      location: "New York, NY",
      email: "jordan.vance@growthco.io",
      tenure: "2022 - Present",
      company: "Veloce Consumer Brands · Growth Marketing Manager",
      salary: "$112k median",
      aeiExposure: 73.5,
      salaryAtRisk: 61,
      verdictTier: "risk",
      verdictStamp: "63% REDACTED",
      verdictLabel: "AT RISK",
      summary: "Execution-heavy growth tasks (ad copy, campaign QA, keyword research, reporting decks) are heavily automated. Marketers who own real distribution channels, creator deals, and brand taste command the +20% Anthropic augmentation premium.",
      skills: [
        { name: "Ad Copy & Creative Briefs", status: "red" },
        { name: "SEO Keyword Clustering", status: "red" },
        { name: "Campaign Reporting Decks", status: "red" },
        { name: "Email Automation Flows", status: "red" },
        { name: "Creator & Partnership Deals", status: "green" },
        { name: "Brand Positioning & Taste", status: "green" }
      ],
      bullets: [
        {
          status: "auto",
          conf: 93,
          text: "Drafted Meta, TikTok, and Google Ads copy variations and creative briefs for 40+ monthly ad tests.",
          onet: "O*NET 11-2021 · Ad copy & brief generation",
          why: "Multi-angle ad hooks, scripts, and structured creative briefs are generated in seconds by Claude.",
          rewrite: "Owned $3.8M paid acquisition P&L, pairing AI creative velocity with live creator hooks to hold ROAS above 3.4x."
        },
        {
          status: "auto",
          conf: 92,
          text: "Conducted competitor ad-library research, SEO keyword clustering, and content calendar scheduling.",
          onet: "O*NET 13-1161 · Market & keyword research",
          why: "Automated web-research agents scrape competitor messaging, cluster keywords, and populate calendars autonomously.",
          rewrite: "Spotted an uncontested cultural wedge in Gen-Z wellness, launching a community stunt that drove 28M organic views."
        },
        {
          status: "auto",
          conf: 90,
          text: "Built weekly ROAS, CPA, and funnel performance decks from Google Analytics and Meta Ads exports.",
          onet: "O*NET 13-1161 · Marketing attribution reporting",
          why: "Pulling ad platform metrics into formatted executive slide summaries is already automated end-to-end.",
          rewrite: "Instituted CFO-approved incrementality testing that cut $900k in wasted branded search spend."
        },
        {
          status: "auto",
          conf: 91,
          text: "Set up automated HubSpot and Klaviyo email nurture workflows and segmented promo blasts.",
          onet: "O*NET 11-2021 · Lifecycle email execution",
          why: "Copywriting, trigger branching, and cohort segmentation inside marketing CRMs are largely automated.",
          rewrite: "Redesigned post-purchase customer experience with founder video notes and VIP community access, raising repeat orders 34%."
        },
        {
          status: "auto",
          conf: 87,
          text: "Wrote webinar landing pages, press releases, and partner co-marketing announcement templates.",
          onet: "O*NET 27-3031 · Collateral drafting",
          why: "Templated launch pages and PR drafts require minimal human drafting today.",
          rewrite: "Orchestrated 4 live city pop-up launches with 1,800 attendees and 42% same-day retail sell-through."
        },
        {
          status: "augment",
          conf: 50,
          text: "Managed $180k/month paid search and social budgets across 6 international acquisition markets.",
          onet: "O*NET 11-2021 · Media buying & pacing",
          why: "Platform algorithms and AI pacing tools optimize bids, while regional offer strategy and margin discipline remain human-directed.",
          rewrite: "Scaled international acquisition across 6 markets by pairing localized pricing offers with automated creative pipelines."
        },
        {
          status: "augment",
          conf: 44,
          text: "Designed referral loops and seasonal bundling offers to lift average order value by 18%.",
          onet: "O*NET 11-2021 · Growth monetization",
          why: "Claude generates offer hypotheses rapidly; testing emotional price psychology in real checkout flows needs operator intuition.",
          rewrite: "Engineered viral invite-only product drops that generated a 94,000-person waitlist at $0 paid media cost."
        },
        {
          status: "human",
          conf: 15,
          text: "Negotiated exclusive multi-year ambassador contracts directly with 12 tier-1 creators and talent agents.",
          onet: "Human Moat · Relationship leverage & dealmaking",
          why: "Real cultural credibility, talent negotiations, and human trust with creators cannot be automated.",
          rewrite: "Negotiated exclusive multi-year ambassador contracts directly with 12 tier-1 creators and talent agents."
        }
      ]
    },
    {
      id: "pm",
      title: "Product Manager",
      shortTitle: "Product Manager",
      category: "Tech & Data",
      candidate: "Maya Lin",
      location: "Seattle, WA",
      email: "maya.lin@productcraft.io",
      tenure: "2023 - Present",
      company: "Arcadia Fintech · Senior Product Manager",
      salary: "$162k median",
      aeiExposure: 61.2,
      salaryAtRisk: 47,
      verdictTier: "risk",
      verdictStamp: "50% REDACTED",
      verdictLabel: "AT RISK",
      summary: "Jira ticket grooming, PRD templates, meeting notes, and competitive matrices are vanishing fast. Product Managers who survive act as high-agency decision owners who kill bad ideas and ship real customer outcomes.",
      skills: [
        { name: "PRD & Spec Templates", status: "red" },
        { name: "Jira Ticket Grooming", status: "red" },
        { name: "Sprint Notes & Summaries", status: "red" },
        { name: "Competitor Feature Tables", status: "red" },
        { name: "Product Taste & Tradeoffs", status: "green" },
        { name: "Executive Buy-In", status: "green" }
      ],
      bullets: [
        {
          status: "auto",
          conf: 91,
          text: "Authored detailed PRDs, user stories, and Jira acceptance criteria for two 8-person engineering squads.",
          onet: "O*NET 11-2021 · Specification & ticket writing",
          why: "Claude converts rough product sketches or voice memos into crisp PRDs, edge-case matrices, and Jira tickets in seconds.",
          rewrite: "Built interactive clickable AI prototypes in hours instead of 3-week PRDs, validating demand with 25 buyers before writing production code."
        },
        {
          status: "auto",
          conf: 94,
          text: "Synthesized weekly user feedback tickets, Gong call transcripts, and NPS verbatims into roadmap digests.",
          onet: "O*NET 13-1161 · Qualitative feedback synthesis",
          why: "Clustering thousands of support tickets and call transcripts is one of Claude's strongest high-volume enterprise workflows.",
          rewrite: "Sat beside 18 churned accounts on-site to uncover a hidden onboarding failure, reversing $2.6M in annual churn."
        },
        {
          status: "auto",
          conf: 89,
          text: "Maintained competitive feature matrices, release announcements, and quarterly stakeholder slide decks.",
          onet: "O*NET 13-1111 · Competitive tracking & status decks",
          why: "Automated agents continuously monitor competitor changelogs and assemble board-ready update slides.",
          rewrite: "Killed 3 low-impact roadmap initiatives and reallocated 10 engineers to a self-serve tier that added $5.1M ARR."
        },
        {
          status: "auto",
          conf: 88,
          text: "Coordinated sprint standups, backlog grooming sessions, and cross-team dependency checklists.",
          onet: "O*NET 15-1299 · Agile ceremony administration",
          why: "AI project trackers automatically flag blocked PRs, stale tickets, and sprint slippage without human ceremony overhead.",
          rewrite: "Compressed concept-to-launch cycle from 11 weeks to 16 days by integrating AI prototyping directly into weekly customer reviews."
        },
        {
          status: "augment",
          conf: 48,
          text: "Defined pricing packaging tiers and self-serve paywall experiments that increased trial conversion by 19%.",
          onet: "O*NET 11-2021 · Monetization strategy",
          why: "AI models simulate elasticity curves, while choosing strategic positioning and taking revenue accountability stays human-led.",
          rewrite: "Led enterprise packaging overhaul with CFO and Sales VP, lifting net dollar retention from 106% to 121%."
        },
        {
          status: "augment",
          conf: 45,
          text: "Analyzed retention cohorts and activation drop-offs to prioritize Q3 mobile onboarding overhaul.",
          onet: "O*NET 15-2051 · Product analytics judgment",
          why: "Querying funnels is automated, but deciding which friction is worth tolerating for long-term quality requires product taste.",
          rewrite: "Redesigned core activation loop around an opinionated 60-second setup, doubling Day-30 retention."
        },
        {
          status: "human",
          conf: 17,
          text: "Navigated compliance, banking partner risk committees, and CEO objections to launch instant payouts in 4 months.",
          onet: "Human Moat · Cross-org politics & risk ownership",
          why: "Securing legal, partner, and executive sign-off under ambiguous regulatory risk is irreducibly human.",
          rewrite: "Navigated compliance, banking partner risk committees, and CEO objections to launch instant payouts in 4 months."
        },
        {
          status: "human",
          conf: 19,
          text: "Personally closed 9 design-partner enterprise contracts by running live discovery workshops with customer VPs.",
          onet: "Human Moat · Unscripted discovery & customer trust",
          why: "Reading skepticism in the room and earning executive design-partner trust requires human presence.",
          rewrite: "Personally closed 9 design-partner enterprise contracts by running live discovery workshops with customer VPs."
        }
      ]
    },
    {
      id: "lawyer",
      title: "Corporate Lawyer (Associate)",
      shortTitle: "Corporate Lawyer",
      category: "Creative & Legal",
      candidate: "Daniel Mercer, JD",
      location: "New York, NY",
      email: "d.mercer@mercerlaw.us",
      tenure: "2022 - Present",
      company: "Sterling & Hale LLP · M&A / Commercial Associate",
      salary: "$225k median",
      aeiExposure: 68.9,
      salaryAtRisk: 59,
      verdictTier: "risk",
      verdictStamp: "63% REDACTED",
      verdictLabel: "AT RISK",
      summary: "First-pass NDA redlining, due-diligence document review, case-law memos, and clause extraction are heavily automated by Claude Legal workflows. Rainmaking, live hostile negotiation, and courtroom advocacy stay human.",
      skills: [
        { name: "NDA & MSA Redlining", status: "red" },
        { name: "M&A Due Diligence Review", status: "red" },
        { name: "Case Law Research Memos", status: "red" },
        { name: "Contract Clause Extraction", status: "red" },
        { name: "Hostile Deal Negotiation", status: "green" },
        { name: "Board Fiduciary Counsel", status: "green" }
      ],
      bullets: [
        {
          status: "auto",
          conf: 95,
          text: "Reviewed and redlined 250+ NDAs, SaaS MSAs, and vendor DPAs against firm fallback playbooks.",
          onet: "O*NET 23-1011 · Standard commercial redlining",
          why: "Playbook-based NDA/MSA redlining is one of the highest-adoption enterprise legal automations on Claude.",
          rewrite: "Designed automated commercial contract playbooks cutting turnaround from 6 days to 4 hours while personally closing bespoke $20M+ enterprise deals."
        },
        {
          status: "auto",
          conf: 93,
          text: "Conducted M&A data-room due diligence across 1,400 supplier contracts to flag change-of-control clauses.",
          onet: "O*NET 23-1011 · Document diligence review",
          why: "Long-context Claude scans thousands of contracts for change-of-control, assignment, and indemnity risks in minutes.",
          rewrite: "Quantified $14M in hidden post-close indemnity exposure during M&A diligence and used it to renegotiate purchase price down by $9.5M."
        },
        {
          status: "auto",
          conf: 90,
          text: "Drafted legal research memoranda summarizing Delaware Chancery precedent and SEC filing requirements.",
          onet: "O*NET 23-1011 · Precedent research & memos",
          why: "Cited statutory synthesis and first-draft legal memoranda are rapidly automated by legal AI stacks.",
          rewrite: "Advised public-company audit committee on novel AI liability disclosures where no settled Delaware precedent existed."
        },
        {
          status: "auto",
          conf: 91,
          text: "Prepared standard board resolutions, option grant consents, and corporate governance closing binders.",
          onet: "O*NET 23-2011 · Corporate secretarial drafting",
          why: "Routine board consents, cap-table resolutions, and closing checklists are deterministic document assembly.",
          rewrite: "Structured cross-border joint venture governance across 3 jurisdictions with competing sovereign ownership rules."
        },
        {
          status: "auto",
          conf: 88,
          text: "Summarized opposing counsel deposition transcripts and discovery productions for senior partners.",
          onet: "O*NET 23-1011 · Discovery & transcript summaries",
          why: "Contradiction detection and timeline extraction across deposition transcripts are prime Claude strengths.",
          rewrite: "Cross-examined key financial witness using impeachment strategy that forced favorable pre-trial settlement."
        },
        {
          status: "augment",
          conf: 47,
          text: "Drafted novel IP indemnification and AI training-data ownership language for flagship enterprise agreements.",
          onet: "O*NET 23-1011 · Bespoke risk allocation",
          why: "Claude drafts clause options fast, while weighing commercial deal-breaker risk against client appetite stays lawyer-led.",
          rewrite: "Pioneered enterprise AI IP indemnity framework adopted as industry standard across 14 Fortune 100 deals."
        },
        {
          status: "human",
          conf: 14,
          text: "Led late-night all-hands negotiation across opposing counsel and PE founders to salvage a stalled $180M acquisition.",
          onet: "Human Moat · Live high-stakes dealmaking",
          why: "Reading bluffing, ego, and walk-away thresholds across a live negotiating table is deeply human.",
          rewrite: "Led late-night all-hands negotiation across opposing counsel and PE founders to salvage a stalled $180M acquisition."
        },
        {
          status: "human",
          conf: 12,
          text: "Originated $1.4M in new annual client billings through direct relationships with Series B/C general counsels.",
          onet: "Human Moat · Client trust & rainmaking",
          why: "Fiduciary trust and business origination belong exclusively to humans with reputation and skin in the game.",
          rewrite: "Originated $1.4M in new annual client billings through direct relationships with Series B/C general counsels."
        }
      ]
    },
    {
      id: "finance",
      title: "Financial Analyst (IB / FP&A)",
      shortTitle: "Financial Analyst",
      category: "Business & Finance",
      candidate: "Ethan Gallagher",
      location: "New York, NY",
      email: "e.gallagher@finanalyst.io",
      tenure: "2023 - Present",
      company: "Beacon Crest Capital · Senior FP&A & IB Analyst",
      salary: "$135k median",
      aeiExposure: 77.8,
      salaryAtRisk: 66,
      verdictTier: "cooked",
      verdictStamp: "75% REDACTED",
      verdictLabel: "COOKED",
      summary: "10-K spreading, comps tables, DCF templates, pitchbook slides, and monthly BvA commentary are heavily exposed in Anthropic's Finance & Economics cluster. Capital allocation judgment and investor persuasion survive.",
      skills: [
        { name: "10-K / 10-Q Spreading", status: "red" },
        { name: "Public Comps & DCF Models", status: "red" },
        { name: "Pitchbook Slide Formatting", status: "red" },
        { name: "Monthly BvA Variance Notes", status: "red" },
        { name: "Capital Allocation Strategy", status: "green" },
        { name: "LP & Board Persuasion", status: "green" }
      ],
      bullets: [
        {
          status: "auto",
          conf: 95,
          text: "Spread historical financials from 10-K, 10-Q, and earnings releases into standardized Excel operating models.",
          onet: "O*NET 13-2051 · Financial statement spreading",
          why: "Extracting audited line items from SEC filings into clean spreadsheet tabs is now instant with Claude.",
          rewrite: "Uncovered off-balance-sheet supplier financing risk in target footnotes, averting a $45M write-down."
        },
        {
          status: "auto",
          conf: 92,
          text: "Built trading comps, precedent transaction tables, and 3-statement DCF sensitivity matrices in Excel.",
          onet: "O*NET 13-2051 · Valuation template modeling",
          why: "Standard DCF models, WACC sensitivity tables, and peer comps are built and audited end-to-end by AI financial agents.",
          rewrite: "Constructed contrarian downside credit thesis on leveraged software rollup, generating 3.1x net MOIC."
        },
        {
          status: "auto",
          conf: 93,
          text: "Prepared 45-page client pitchbooks, company profiles, and industry market-map slides in PowerPoint.",
          onet: "O*NET 13-2051 · Pitchbook production",
          why: "Turning financial data and sector overviews into formatted slide decks is heavily automated.",
          rewrite: "Co-presented restructuring options directly to distressed debt syndicate, securing unanimous covenant waiver."
        },
        {
          status: "auto",
          conf: 94,
          text: "Authored monthly Budget-vs-Actual (BvA) variance narratives and department spend summaries for CFO review.",
          onet: "O*NET 13-2051 · Recurring variance commentary",
          why: "Explaining ledger deltas vs plan across cost centers is automated directly over ERP exports.",
          rewrite: "Rebuilt zero-based GTM headcount plan with CRO, improving burn multiple from 2.4x to 1.1x."
        },
        {
          status: "auto",
          conf: 91,
          text: "Monitored quarterly Wall Street earnings transcripts and summarized management guidance updates.",
          onet: "O*NET 13-2051 · Earnings transcript monitoring",
          why: "Claude ingests live earnings transcripts across 100 tickers and flags tone shifts in seconds.",
          rewrite: "Conducted 30+ off-the-record channel checks with regional distributors to beat consensus revenue estimates by 9%."
        },
        {
          status: "auto",
          conf: 89,
          text: "Reconciled ERP actuals between NetSuite, Stripe, and bank statements ahead of quarterly close.",
          onet: "O*NET 13-2011 · Financial data reconciliation",
          why: "Automated matching and anomaly flagging across ledgers removes manual reconciliation grunt work.",
          rewrite: "Designed automated treasury sweep and FX hedging policy adding $1.1M in risk-free annual yield."
        },
        {
          status: "augment",
          conf: 48,
          text: "Evaluated M&A synergy assumptions and post-merger integration payback horizons across 4 targets.",
          onet: "O*NET 13-2051 · Deal structuring judgment",
          why: "AI tests scenarios rapidly, while judging whether management can actually execute synergies requires real-world skepticism.",
          rewrite: "Stress-tested operational synergy claims alongside plant managers, killing an overpriced $90M bid."
        },
        {
          status: "human",
          conf: 15,
          text: "Pitched Series C growth equity story in-person to sovereign wealth LPs and anchored a $65M financing round.",
          onet: "Human Moat · Conviction & institutional trust",
          why: "Capital allocators back human conviction, accountability, and personal credibility in the room.",
          rewrite: "Pitched Series C growth equity story in-person to sovereign wealth LPs and anchored a $65M financing round."
        }
      ]
    },
    {
      id: "support",
      title: "Customer Support Lead",
      shortTitle: "Customer Support",
      category: "Business & Finance",
      candidate: "Chloe Bennett",
      location: "Denver, CO",
      email: "chloe.bennett@cxops.co",
      tenure: "2022 - Present",
      company: "SwiftCart Commerce · Customer Support Team Lead",
      salary: "$64k median",
      aeiExposure: 84.1,
      salaryAtRisk: 76,
      verdictTier: "cooked",
      verdictStamp: "75% REDACTED",
      verdictLabel: "COOKED",
      summary: "Tier-1/Tier-2 ticket resolution, refunds, order lookups, macros, and knowledge-base updates are among the fastest-automating tasks globally. Human CX roles now center on AI agent supervision and high-emotion VIP retention.",
      skills: [
        { name: "Zendesk Ticket Triage", status: "red" },
        { name: "Refund & Billing Replies", status: "red" },
        { name: "Help Center Articles", status: "red" },
        { name: "Live Chat Resolution", status: "red" },
        { name: "VIP De-escalation", status: "green" },
        { name: "AI Support QA & Evals", status: "green" }
      ],
      bullets: [
        {
          status: "auto",
          conf: 96,
          text: "Resolved 65+ daily Tier-1 and Tier-2 Zendesk tickets covering password resets, shipping, and billing inquiries.",
          onet: "O*NET 43-4051 · Routine customer ticket resolution",
          why: "Tool-connected Claude agents verify order status, reset credentials, and resolve 75-85% of Tier-1/2 queues autonomously.",
          rewrite: "Architected and audited AI support agent handling 18,000 monthly tickets at 94% CSAT, cutting resolution time from 6 hrs to 38 seconds."
        },
        {
          status: "auto",
          conf: 95,
          text: "Processed routine refunds, subscription cancellations, and invoice adjustments according to policy rules.",
          onet: "O*NET 43-4051 · Policy-bound billing actions",
          why: "Deterministic policy checks and Stripe API refunds are executed instantaneously by AI workflows.",
          rewrite: "Redesigned cancellation save-flows and proactive outage credits, reducing involuntary churn by $840k/yr."
        },
        {
          status: "auto",
          conf: 93,
          text: "Maintained 180+ Help Center FAQ articles, canned response macros, and troubleshooting guides.",
          onet: "O*NET 43-4051 · Knowledge base maintenance",
          why: "Claude auto-drafts and updates help docs directly from resolved tickets and product releases.",
          rewrite: "Built continuous hallucination-eval suite that caught policy drift across 180 help flows before customers saw bad answers."
        },
        {
          status: "auto",
          conf: 94,
          text: "Tagged, categorized, and routed incoming customer emails and live chats across 5 regional queues.",
          onet: "O*NET 43-4051 · Ticket routing & classification",
          why: "Multilingual intent classification and priority routing are 95%+ automated.",
          rewrite: "Unified support telemetry with Product Engineering so top-5 customer pain drivers shipped fixes within 7 days."
        },
        {
          status: "auto",
          conf: 92,
          text: "Compiled weekly CSAT, first-response-time, and ticket-volume summary reports for operations leadership.",
          onet: "O*NET 43-1011 · Operational SLA reporting",
          why: "Queue analytics and weekly SLA digests are auto-generated straight from CRM APIs.",
          rewrite: "Presented quarterly Voice-of-Customer revenue impact audit to executive team, securing budget to eliminate #1 billing bug."
        },
        {
          status: "auto",
          conf: 90,
          text: "Handled multilingual customer inquiries across English, Spanish, and French chat channels.",
          onet: "O*NET 43-4051 · Multilingual text support",
          why: "Real-time fluent multilingual chat is native to modern frontier models.",
          rewrite: "Launched localized high-touch onboarding desk for top 50 European enterprise retail accounts."
        },
        {
          status: "augment",
          conf: 46,
          text: "Investigated complex bug escalations with engineering to reproduce intermittent checkout failures.",
          onet: "O*NET 15-1232 · Technical escalation triage",
          why: "AI parses logs quickly, while coordinating messy cross-team workarounds for angry merchants remains human-driven.",
          rewrite: "Led rapid-response triage bridge between Support and Payments Eng during Black Friday traffic spikes."
        },
        {
          status: "human",
          conf: 15,
          text: "De-escalated furious flagship enterprise accounts on live phone calls during a 4-hour outage, saving $1.2M in renewals.",
          onet: "Human Moat · Empathy under high emotional stakes",
          why: "When a furious buyer demands a real accountable human on the line, empathy and authority cannot be faked by a bot.",
          rewrite: "De-escalated furious flagship enterprise accounts on live phone calls during a 4-hour outage, saving $1.2M in renewals."
        }
      ]
    },
    {
      id: "ux-designer",
      title: "UX / Product Designer",
      shortTitle: "UX Designer",
      category: "Creative & Legal",
      candidate: "Sora Takahashi",
      location: "Los Angeles, CA",
      email: "sora.t@designcraft.co",
      tenure: "2022 - Present",
      company: "Forma Labs · Senior Product Designer",
      salary: "$138k median",
      aeiExposure: 56.4,
      salaryAtRisk: 42,
      verdictTier: "augment",
      verdictStamp: "50% REDACTED",
      verdictLabel: "AUGMENTED",
      summary: "Wireframing standard SaaS CRUD screens, UI component variants, and usability transcript summaries are heavily automated. Taste, physical craft, live ethnographic research, and design-to-code vision remain major human moats.",
      skills: [
        { name: "Standard Wireframes", status: "red" },
        { name: "Figma Component Variants", status: "red" },
        { name: "UX Microcopy & Tooltips", status: "red" },
        { name: "Interview Transcript Notes", status: "red" },
        { name: "Visual Taste & Craft", status: "green" },
        { name: "Live Ethnographic Research", status: "green" }
      ],
      bullets: [
        {
          status: "auto",
          conf: 90,
          text: "Created low-fidelity wireframes and standard settings, login, and table flows in Figma.",
          onet: "O*NET 15-1255 · Routine UI wireframing",
          why: "AI UI generators scaffold standard SaaS flows, responsive tables, and auth screens directly in coded prototypes.",
          rewrite: "Shipped live coded interaction prototypes directly in browser with engineers, eliminating static handoff bottlenecks."
        },
        {
          status: "auto",
          conf: 89,
          text: "Maintained responsive component variants, dark-mode tokens, and documentation inside the Figma design system.",
          onet: "O*NET 15-1255 · Design token maintenance",
          why: "Token parity, state matrices, and component documentation are automated via code-synced design tools.",
          rewrite: "Unified design tokens and React production components into a single source of truth used by 35 engineers."
        },
        {
          status: "auto",
          conf: 93,
          text: "Wrote UX microcopy, empty-state messages, error alerts, and onboarding tooltip text across web and iOS.",
          onet: "O*NET 27-3043 · Interface microcopy",
          why: "Clear, tone-consistent UI copy and error messages are generated instantaneously by Claude.",
          rewrite: "Redesigned zero-state activation journey around interactive live templates, lifting Day-1 completion by 41%."
        },
        {
          status: "auto",
          conf: 92,
          text: "Transcribed and synthesized 40+ recorded usability test sessions into themed insight slide decks.",
          onet: "O*NET 15-1255 · Research transcript synthesis",
          why: "Claude clusters usability recordings, extracts timestamps, and summarizes friction themes in minutes.",
          rewrite: "Shadowed field dispatchers in person across 5 warehouses to uncover environmental ergonomics never mentioned in surveys."
        },
        {
          status: "augment",
          conf: 48,
          text: "Designed end-to-end checkout and subscription upgrade flows that raised mobile conversion by 16%.",
          onet: "O*NET 15-1255 · Conversion UX architecture",
          why: "AI generates variations quickly, while orchestrating trust cues and visual hierarchy needs a sharp design eye.",
          rewrite: "Led mobile checkout reinvention pairing custom motion choreography with tactile trust signals (+24% mobile conversion)."
        },
        {
          status: "augment",
          conf: 43,
          text: "Partnered with engineering to audit accessibility (WCAG AA) and responsive polish across 20 screens.",
          onet: "O*NET 15-1255 · Visual QA & accessibility",
          why: "Automated scanners catch contrast and ARIA issues; holistic visual polish and motion feel still require human craft.",
          rewrite: "Raised product craft bar by establishing weekly founder design critiques and shipping bespoke tactile micro-interactions."
        },
        {
          status: "human",
          conf: 16,
          text: "Defined an unmistakable visual identity and spatial interaction paradigm that won Apple Design Award finalist.",
          onet: "Human Moat · Original taste & creative conviction",
          why: "Models remix averages; creating an iconic visual language that breaks category conventions requires human taste.",
          rewrite: "Defined an unmistakable visual identity and spatial interaction paradigm that won Apple Design Award finalist."
        },
        {
          status: "human",
          conf: 18,
          text: "Facilitated live co-design workshops with skeptical hospital clinicians to reshape emergency triage screens.",
          onet: "Human Moat · In-room human empathy & observation",
          why: "Watching subtle hesitation in high-stress clinical rooms and earning clinician trust stays human.",
          rewrite: "Facilitated live co-design workshops with skeptical hospital clinicians to reshape emergency triage screens."
        }
      ]
    },
    {
      id: "accountant",
      title: "Staff Accountant & Tax Prep",
      shortTitle: "Accountant",
      category: "Business & Finance",
      candidate: "David Kowalski, CPA",
      location: "Dallas, TX",
      email: "d.kowalski@ledgercpa.com",
      tenure: "2022 - Present",
      company: "Keystone Advisory CPAs · Senior Staff Accountant",
      salary: "$84k median",
      aeiExposure: 79.2,
      salaryAtRisk: 68,
      verdictTier: "cooked",
      verdictStamp: "75% REDACTED",
      verdictLabel: "COOKED",
      summary: "Invoice coding, bank reconciliations, journal entries, standard 1040/1120 prep, and audit sampling are deeply automated. Complex multi-entity tax strategy, IRS defense, and fiduciary sign-off remain protected.",
      skills: [
        { name: "AP / AR Invoice Coding", status: "red" },
        { name: "Monthly Bank Reconciliations", status: "red" },
        { name: "Routine Journal Entries", status: "red" },
        { name: "Standard Tax Return Prep", status: "red" },
        { name: "IRS Audit Defense", status: "green" },
        { name: "Multi-Entity Tax Strategy", status: "green" }
      ],
      bullets: [
        {
          status: "auto",
          conf: 96,
          text: "Categorized 1,200+ monthly vendor invoices, receipts, and corporate card transactions in QuickBooks and NetSuite.",
          onet: "O*NET 43-3031 · Automated transaction coding",
          why: "Vision-enabled AI bookkeepers extract, code, and match invoices to POs with 99%+ accuracy.",
          rewrite: "Deployed autonomous AP/AR ledger pipeline across 18 client entities, cutting month-end close from 14 days to 3 days."
        },
        {
          status: "auto",
          conf: 95,
          text: "Performed monthly bank, credit card, and intercompany account reconciliations across 12 operating accounts.",
          onet: "O*NET 13-2011 · Account reconciliation",
          why: "Deterministic matching and exception flagging across bank feeds is fully automated.",
          rewrite: "Identified $620k in duplicate SaaS & vendor overbilling across client subsidiaries through custom anomaly audits."
        },
        {
          status: "auto",
          conf: 92,
          text: "Prepared recurring month-end accrual, prepaid amortization, and depreciation journal entries.",
          onet: "O*NET 13-2011 · Routine journal preparation",
          why: "Standard GAAP schedules and recurring accruals are generated automatically from contract metadata.",
          rewrite: "Overhauled ASC 606 revenue recognition architecture ahead of Big-4 audit, achieving zero material adjustments."
        },
        {
          status: "auto",
          conf: 93,
          text: "Prepared standard federal and state individual (1040) and small-business (1120-S) tax returns.",
          onet: "O*NET 13-2082 · Routine tax preparation",
          why: "Document ingestion + rule-based AI tax preparation automates standard compliance returns end-to-end.",
          rewrite: "Structured R&D tax credits and QSBS estate elections saving high-net-worth founders $1.9M in lifetime tax."
        },
        {
          status: "auto",
          conf: 90,
          text: "Compiled quarterly financial statement footnotes, flux analyses, and audit PBC request checklists.",
          onet: "O*NET 13-2011 · Audit PBC & flux documentation",
          why: "Drafting footnote disclosures and pulling PBC evidence packets is heavily automated by Claude.",
          rewrite: "Directed clean SOC-2 and Big-4 financial audit readiness for a $60M ARR SaaS client prior to Series C."
        },
        {
          status: "auto",
          conf: 91,
          text: "Processed bi-weekly payroll journals, 1099 contractor filings, and state sales-tax compliance returns.",
          onet: "O*NET 43-3051 · Payroll & indirect tax filing",
          why: "Multi-state nexus calculation, 1099 e-filing, and payroll posting are automated software workflows.",
          rewrite: "Advised CFOs on multi-state nexus exposure before rapid retail expansion, preventing $480k in back-tax penalties."
        },
        {
          status: "augment",
          conf: 44,
          text: "Modeled cash-flow runway and working-capital covenant compliance scenarios for manufacturing clients.",
          onet: "O*NET 13-2011 · Treasury & covenant advisory",
          why: "Claude builds scenarios rapidly, while guiding distressed owners through bank covenant workouts stays advisor-led.",
          rewrite: "Led fractional-CFO turnaround advisory for 4 mid-market manufacturers, unlocking $8M in credit-line liquidity."
        },
        {
          status: "human",
          conf: 14,
          text: "Represented founder-owned clients in live IRS examination conferences, negotiating a 70% penalty abatement.",
          onet: "Human Moat · Licensed fiduciary & live IRS advocacy",
          why: "Licensed CPA statutory liability and live adversarial negotiation with IRS examiners remain human.",
          rewrite: "Represented founder-owned clients in live IRS examination conferences, negotiating a 70% penalty abatement."
        }
      ]
    },
    {
      id: "sdr",
      title: "B2B Sales SDR / Account Exec",
      shortTitle: "Sales SDR / AE",
      category: "Business & Finance",
      candidate: "Marcus Sterling",
      location: "Boston, MA",
      email: "marcus.sterling@revenue.co",
      tenure: "2023 - Present",
      company: "Vectra Enterprise Cloud · Mid-Market Account Executive",
      salary: "$128k OTE",
      aeiExposure: 58.0,
      salaryAtRisk: 45,
      verdictTier: "augment",
      verdictStamp: "50% REDACTED",
      verdictLabel: "AUGMENTED",
      summary: "Cold email sequencing, lead list enrichment, CRM logging, and RFP questionnaires are completely automated. Live discovery, multi-threading skeptical buying committees, and closing six-figure contracts stay fiercely human.",
      skills: [
        { name: "Cold Email Sequences", status: "red" },
        { name: "Lead Enrichment & Lists", status: "red" },
        { name: "Salesforce CRM Logging", status: "red" },
        { name: "Security RFP Fill-Outs", status: "red" },
        { name: "Executive Deal Closing", status: "green" },
        { name: "Multi-Threaded Champions", status: "green" }
      ],
      bullets: [
        {
          status: "auto",
          conf: 95,
          text: "Researched prospect accounts on LinkedIn and built enriched outbound contact lists in Apollo and ZoomInfo.",
          onet: "O*NET 41-3091 · Prospect list enrichment",
          why: "Autonomous AI SDR agents enrich accounts, track funding/hiring triggers, and score ICP fit 24/7.",
          rewrite: "Engineered signal-based outbound playbooks with AI agents that generated 3.4x higher enterprise meeting conversion."
        },
        {
          status: "auto",
          conf: 94,
          text: "Wrote personalized cold email sequences, follow-up cadences, and LinkedIn InMail outreach templates.",
          onet: "O*NET 41-3091 · Outbound sequence drafting",
          why: "Hyper-personalized cold email sequences are written and A/B tested autonomously at massive scale.",
          rewrite: "Built warm executive referral loops via VC partners and customer champions, sourcing 62% of closed-won pipeline."
        },
        {
          status: "auto",
          conf: 93,
          text: "Logged discovery call notes, MEDDPICC fields, and next-step recaps into Salesforce after every meeting.",
          onet: "O*NET 43-9021 · CRM data entry & call recaps",
          why: "Call-recording AI updates Salesforce fields, drafts recap emails, and scores MEDDPICC gaps automatically.",
          rewrite: "Used deal-risk telemetry to audit stalled pipeline weekly, cutting average enterprise sales cycle from 94 to 58 days."
        },
        {
          status: "auto",
          conf: 92,
          text: "Completed 300-question enterprise RFPs, vendor security questionnaires, and standard pricing quotes.",
          onet: "O*NET 41-9031 · RFP & questionnaire responses",
          why: "Claude fills complex security/RFP spreadsheets against approved knowledge bases in under two minutes.",
          rewrite: "Co-authored executive business cases with CFO buyers proving <6-month payback on $400k deployments."
        },
        {
          status: "augment",
          conf: 42,
          text: "Delivered tailored product demos mapping platform capabilities to prospect workflow bottlenecks.",
          onet: "O*NET 41-9031 · Consultative solution demos",
          why: "Interactive AI demos handle basic tours, while live unscripted objection handling with technical buyers stays human-led.",
          rewrite: "Ran live whiteboarding workshops with prospect CTOs to co-design custom deployment roadmaps on call one."
        },
        {
          status: "human",
          conf: 14,
          text: "Multi-threaded 6-person buying committees (CFO, CISO, VP Ops) to close $1.9M ARR at 138% annual quota.",
          onet: "Human Moat · Complex stakeholder politics",
          why: "Navigating internal buyer politics and building personal champions who stake their reputation on you is 100% human.",
          rewrite: "Multi-threaded 6-person buying committees (CFO, CISO, VP Ops) to close $1.9M ARR at 138% annual quota."
        },
        {
          status: "human",
          conf: 12,
          text: "Flew on-site to negotiate final procurement redlines and rescue a $420k enterprise renewal from a cheaper rival.",
          onet: "Human Moat · In-person trust & commercial grit",
          why: "Showing up in person when a major deal is wobbling builds trust no automated email ever can.",
          rewrite: "Flew on-site to negotiate final procurement redlines and rescue a $420k enterprise renewal from a cheaper rival."
        },
        {
          status: "human",
          conf: 15,
          text: "Hosted private executive dinners with 25 Fortune 500 CIOs, generating $3.2M in qualified enterprise pipeline.",
          onet: "Human Moat · High-trust physical network",
          why: "Curating peer-level executive rooms is an unassailable human distribution moat.",
          rewrite: "Hosted private executive dinners with 25 Fortune 500 CIOs, generating $3.2M in qualified enterprise pipeline."
        }
      ]
    },
    {
      id: "recruiter",
      title: "Technical Recruiter & HR",
      shortTitle: "Recruiter / HR",
      category: "Business & Finance",
      candidate: "Elena Morales",
      location: "San Jose, CA",
      email: "elena.morales@talentops.io",
      tenure: "2022 - Present",
      company: "Stratos Robotics · Senior Technical Recruiter",
      salary: "$108k median",
      aeiExposure: 67.4,
      salaryAtRisk: 56,
      verdictTier: "risk",
      verdictStamp: "63% REDACTED",
      verdictLabel: "AT RISK",
      summary: "Resume screening, Boolean sourcing, JD drafting, interview scheduling, and policy FAQs are rapidly automated. Closing passive top-1% talent who have 4 competing offers and resolving sensitive org conflict remain human.",
      skills: [
        { name: "Resume Keyword Screening", status: "red" },
        { name: "JD Drafting & Postings", status: "red" },
        { name: "Interview Scheduling", status: "red" },
        { name: "Sourcing InMail Blasts", status: "red" },
        { name: "Closing Passive Staff Talent", status: "green" },
        { name: "Sensitive Employee Relations", status: "green" }
      ],
      bullets: [
        {
          status: "auto",
          conf: 95,
          text: "Screened 400+ weekly inbound resumes in Greenhouse against role scorecards and skills checklists.",
          onet: "O*NET 13-1071 · High-volume resume screening",
          why: "AI talent screeners parse GitHub, portfolios, and resumes against structured rubrics in milliseconds.",
          rewrite: "Calibrated structured work-sample hiring rubrics with engineering VPs, cutting false-positive onsite loops by 48%."
        },
        {
          status: "auto",
          conf: 93,
          text: "Drafted job descriptions, candidate rejection emails, offer letters, and HR handbook policy FAQs.",
          onet: "O*NET 13-1071 · Recruiting & HR copywriting",
          why: "Role specs, compliant offer templates, and policy Q&A bots are completely automated by Claude.",
          rewrite: "Redesigned technical employer brand around real engineering problem posts, tripling inbound Staff-level applicants."
        },
        {
          status: "auto",
          conf: 94,
          text: "Coordinated multi-panel interview calendars, Zoom links, and scorecard follow-up reminders.",
          onet: "O*NET 43-4161 · Interview scheduling logistics",
          why: "Autonomous scheduling agents negotiate availability across 6 interviewers without human coordination.",
          rewrite: "Compressed end-to-end hiring cycle from 42 days to 14 days so top candidates accepted before rival offers landed."
        },
        {
          status: "auto",
          conf: 91,
          text: "Ran Boolean LinkedIn Recruiter searches and sent templated cold outreach drips to software candidates.",
          onet: "O*NET 13-1071 · Boolean candidate sourcing",
          why: "AI sourcing platforms map open-source contributors, papers, and career trajectories automatically.",
          rewrite: "Built private referral network of 80+ robotics researchers that filled 11 Founding Engineer roles without agency fees."
        },
        {
          status: "auto",
          conf: 89,
          text: "Generated weekly recruiting funnel conversion dashboards and time-to-fill reports for HR leadership.",
          onet: "O*NET 13-1071 · Recruiting ops reporting",
          why: "ATS funnel diagnostics and bottleneck alerts are auto-computed straight from Greenhouse.",
          rewrite: "Audited compensation band competitiveness against live market data, lifting senior offer acceptance from 54% to 82%."
        },
        {
          status: "augment",
          conf: 45,
          text: "Structured equity and sign-on compensation packages to match competing FAANG offers.",
          onet: "O*NET 13-1141 · Offer structuring",
          why: "AI models comp benchmarks, while reading what actually motivates a candidate's family decision takes human skill.",
          rewrite: "Advised founders on bespoke equity-vs-cash structures that closed 9 Staff ML engineers away from hyperscalers."
        },
        {
          status: "human",
          conf: 13,
          text: "Closed 14 passive Principal Engineers with competing Big Tech offers through deep trust and founder pitch coaching.",
          onet: "Human Moat · Persuasion & life-decision trust",
          why: "People do not change their family's career trajectory because an automated bot sent them a nice message.",
          rewrite: "Closed 14 passive Principal Engineers with competing Big Tech offers through deep trust and founder pitch coaching."
        },
        {
          status: "human",
          conf: 15,
          text: "Mediated high-sensitivity executive restructuring and confidential employee-relations investigations.",
          onet: "Human Moat · Human judgment & discretion",
          why: "High-stakes HR mediation and interpersonal conflict carry legal and human nuance AI cannot own.",
          rewrite: "Mediated high-sensitivity executive restructuring and confidential employee-relations investigations."
        }
      ]
    },
    {
      id: "consultant",
      title: "Management Consultant",
      shortTitle: "Consultant",
      category: "Business & Finance",
      candidate: "Liam Kensington",
      location: "London / New York",
      email: "l.kensington@stratgroup.co",
      tenure: "2022 - Present",
      company: "Aurelia Strategy Partners · Engagement Manager",
      salary: "$175k median",
      aeiExposure: 71.3,
      salaryAtRisk: 60,
      verdictTier: "risk",
      verdictStamp: "63% REDACTED",
      verdictLabel: "AT RISK",
      summary: "Junior consultant bread-and-butter (market sizing, desk research, expert call summaries, 80-slide McKinsey-style decks) is being hollowed out by Claude Deep Research. Executive buy-in and operational change management survive.",
      skills: [
        { name: "Market Sizing & Desk Research", status: "red" },
        { name: "80-Slide Strategy Decks", status: "red" },
        { name: "Expert Interview Summaries", status: "red" },
        { name: "Benchmarking Spreadsheets", status: "red" },
        { name: "C-Suite Change Leadership", status: "green" },
        { name: "Boardroom Political Alignment", status: "green" }
      ],
      bullets: [
        {
          status: "auto",
          conf: 94,
          text: "Conducted secondary market sizing, TAM/SAM models, and competitive landscape scans across 8 verticals.",
          onet: "O*NET 13-1111 · Secondary market research",
          why: "Claude Deep Research synthesizes filings, trade publications, and market-sizing models in minutes.",
          rewrite: "Ran live pricing willingness-to-pay field tests across 120 retail stores to validate a $40M EBITDA expansion plan."
        },
        {
          status: "auto",
          conf: 93,
          text: "Built 70-slide Steering Committee PowerPoint decks and executive summaries for weekly client check-ins.",
          onet: "O*NET 13-1111 · Slide deck production",
          why: "Structured pyramid-principle narratives and chart-heavy decks are rapidly generated by AI.",
          rewrite: "Replaced 70-slide updates with 2-page live decision memos that drove $28M in realized procurement savings in 90 days."
        },
        {
          status: "auto",
          conf: 92,
          text: "Synthesized 45 GLG expert network interview transcripts into thematic industry briefings.",
          onet: "O*NET 13-1111 · Qualitative synthesis",
          why: "Transcribing, cross-referencing, and extracting quotes from expert calls is fully automated.",
          rewrite: "Confronted entrenched client division heads with raw customer defection evidence, unlocking stalled restructuring."
        },
        {
          status: "auto",
          conf: 90,
          text: "Benchmarked SG&A headcount ratios and operating margins against 15 publicly traded peer companies.",
          onet: "O*NET 13-2051 · Peer financial benchmarking",
          why: "Pulling peer ratios from public filings and visualizing margin gaps is an instant AI workflow.",
          rewrite: "Owned on-the-ground SG&A transformation alongside plant directors, delivering $19M in audited run-rate savings."
        },
        {
          status: "auto",
          conf: 88,
          text: "Drafted project workplans, PMO status trackers, and client RFP proposal narratives.",
          onet: "O*NET 13-1111 · PMO administration",
          why: "Gantt breakdowns, status summaries, and proposal boilerplate require minimal manual drafting.",
          rewrite: "Designed AI-accelerated delivery methodology that cut client engagement timelines in half while raising net margins."
        },
        {
          status: "augment",
          conf: 47,
          text: "Built zero-based supply-chain cost model identifying $32M in freight and SKU rationalization opportunities.",
          onet: "O*NET 13-1111 · Operational modeling",
          why: "Claude speeds up model construction, while stress-testing union, factory, and supplier realities stays human.",
          rewrite: "Co-built SKU rationalization model directly with warehouse leads so 92% of identified savings actually stuck."
        },
        {
          status: "human",
          conf: 14,
          text: "Aligned a deadlocked Fortune 500 CEO, CFO, and regional VPs in person to approve a divisive portfolio divestiture.",
          onet: "Human Moat · Boardroom politics & consensus",
          why: "CEOs hire trusted humans to absorb political heat and forge consensus among competing executives.",
          rewrite: "Aligned a deadlocked Fortune 500 CEO, CFO, and regional VPs in person to approve a divisive portfolio divestiture."
        },
        {
          status: "human",
          conf: 16,
          text: "Embedded full-time on client factory floors across 4 states to drive frontline adoption of lean turnaround ops.",
          onet: "Human Moat · Physical change management",
          why: "Changing how skeptical human teams actually work on a physical floor cannot be shipped via a prompt.",
          rewrite: "Embedded full-time on client factory floors across 4 states to drive frontline adoption of lean turnaround ops."
        }
      ]
    },
    {
      id: "graphic-designer",
      title: "Brand & Graphic Designer",
      shortTitle: "Graphic Designer",
      category: "Creative & Legal",
      candidate: "Nadia Okafor",
      location: "Brooklyn, NY",
      email: "nadia.okafor@atelier.design",
      tenure: "2022 - Present",
      company: "Studio Meridian · Senior Brand Designer",
      salary: "$82k median",
      aeiExposure: 69.5,
      salaryAtRisk: 58,
      verdictTier: "risk",
      verdictStamp: "63% REDACTED",
      verdictLabel: "AT RISK",
      summary: "Stock-style social graphics, banner resizing, basic icons, product background swaps, and template slide decks are heavily automated. Art direction, tactile print/packaging production, and unmistakable brand taste stay valuable.",
      skills: [
        { name: "Social Media Banner Sets", status: "red" },
        { name: "Ad Resize Variants", status: "red" },
        { name: "Photo Background Retouching", status: "red" },
        { name: "Slide Deck Formatting", status: "red" },
        { name: "Creative Direction & Taste", status: "green" },
        { name: "Physical Print & Packaging", status: "green" }
      ],
      bullets: [
        {
          status: "auto",
          conf: 94,
          text: "Designed 60+ monthly Instagram carousels, blog thumbnails, and paid social static banner variations.",
          onet: "O*NET 27-1024 · High-volume marketing graphics",
          why: "Template-driven social carousels and banner variants are generated automatically by multimodal AI pipelines.",
          rewrite: "Directed flagship brand campaign photography and custom typography system that doubled unaided brand recall."
        },
        {
          status: "auto",
          conf: 95,
          text: "Resized and localized display ad sets across 14 aspect ratios and 6 regional languages.",
          onet: "O*NET 27-1024 · Asset resizing & localization",
          why: "Aspect-ratio adaptation, layout reflow, and text localization are fully automated.",
          rewrite: "Built automated brand-safe creative pipeline enabling a 2-person studio to output agency-scale global campaigns."
        },
        {
          status: "auto",
          conf: 92,
          text: "Retouched e-commerce product shots, removed backgrounds, and swapped lifestyle studio backdrops.",
          onet: "O*NET 27-1024 · Routine photo retouching",
          why: "Generative inpainting, lighting harmonization, and studio backdrop swaps happen in one click.",
          rewrite: "Art-directed live physical tabletop shoots with bespoke ceramics and lighting that established an iconic look."
        },
        {
          status: "auto",
          conf: 91,
          text: "Formatted corporate sales pitch decks, one-pagers, and PDF whitepaper layouts.",
          onet: "O*NET 27-1024 · Document layout production",
          why: "Automated layout engines and Claude artifacts assemble polished business decks and PDFs instantaneously.",
          rewrite: "Crafted bespoke Series B investor narrative visual system that helped founders close an oversubscribed $45M round."
        },
        {
          status: "auto",
          conf: 88,
          text: "Created vector icon sets, basic brand illustrations, and email header graphics.",
          onet: "O*NET 27-1013 · Stock-tier illustration",
          why: "Flat vector icons and generic SaaS editorial illustrations are massively commoditized by image models.",
          rewrite: "Commissioned and art-directed signature physical print collages that broke out of homogenized SaaS aesthetics."
        },
        {
          status: "augment",
          conf: 46,
          text: "Developed visual identity guidelines, typography pairings, and color systems for 8 startups.",
          onet: "O*NET 27-1024 · Identity system architecture",
          why: "AI accelerates moodboarding and exploration; deciding what feels fresh rather than derivative requires taste.",
          rewrite: "Rebranded 3 consumer startups from generic lookalikes into category leaders with 2.6x higher retail shelf velocity."
        },
        {
          status: "human",
          conf: 17,
          text: "Directed live studio shoots on-set with photographers, stylists, and founders to capture authentic campaign visuals.",
          onet: "Human Moat · Physical set direction & taste",
          why: "Real physical production, lighting chemistry, and directing live human talent on set remain human.",
          rewrite: "Directed live studio shoots on-set with photographers, stylists, and founders to capture authentic campaign visuals."
        },
        {
          status: "human",
          conf: 15,
          text: "Supervised tactile embossed packaging press checks directly at printing plants to verify Pantone ink & paper stock.",
          onet: "Human Moat · Tactile physical craft & QC",
          why: "Physical material selection, press-check color accuracy, and tactile packaging craft cannot be simulated.",
          rewrite: "Supervised tactile embossed packaging press checks directly at printing plants to verify Pantone ink & paper stock."
        }
      ]
    },
    {
      id: "qa-engineer",
      title: "QA & Test Automation Engineer",
      shortTitle: "QA Engineer",
      category: "Tech & Data",
      candidate: "Kevin Patel",
      location: "Atlanta, GA",
      email: "kevin.patel@qalabs.io",
      tenure: "2022 - Present",
      company: "FinBridge Systems · QA Automation Engineer",
      salary: "$106k median",
      aeiExposure: 86.7,
      salaryAtRisk: 78,
      verdictTier: "cooked",
      verdictStamp: "88% REDACTED",
      verdictLabel: "COOKED",
      summary: "Manual regression checklists, Playwright/Selenium script authoring, bug-ticket writing, and API schema tests are among the most completely automated roles in tech. Surviving QA engineers become AI Reliability & Eval Architects.",
      skills: [
        { name: "Manual Regression Checks", status: "red" },
        { name: "Selenium / Playwright Scripts", status: "red" },
        { name: "Jira Bug Ticket Triage", status: "red" },
        { name: "Postman API Test Suites", status: "red" },
        { name: "AI Eval & Red-Teaming", status: "green" },
        { name: "Release Risk Governance", status: "green" }
      ],
      bullets: [
        {
          status: "auto",
          conf: 96,
          text: "Executed weekly manual regression checklists across 140 web and mobile user flows prior to release.",
          onet: "O*NET 15-1253 · Manual regression testing",
          why: "Computer-use and browser agents click through entire regression suites autonomously on every commit.",
          rewrite: "Built autonomous browser-agent release gates that run 500 end-to-end financial journeys per PR in 4 minutes."
        },
        {
          status: "auto",
          conf: 95,
          text: "Wrote and maintained Playwright and Cypress end-to-end UI automation scripts in TypeScript.",
          onet: "O*NET 15-1253 · E2E test scripting",
          why: "Claude Code writes, self-heals brittle selectors, and maintains Playwright suites end-to-end.",
          rewrite: "Designed adversarial LLM evaluation harness catching silent hallucinations across 12 production AI workflows."
        },
        {
          status: "auto",
          conf: 94,
          text: "Created Postman API test collections validating status codes, JSON payloads, and auth edge cases.",
          onet: "O*NET 15-1253 · API contract validation",
          why: "Automated agents generate exhaustive fuzz and contract tests directly from OpenAPI specs.",
          rewrite: "Architected production shadow-traffic replay system detecting silent payment-ledger drifts before customer impact."
        },
        {
          status: "auto",
          conf: 93,
          text: "Logged reproducible Jira bug reports with screenshots, HAR logs, and severity classifications.",
          onet: "O*NET 15-1253 · Bug reproduction & filing",
          why: "AI observability agents automatically capture stack traces, isolate repro steps, and open fix PRs.",
          rewrite: "Built root-cause reliability telemetry that cut escaped customer-facing SEV-2 defects by 71%."
        },
        {
          status: "auto",
          conf: 91,
          text: "Verified cross-browser layout rendering across Chrome, Safari, Firefox, and iOS viewports.",
          onet: "O*NET 15-1253 · Cross-browser visual QA",
          why: "Vision-enabled CI pipelines flag layout shifts and clipping across all viewports automatically.",
          rewrite: "Owned end-to-end quality SLOs and deployment freeze authority across 6 payments engineering squads."
        },
        {
          status: "auto",
          conf: 92,
          text: "Generated synthetic test data sets and SQL seed scripts for staging environments.",
          onet: "O*NET 15-1253 · Test data generation",
          why: "Synthetic fixture and edge-case database seeding is a single-prompt Claude task.",
          rewrite: "Engineered privacy-compliant production data anonymization pipeline passing external PCI-DSS audit."
        },
        {
          status: "auto",
          conf: 89,
          text: "Compiled pre-release QA sign-off reports and test coverage metrics for sprint reviews.",
          onet: "O*NET 15-1253 · Test coverage reporting",
          why: "Automated CI dashboards publish live coverage and risk deltas without manual reporting.",
          rewrite: "Partnered with VP Eng to transition org from manual QA gates to continuous verified production rollouts."
        },
        {
          status: "human",
          conf: 18,
          text: "Held veto authority on a rushed enterprise banking launch after discovering an undocumented regulatory rounding flaw.",
          onet: "Human Moat · Adversarial judgment & accountability",
          why: "Standing up to executive launch pressure when subtle domain edge cases threaten real customer money stays human.",
          rewrite: "Held veto authority on a rushed enterprise banking launch after discovering an undocumented regulatory rounding flaw."
        }
      ]
    },
    {
      id: "translator",
      title: "Localization & Translator",
      shortTitle: "Translator",
      category: "Creative & Legal",
      candidate: "Sofia Rossi",
      location: "Milan / Remote",
      email: "sofia.rossi@locstudio.eu",
      tenure: "2021 - Present",
      company: "LinguaBridge Global · Senior Localization Specialist",
      salary: "$62k median",
      aeiExposure: 91.4,
      salaryAtRisk: 84,
      verdictTier: "cooked",
      verdictStamp: "88% REDACTED",
      verdictLabel: "COOKED",
      summary: "Text translation, subtitle localization, UI string translation, and glossary checks have the single highest end-to-end automation exposure in the index. Survival requires moving into cultural transcreation, live diplomatic/legal interpreting, or localization QA governance.",
      skills: [
        { name: "Document Translation", status: "red" },
        { name: "App UI String Localization", status: "red" },
        { name: "Video Subtitling & SRTs", status: "red" },
        { name: "Glossary Term Checking", status: "red" },
        { name: "Cultural Transcreation", status: "green" },
        { name: "Live Simultaneous Interpreting", status: "green" }
      ],
      bullets: [
        {
          status: "auto",
          conf: 98,
          text: "Translated 45,000+ words per month of SaaS help docs, legal terms, and manuals across EN, IT, ES, and FR.",
          onet: "O*NET 27-3091 · Document text translation",
          why: "Frontier LLMs translate technical and business prose with near-native fluency in seconds at 1/1000th the cost.",
          rewrite: "Built and audited multi-market AI localization pipelines across 12 languages, cutting time-to-launch by 85% while keeping human brand sign-off."
        },
        {
          status: "auto",
          conf: 97,
          text: "Localized JSON/PO software UI string files and error messages for mobile and web app releases.",
          onet: "O*NET 27-3091 · Software string localization",
          why: "Context-aware Claude GitHub Actions localize UI JSON keys with character-length constraints automatically.",
          rewrite: "Designed cultural market-entry UX audits that prevented offensive idioms and lifted EU checkout conversion 19%."
        },
        {
          status: "auto",
          conf: 96,
          text: "Translated and time-coded SRT subtitles for corporate training videos and YouTube marketing clips.",
          onet: "O*NET 27-3091 · Subtitle translation",
          why: "Speech-to-text + LLM subtitle translation + lip-sync dubbing automates video localization end-to-end.",
          rewrite: "Directed native voice-actor casting and comedic cultural adaptation for flagship global entertainment launches."
        },
        {
          status: "auto",
          conf: 95,
          text: "Maintained bilingual terminology glossaries and translation memory (TM) databases in Crowdin and Phrase.",
          onet: "O*NET 27-3091 · Glossary management",
          why: "Automated prompt glossaries enforce brand terminology consistently across every output.",
          rewrite: "Owned global regulatory compliance review for medical and financial product launches across 9 EU jurisdictions."
        },
        {
          status: "auto",
          conf: 95,
          text: "Proofread and post-edited machine-translated product catalogs across 3,000 e-commerce listings.",
          onet: "O*NET 27-3091 · Routine MTPE",
          why: "Multi-pass LLM self-critique now outperforms baseline human MTPE on routine catalog copy.",
          rewrite: "Created automated LQA benchmark datasets that measure cultural resonance rather than literal word accuracy."
        },
        {
          status: "auto",
          conf: 93,
          text: "Translated weekly internal newsletters, press releases, and customer support macros.",
          onet: "O*NET 27-3091 · Corporate comms translation",
          why: "Internal comms and support macros are translated instantaneously inside Slack and Zendesk.",
          rewrite: "Advised global CMO on regional cultural sensitivities during crisis PR responses in Southern Europe."
        },
        {
          status: "auto",
          conf: 92,
          text: "Performed linguistic QA checks for truncated buttons, date formats, and currency conventions.",
          onet: "O*NET 27-3091 · Linguistic layout QA",
          why: "Automated visual-diff CI checks catch overflow and locale formatting bugs automatically.",
          rewrite: "Led international launch readiness across 6 EMEA markets, coordinating legal, PR, and local influencers."
        },
        {
          status: "human",
          conf: 14,
          text: "Provided live consecutive interpreting during high-stakes cross-border M&A negotiations between Italian and US founders.",
          onet: "Human Moat · Live room nuance & sworn trust",
          why: "Reading subtle cultural tension, saving face, and earning confidential trust in a live boardroom stays human.",
          rewrite: "Provided live consecutive interpreting during high-stakes cross-border M&A negotiations between Italian and US founders."
        }
      ]
    },
    {
      id: "video-editor",
      title: "Video Editor & Motion Producer",
      shortTitle: "Video Editor",
      category: "Creative & Legal",
      candidate: "Tyler Nguyen",
      location: "Los Angeles, CA",
      email: "tyler.nguyen@cutframe.tv",
      tenure: "2022 - Present",
      company: "Kinetic Media House · Senior Video Editor",
      salary: "$79k median",
      aeiExposure: 54.8,
      salaryAtRisk: 41,
      verdictTier: "augment",
      verdictStamp: "50% REDACTED",
      verdictLabel: "AUGMENTED",
      summary: "Silence removal, auto-captions, podcast clipping, rough-cut assembly, and basic B-roll sourcing are automated. Comedic pacing, emotional storytelling, live camera direction, and cultural taste keep top editors in high demand.",
      skills: [
        { name: "Auto-Captions & Subtitles", status: "red" },
        { name: "Podcast Highlight Clips", status: "red" },
        { name: "Silence / Rough-Cut Trims", status: "red" },
        { name: "Stock B-Roll Assembly", status: "red" },
        { name: "Retention Pacing & Taste", status: "green" },
        { name: "On-Set Shoot Direction", status: "green" }
      ],
      bullets: [
        {
          status: "auto",
          conf: 95,
          text: "Added animated captions, lower-thirds, and multilingual subtitles to 80+ monthly short-form clips.",
          onet: "O*NET 27-4032 · Automated subtitling",
          why: "Word-level transcription and kinetic captioning are completely automated in 1 click.",
          rewrite: "Built bespoke visual retention hooks that raised average 3-second hold rate from 41% to 74% across 40M views."
        },
        {
          status: "auto",
          conf: 92,
          text: "Cut 2-hour founder podcasts into 15 vertical TikTok/Reels highlight clips with automatic reframing.",
          onet: "O*NET 27-4032 · Long-to-short clipping",
          why: "AI highlight detectors identify viral soundbites, track faces, and export vertical shorts automatically.",
          rewrite: "Co-developed original documentary mini-series format that drove 3.2M organic YouTube subscribers."
        },
        {
          status: "auto",
          conf: 91,
          text: "Removed dead air, filler words, and audio hum during initial rough-cut interview assembly.",
          onet: "O*NET 27-4032 · Transcript rough-cut cleanup",
          why: "Text-based editors strip filler words, normalize dialogue, and clean studio noise automatically.",
          rewrite: "Cut raw 14-hour documentary footage into a tight 22-minute festival-selected narrative with zero script."
        },
        {
          status: "auto",
          conf: 88,
          text: "Pulled stock B-roll footage and royalty-free background tracks to match voiceover scripts.",
          onet: "O*NET 27-4032 · Stock B-roll matching",
          why: "Semantic B-roll retrieval and generative B-roll replace manual stock-library searching.",
          rewrite: "Directed hybrid live-action + custom VFX launch film that drove $1.8M in Day-1 product sales."
        },
        {
          status: "augment",
          conf: 47,
          text: "Created After Effects motion-graphics explainers and product UI demo animations.",
          onet: "O*NET 27-1014 · Motion graphics production",
          why: "Generative video and scripted motion tools speed up assets; crisp timing and brand polish remain editor-led.",
          rewrite: "Crafted signature launch-film motion language replicated by dozens of competitors across X and YouTube."
        },
        {
          status: "augment",
          conf: 42,
          text: "Color-graded multi-cam commercial footage in DaVinci Resolve and mixed final sound design.",
          onet: "O*NET 27-4032 · Color & finishing craft",
          why: "Auto-match LUTs handle baseline balance, while cinematic mood and bespoke sound design need an artist's ear.",
          rewrite: "Established cinema-grade color and sound finishing signature for 4 flagship creator channels."
        },
        {
          status: "human",
          conf: 16,
          text: "Directed live on-location documentary shoots in 7 countries, coaxing raw unscripted emotion from real subjects.",
          onet: "Human Moat · Physical directing & human presence",
          why: "Being physically in the room with a camera and earning real vulnerability from subjects is irreducibly human.",
          rewrite: "Directed live on-location documentary shoots in 7 countries, coaxing raw unscripted emotion from real subjects."
        },
        {
          status: "human",
          conf: 18,
          text: "Engineered comedic timing and narrative payoffs that pushed average YouTube watch duration past 68%.",
          onet: "Human Moat · Cultural intuition & comedic rhythm",
          why: "Knowing the exact 4-frame pause that makes a joke land or an audience feel chills requires real human taste.",
          rewrite: "Engineered comedic timing and narrative payoffs that pushed average YouTube watch duration past 68%."
        }
      ]
    },
    {
      id: "cybersecurity",
      title: "Cybersecurity Analyst (SOC)",
      shortTitle: "Cybersecurity",
      category: "Tech & Data",
      candidate: "Omar Haddad",
      location: "Reston, VA",
      email: "omar.haddad@secops.net",
      tenure: "2022 - Present",
      company: "SentinelGrid Defense · SOC & Threat Analyst",
      salary: "$132k median",
      aeiExposure: 62.1,
      salaryAtRisk: 46,
      verdictTier: "augment",
      verdictStamp: "50% REDACTED",
      verdictLabel: "AUGMENTED",
      summary: "Tier-1 SIEM alert triage, phishing email analysis, CVE patch summaries, and SOC-2 evidence checklists are heavily automated. Adversarial threat hunting, red-team exploit intuition, and breach command stay human.",
      skills: [
        { name: "Tier-1 SIEM Alert Triage", status: "red" },
        { name: "Phishing Email Analysis", status: "red" },
        { name: "SOC-2 Compliance Checklists", status: "red" },
        { name: "CVE Vulnerability Summaries", status: "red" },
        { name: "Zero-Day Incident Command", status: "green" },
        { name: "Adversarial Red Teaming", status: "green" }
      ],
      bullets: [
        {
          status: "auto",
          conf: 94,
          text: "Triaged 120+ daily Tier-1 SIEM alerts in Splunk and Microsoft Sentinel to filter false positives.",
          onet: "O*NET 15-1212 · Tier-1 alert triage",
          why: "Autonomous SOC AI agents correlate logs, enrich IOCs, and close false positives in seconds.",
          rewrite: "Engineered AI-driven SOC triage playbooks cutting mean-time-to-contain (MTTC) from 52 minutes to 3.5 minutes."
        },
        {
          status: "auto",
          conf: 93,
          text: "Analyzed user-reported phishing emails, extracted headers, and blocked malicious URLs.",
          onet: "O*NET 15-1212 · Routine phishing triage",
          why: "Automated email-header inspection and sandbox detonation resolve routine phishing queues.",
          rewrite: "Neutralized targeted spear-phishing campaign against finance execs by deploying hardware-key FIDO2 auth company-wide."
        },
        {
          status: "auto",
          conf: 91,
          text: "Compiled weekly CVE vulnerability scan digests and Jira patch tickets for infrastructure teams.",
          onet: "O*NET 15-1212 · Vulnerability reporting",
          why: "AI scanners prioritize exploitable CVEs and open verified dependency-bump PRs automatically.",
          rewrite: "Eliminated 84% of critical attack surface by architecting ephemeral zero-trust workloads across AWS."
        },
        {
          status: "auto",
          conf: 92,
          text: "Collected screenshots, access logs, and policy questionnaires for annual SOC-2 Type II and ISO 27001 audits.",
          onet: "O*NET 15-1212 · Compliance evidence collection",
          why: "Continuous compliance agents gather audit evidence and fill vendor security forms automatically.",
          rewrite: "Partnered directly with Fortune 100 CISOs during enterprise diligence to unblock $9.4M in regulated contracts."
        },
        {
          status: "augment",
          conf: 48,
          text: "Wrote Sigma and KQL detection rules to catch lateral movement and credential stuffing anomalies.",
          onet: "O*NET 15-1212 · Detection engineering",
          why: "Claude generates Sigma/KQL syntax rapidly, while anticipating novel attacker tradecraft requires defender judgment.",
          rewrite: "Built behavioral honey-token traps that caught an active supply-chain intrusion within 9 minutes of foothold."
        },
        {
          status: "augment",
          conf: 45,
          text: "Performed web-app penetration tests and source-code security reviews before major product launches.",
          onet: "O*NET 15-1212 · Application security review",
          why: "AI static/dynamic scanners catch standard OWASP bugs; chaining subtle business-logic flaws remains human-led.",
          rewrite: "Chained a multi-step authorization logic flaw missed by automated scanners, preventing $15M in potential wallet theft."
        },
        {
          status: "human",
          conf: 14,
          text: "Commanded 72-hour ransomware containment war room alongside FBI cyber liaisons, external forensics, and Board.",
          onet: "Human Moat · Live breach command & legal liability",
          why: "Real-time crisis leadership under active nation-state or ransomware attack requires accountable human command.",
          rewrite: "Commanded 72-hour ransomware containment war room alongside FBI cyber liaisons, external forensics, and Board."
        },
        {
          status: "human",
          conf: 16,
          text: "Conducted physical red-team social-engineering audits across 6 secure data-center facilities.",
          onet: "Human Moat · Physical security testing",
          why: "Testing physical tailgating, badge cloning, and live human guard response cannot be done in software.",
          rewrite: "Conducted physical red-team social-engineering audits across 6 secure data-center facilities."
        }
      ]
    },
    {
      id: "teacher",
      title: "High School / College Educator",
      shortTitle: "Educator",
      category: "Physical & Clinical",
      candidate: "Rachel Carter, M.Ed.",
      location: "Minneapolis, MN",
      email: "r.carter@academy.edu",
      tenure: "2020 - Present",
      company: "Northfield Prep Academy · Lead STEM & Humanities Instructor",
      salary: "$68k median",
      aeiExposure: 43.2,
      salaryAtRisk: 29,
      verdictTier: "augment",
      verdictStamp: "38% REDACTED",
      verdictLabel: "AUGMENTED",
      summary: "Lesson worksheets, quiz generation, rubric grading, and parent newsletter drafting are rapidly automated (actually freeing hours for teachers!). Live classroom energy, adolescent mentorship, and physical lab coaching remain deeply human.",
      skills: [
        { name: "Worksheet & Quiz Creation", status: "red" },
        { name: "Standard Essay Rubric Grading", status: "red" },
        { name: "Parent Update Newsletters", status: "red" },
        { name: "Live Classroom Presence", status: "green" },
        { name: "Student Mentorship", status: "green" },
        { name: "Hands-On Lab Coaching", status: "green" }
      ],
      bullets: [
        {
          status: "auto",
          conf: 93,
          text: "Created daily lesson worksheets, multiple-choice quizzes, and differentiated reading packets for 130 students.",
          onet: "O*NET 25-2031 · Instructional worksheet authoring",
          why: "Claude generates standards-aligned lesson plans, tiered worksheets, and practice quizzes in seconds.",
          rewrite: "Used AI-generated adaptive drills to save 9 hrs/week, reinvesting that time into live 1-on-1 oral mastery exams."
        },
        {
          status: "auto",
          conf: 89,
          text: "Graded weekly homework sets and first-draft essays against standardized 5-point writing rubrics.",
          onet: "O*NET 25-2031 · Routine rubric grading",
          why: "Automated rubric feedback highlights thesis, citation, and grammar gaps instantaneously.",
          rewrite: "Replaced take-home essays with live Socratic seminars and whiteboard defenses that raised AP pass rates to 94%."
        },
        {
          status: "auto",
          conf: 91,
          text: "Drafted bi-weekly parent newsletters, syllabus schedules, and administrative attendance summaries.",
          onet: "O*NET 25-2031 · Administrative parent comms",
          why: "Routine class updates and scheduling notices are automated via school AI assistants.",
          rewrite: "Built high-trust parent advisory circles that raised family conference turnout from 48% to 91%."
        },
        {
          status: "augment",
          conf: 44,
          text: "Designed interdisciplinary project-based curriculum integrating real-world robotics and data ethics.",
          onet: "O*NET 25-2031 · Curriculum innovation",
          why: "AI co-designs unit materials, while calibrating challenge to your actual room's personality stays human.",
          rewrite: "Launched student-built robotics & AI ethics capstone adopted across 14 district high schools."
        },
        {
          status: "augment",
          conf: 41,
          text: "Tracked individual learning gaps across quarterly standardized assessments to tailor intervention plans.",
          onet: "O*NET 25-2031 · Diagnostic learning plans",
          why: "Software pinpoints skill gaps, while motivating a discouraged teenager to try again takes human heart.",
          rewrite: "Lifted bottom-quartile math proficiency by 31 points through daily live small-group coaching."
        },
        {
          status: "human",
          conf: 11,
          text: "Led energetic live in-person Socratic seminars, managing 30 teenagers' attention, debate, and classroom culture.",
          onet: "Human Moat · Live human leadership & room energy",
          why: "Commanding a live classroom of 30 teenagers and sparking genuine intellectual curiosity is pure human presence.",
          rewrite: "Led energetic live in-person Socratic seminars, managing 30 teenagers' attention, debate, and classroom culture."
        },
        {
          status: "human",
          conf: 9,
          text: "Mentored at-risk students through family crises and college applications, maintaining a 99% graduation rate.",
          onet: "Human Moat · Emotional mentorship & care",
          why: "A trusted human adult who notices a struggling kid and refuses to give up on them cannot be replaced.",
          rewrite: "Mentored at-risk students through family crises and college applications, maintaining a 99% graduation rate."
        },
        {
          status: "human",
          conf: 12,
          text: "Supervised hands-on chemistry and physics lab experiments, coaching safe physical equipment technique.",
          onet: "Human Moat · Physical lab supervision & safety",
          why: "Hands-on physical lab safety and real-time bench coaching require a human physically present.",
          rewrite: "Supervised hands-on chemistry and physics lab experiments, coaching safe physical equipment technique."
        }
      ]
    },
    {
      id: "journalist",
      title: "Tech & Business Journalist",
      shortTitle: "Journalist",
      category: "Creative & Legal",
      candidate: "Samira Al-Mansoor",
      location: "Washington, D.C.",
      email: "samira@presswire.org",
      tenure: "2021 - Present",
      company: "The Capital Dispatch · Senior Tech Reporter",
      salary: "$74k median",
      aeiExposure: 70.8,
      salaryAtRisk: 62,
      verdictTier: "risk",
      verdictStamp: "63% REDACTED",
      verdictLabel: "AT RISK",
      summary: "Press-release rewrites, earnings recaps, aggregator roundups, and SEO explainers are heavily automated. Whistleblower source cultivation, boots-on-the-ground reporting, and FOIA accountability journalism remain irreducibly human.",
      skills: [
        { name: "Press Release Rewrites", status: "red" },
        { name: "Earnings & Funding Recaps", status: "red" },
        { name: "News Aggregation Roundups", status: "red" },
        { name: "Transcript Summarization", status: "red" },
        { name: "Confidential Source Networks", status: "green" },
        { name: "On-The-Ground Investigations", status: "green" }
      ],
      bullets: [
        {
          status: "auto",
          conf: 96,
          text: "Wrote daily breaking-news briefs summarizing startup funding announcements and corporate press releases.",
          onet: "O*NET 27-3023 · Routine wire & PR rewrites",
          why: "Turning funding announcements and PR wires into clean 400-word news briefs is fully automated.",
          rewrite: "Broke 14 exclusive Silicon Valley boardroom scoops months before official PR announcements."
        },
        {
          status: "auto",
          conf: 95,
          text: "Covered quarterly Big Tech earnings calls, compiling revenue beats, misses, and executive quote recaps.",
          onet: "O*NET 27-3023 · Earnings recap journalism",
          why: "Live audio-to-article pipelines publish accurate earnings recaps within 60 seconds of the call.",
          rewrite: "Exposed hidden cloud-credit circular revenue deals buried in footnotes, triggering a federal regulatory inquiry."
        },
        {
          status: "auto",
          conf: 93,
          text: "Produced daily morning newsletter roundups aggregating top 10 industry headlines and X threads.",
          onet: "O*NET 27-3023 · News aggregation digests",
          why: "Automated news curation agents synthesize daily vertical briefings at zero marginal cost.",
          rewrite: "Built a 140,000-reader voice-driven column where subscribers pay specifically for original analysis and insider leaks."
        },
        {
          status: "auto",
          conf: 91,
          text: "Wrote SEO evergreen explainer articles covering consumer tech launches and policy acronyms.",
          onet: "O*NET 27-3023 · Evergreen explainers",
          why: "Static explainer articles are directly answered by AI search and generated instantaneously.",
          rewrite: "Led 6-month data investigation into algorithmic rent pricing using scraped court eviction records."
        },
        {
          status: "auto",
          conf: 92,
          text: "Transcribed hours of congressional hearings and compiled fact-check reference sheets.",
          onet: "O*NET 27-3023 · Hearing transcription & notes",
          why: "Real-time diarized transcription and claim lookup are completely automated by Claude.",
          rewrite: "Cornered agency officials in Capitol hallways with leaked memos, forcing on-the-record policy reversals."
        },
        {
          status: "augment",
          conf: 44,
          text: "Analyzed leaked 10,000-page corporate FOIA document dumps to trace lobbying influence networks.",
          onet: "O*NET 27-3023 · Investigative document mining",
          why: "Claude sifts 10,000 pages in minutes, while knowing which hidden connection is legally publishable and explosive stays human.",
          rewrite: "Paired AI document-dump mining with 50 human verification interviews to publish a Pulitzer-finalist series."
        },
        {
          status: "human",
          conf: 10,
          text: "Cultivated confidential whistleblower sources over coffee for 9 months to break an exclusive Fortune 100 fraud expose.",
          onet: "Human Moat · Whistleblower trust & courage",
          why: "A whistleblower risking prison or their career will only leak to a flesh-and-blood journalist they trust with their life.",
          rewrite: "Cultivated confidential whistleblower sources over coffee for 9 months to break an exclusive Fortune 100 fraud expose."
        },
        {
          status: "human",
          conf: 12,
          text: "Reported live on the ground from strike picket lines and semiconductor factory towns across the Midwest.",
          onet: "Human Moat · Physical eyewitness reporting",
          why: "Being physically on scene, witnessing details nobody recorded, and talking face-to-face cannot be automated.",
          rewrite: "Reported live on the ground from strike picket lines and semiconductor factory towns across the Midwest."
        }
      ]
    },
    {
      id: "paralegal",
      title: "Litigation Paralegal",
      shortTitle: "Paralegal",
      category: "Creative & Legal",
      candidate: "Grace Alvarez",
      location: "Los Angeles, CA",
      email: "g.alvarez@litigationops.us",
      tenure: "2022 - Present",
      company: "Vanguard Trial Counsel · Senior Litigation Paralegal",
      salary: "$71k median",
      aeiExposure: 81.5,
      salaryAtRisk: 73,
      verdictTier: "cooked",
      verdictStamp: "75% REDACTED",
      verdictLabel: "COOKED",
      summary: "Bates indexing, privilege logs, exhibit chronologies, citation Bluebooking, and routine discovery review are heavily automated by legal AI. Live courtroom war-room logistics and empathetic client witness prep survive.",
      skills: [
        { name: "Discovery Document Tagging", status: "red" },
        { name: "Privilege Log Tables", status: "red" },
        { name: "Bluebook Cite-Checking", status: "red" },
        { name: "Fact Chronology Timelines", status: "red" },
        { name: "Live Trial War-Room Ops", status: "green" },
        { name: "Witness Logistics & Care", status: "green" }
      ],
      bullets: [
        {
          status: "auto",
          conf: 95,
          text: "Reviewed and tagged 12,000+ e-discovery emails in Relativity for responsiveness and attorney-client privilege.",
          onet: "O*NET 23-2011 · E-discovery document coding",
          why: "AI legal review engines classify responsiveness and privilege across tens of thousands of documents in minutes.",
          rewrite: "Supervised AI-assisted Relativity review workflows across 1.2M records, cutting client e-discovery spend by 64%."
        },
        {
          status: "auto",
          conf: 94,
          text: "Drafted privilege logs, Bates-numbered exhibit lists, and chronological medical/fact summaries.",
          onet: "O*NET 23-2011 · Chronology & privilege logs",
          why: "Automated extraction pipelines build cited chronologies and Bates tables directly from PDFs.",
          rewrite: "Built high-impact visual trial timelines used in closing arguments to win a $14M jury verdict."
        },
        {
          status: "auto",
          conf: 96,
          text: "Shepardized case citations and verified Bluebook formatting across appellate briefs and motions.",
          onet: "O*NET 23-2011 · Cite-checking & Bluebooking",
          why: "Automated citation verification checks Shepard status, pinpoint pages, and Bluebook rules instantaneously.",
          rewrite: "Owned quality-assurance verification protocols catching opposing counsel's hallucinated AI citations in open court."
        },
        {
          status: "auto",
          conf: 92,
          text: "Drafted routine interrogatories, subpoenas, notice of deposition templates, and court cover sheets.",
          onet: "O*NET 23-2011 · Standard litigation forms",
          why: "Jurisdiction-aware legal document automation drafts routine pleadings and subpoenas in seconds.",
          rewrite: "Standardized multi-state litigation filing playbooks across 40 active dockets with zero missed statutory deadlines."
        },
        {
          status: "auto",
          conf: 91,
          text: "Summarized multi-day deposition transcripts and extracted contradictory witness statements.",
          onet: "O*NET 23-2011 · Deposition digesting",
          why: "Long-context Claude cross-examines 800-page transcripts for inconsistencies in under a minute.",
          rewrite: "Operated live impeachment video-clip playback in court during cross-examination of hostile expert witnesses."
        },
        {
          status: "auto",
          conf: 90,
          text: "Tracked court filing deadlines, PACER docket alerts, and opposing counsel correspondence.",
          onet: "O*NET 23-2011 · Docket calendaring",
          why: "Automated PACER scrapers sync statutory deadlines straight into firm calendars.",
          rewrite: "Coordinated emergency TRO filings with court clerks across 3 federal districts inside a 6-hour window."
        },
        {
          status: "augment",
          conf: 43,
          text: "Assembled jury-selection background binders and voir dire questionnaires for lead trial attorneys.",
          onet: "O*NET 23-2011 · Trial prep research",
          why: "AI aggregates public background data, while reading real juror body language in the courtroom stays human.",
          rewrite: "Co-managed live courtroom jury observation desk during 3-week federal commercial trial."
        },
        {
          status: "human",
          conf: 13,
          text: "Managed live courtroom trial war room, keeping nervous lay witnesses calm, prepped, and physically on time for testimony.",
          onet: "Human Moat · Live courtroom presence & human care",
          why: "Calming a terrified witness in the courthouse hallway and running physical trial-day logistics is 100% human.",
          rewrite: "Managed live courtroom trial war room, keeping nervous lay witnesses calm, prepped, and physically on time for testimony."
        }
      ]
    },
    {
      id: "nurse",
      title: "Registered Nurse (ICU / ER)",
      shortTitle: "Registered Nurse",
      category: "Physical & Clinical",
      candidate: "Hannah Kim, BSN, RN",
      location: "Seattle, WA",
      email: "hannah.kim.rn@healthnet.org",
      tenure: "2021 - Present",
      company: "Pacific Northwest Medical Center · Critical Care ICU RN",
      salary: "$98k median",
      aeiExposure: 19.4,
      salaryAtRisk: 11,
      verdictTier: "proof",
      verdictStamp: "13% REDACTED",
      verdictLabel: "AI-PROOF",
      summary: "Physical bedside clinical care, IV/airway procedures, rapid triage intuition, and comforting grieving families sit at the absolute bottom of Anthropic automation exposure. AI only automates the paperwork nurses hate.",
      skills: [
        { name: "EHR Shift Charting Notes", status: "red" },
        { name: "Bedside ICU Trauma Care", status: "green" },
        { name: "IV / Central Line Procedures", status: "green" },
        { name: "Code Blue Resuscitation", status: "green" },
        { name: "Family Crisis Compassion", status: "green" },
        { name: "Physical Assessment", status: "green" }
      ],
      bullets: [
        {
          status: "auto",
          conf: 87,
          text: "Typed shift handoff charting summaries, discharge instruction packets, and insurance pre-auth notes into Epic EHR.",
          onet: "O*NET 29-1141 · Administrative EHR charting",
          why: "Ambient clinical AI scribes draft Epic shift notes and discharge paperwork automatically, giving hours back to patients.",
          rewrite: "Piloted ambient AI charting workflow across a 28-bed ICU unit, cutting nurse documentation time by 90 mins/shift."
        },
        {
          status: "augment",
          conf: 36,
          text: "Monitored multi-parameter telemetry waveforms and titrated vasopressor drips per physician protocols.",
          onet: "O*NET 29-1141 · Critical telemetry monitoring",
          why: "AI sepsis alerts assist early warning, while bedside physical assessment and live drip titration require a licensed RN.",
          rewrite: "Combined AI sepsis early-warning alerts with rapid bedside intervention to lower ICU mortality by 14%."
        },
        {
          status: "augment",
          conf: 34,
          text: "Coordinated multidisciplinary discharge plans across pharmacy, physical therapy, and home-health teams.",
          onet: "O*NET 29-1141 · Care coordination",
          why: "Software streamlines scheduling, while advocating for vulnerable patients with insurers and families stays human.",
          rewrite: "Led complex ICU-to-home transitions for ventilator patients, cutting 30-day readmissions by 23%."
        },
        {
          status: "human",
          conf: 6,
          text: "Started difficult ultrasound-guided peripheral IVs, drew arterial blood gases, and managed central-line dressings.",
          onet: "Human Moat · Skilled physical clinical dexterity",
          why: "Fine-motor physical procedures on living, moving, distressed human patients are 100% immune to software automation.",
          rewrite: "Started difficult ultrasound-guided peripheral IVs, drew arterial blood gases, and managed central-line dressings."
        },
        {
          status: "human",
          conf: 5,
          text: "Responded to 40+ live Code Blue cardiac arrests, executing CPR compressions, defibrillation, and rapid airway prep.",
          onet: "Human Moat · Physical emergency resuscitation",
          why: "Hands-on resuscitation in a chaotic trauma bay requires immediate physical presence and calm execution.",
          rewrite: "Responded to 40+ live Code Blue cardiac arrests, executing CPR compressions, defibrillation, and rapid airway prep."
        },
        {
          status: "human",
          conf: 7,
          text: "Detected subtle physical deterioration (skin mottling, silent distress) before monitor alarms triggered, saving 6 lives.",
          onet: "Human Moat · Embodied clinical intuition",
          why: "Physical touch, smell, eye contact, and bedside clinical instinct spot danger sensors miss.",
          rewrite: "Detected subtle physical deterioration (skin mottling, silent distress) before monitor alarms triggered, saving 6 lives."
        },
        {
          status: "human",
          conf: 4,
          text: "Held hands with terrified patients and guided grieving families through end-of-life comfort care decisions.",
          onet: "Human Moat · Irreplaceable human presence",
          why: "No human being wants a screen at the bedside during their hardest night on earth.",
          rewrite: "Held hands with terrified patients and guided grieving families through end-of-life comfort care decisions."
        },
        {
          status: "human",
          conf: 8,
          text: "Precepted 9 newly licensed nurses directly on the ICU floor through high-acuity trauma rotations.",
          onet: "Human Moat · Hands-on clinical apprenticeship",
          why: "Teaching physical clinical procedures side-by-side at the bedside remains strictly human.",
          rewrite: "Precepted 9 newly licensed nurses directly on the ICU floor through high-acuity trauma rotations."
        }
      ]
    },
    {
      id: "electrician",
      title: "Master Commercial Electrician",
      shortTitle: "Master Electrician",
      category: "Physical & Clinical",
      candidate: "Carlos Mendoza",
      location: "Phoenix, AZ",
      email: "carlos@voltgrid-electric.com",
      tenure: "2019 - Present",
      company: "Sunbelt Power & Data Centers · Master Electrician",
      salary: "$114k median",
      aeiExposure: 11.2,
      salaryAtRisk: 6,
      verdictTier: "proof",
      verdictStamp: "13% REDACTED",
      verdictLabel: "AI-PROOF",
      summary: "Skilled physical trades have near-zero task exposure in Anthropic's Economic Index and are actually booming FROM the AI data-center buildout. Only basic PDF bid-estimate typing gets automated.",
      skills: [
        { name: "PDF Estimate Formatting", status: "red" },
        { name: "480V Switchgear Install", status: "green" },
        { name: "Data Center UPS Wiring", status: "green" },
        { name: "Live Fault Diagnostics", status: "green" },
        { name: "NEC Code Inspections", status: "green" },
        { name: "Apprentice Crew Leadership", status: "green" }
      ],
      bullets: [
        {
          status: "auto",
          conf: 84,
          text: "Typed up routine customer material quotes, permit cover sheets, and invoice emails after site walk-throughs.",
          onet: "O*NET 47-2111 · Office bid & invoice admin",
          why: "Voice-to-quote AI apps turn a 30-second truck voice memo into a formatted PDF estimate and invoice automatically.",
          rewrite: "Automated job-site quoting and parts ordering from voice memos, reclaiming 6 hrs/week for high-margin data center bids."
        },
        {
          status: "augment",
          conf: 29,
          text: "Cross-checked complex multi-story blueprint specs against updated 2026 NEC electrical code requirements.",
          onet: "O*NET 47-2111 · Blueprint & code verification",
          why: "Claude retrieves NEC code subsections fast; verifying what actually sits behind an old concrete wall stays human.",
          rewrite: "Used AI code-lookup on-site to catch 11 architect panel-load errors before concrete pour, saving $180k in rework."
        },
        {
          status: "human",
          conf: 4,
          text: "Wired and commissioned 480V three-phase switchgear and backup UPS racks inside a 60MW hyperscale AI data center.",
          onet: "Human Moat · High-voltage physical installation",
          why: "AI literally cannot run without Master Electricians wiring the power substations and server halls.",
          rewrite: "Wired and commissioned 480V three-phase switchgear and backup UPS racks inside a 60MW hyperscale AI data center."
        },
        {
          status: "human",
          conf: 5,
          text: "Bent, threaded, and mounted 4,000+ feet of rigid EMT conduit through cramped overhead industrial ceilings.",
          onet: "Human Moat · Unstructured physical dexterity",
          why: "Navigating unpredictable cramped mechanical ceilings with heavy conduit is decades away from robotics.",
          rewrite: "Bent, threaded, and mounted 4,000+ feet of rigid EMT conduit through cramped overhead industrial ceilings."
        },
        {
          status: "human",
          conf: 6,
          text: "Diagnosed intermittent arc-fault and ground-loop failures inside 40-year-old hospital panels using thermal imaging.",
          onet: "Human Moat · Physical troubleshooting under hazard",
          why: "Tracing undocumented legacy wiring inside live hazardous enclosures requires physical mastery.",
          rewrite: "Diagnosed intermittent arc-fault and ground-loop failures inside 40-year-old hospital panels using thermal imaging."
        },
        {
          status: "human",
          conf: 5,
          text: "Passed 100% of municipal electrical inspections on first walk-through across 22 commercial buildouts.",
          onet: "Human Moat · Licensed physical sign-off",
          why: "Master license liability and physical on-site inspector sign-off remain strictly human.",
          rewrite: "Passed 100% of municipal electrical inspections on first walk-through across 22 commercial buildouts."
        },
        {
          status: "human",
          conf: 7,
          text: "Led a 12-person journeyman and apprentice field crew on a zero-injury 14-month hospital wing expansion.",
          onet: "Human Moat · Field crew leadership & safety",
          why: "Enforcing live high-voltage lockout/tagout safety across a physical job site is deeply human.",
          rewrite: "Led a 12-person journeyman and apprentice field crew on a zero-injury 14-month hospital wing expansion."
        },
        {
          status: "human",
          conf: 5,
          text: "Responded to 2 AM storm power emergencies to restore backup generator transfer switches for cold-storage facilities.",
          onet: "Human Moat · Emergency physical field ops",
          why: "Showing up in pouring rain at 2 AM with insulated tools to restore power cannot be digitized.",
          rewrite: "Responded to 2 AM storm power emergencies to restore backup generator transfer switches for cold-storage facilities."
        }
      ]
    },
    {
      id: "doctor",
      title: "Emergency Medicine Physician",
      shortTitle: "ER Doctor",
      category: "Physical & Clinical",
      candidate: "Dr. Claire Vance, MD",
      location: "Boston, MA",
      email: "c.vance.md@metrohospital.org",
      tenure: "2020 - Present",
      company: "Metro General Trauma Center · Attending ER Physician",
      salary: "$345k median",
      aeiExposure: 29.6,
      salaryAtRisk: 16,
      verdictTier: "proof",
      verdictStamp: "25% REDACTED",
      verdictLabel: "AI-PROOF",
      summary: "Clinical charting, prior authorizations, and literature lookup are rapidly automated (relieving physician burnout). Physical trauma procedures, high-stakes diagnostic accountability, and life-or-death human counseling stay firmly AI-proof.",
      skills: [
        { name: "SOAP Clinical Charting", status: "red" },
        { name: "Insurance Prior Auths", status: "red" },
        { name: "Intubation & Chest Tubes", status: "green" },
        { name: "Trauma Bay Command", status: "green" },
        { name: "Diagnostic Accountability", status: "green" },
        { name: "End-of-Life Family Counsel", status: "green" }
      ],
      bullets: [
        {
          status: "auto",
          conf: 91,
          text: "Dictated and formatted 35+ daily SOAP notes, ICD-10 billing codes, and discharge summaries in Epic.",
          onet: "O*NET 29-1214 · Clinical note & billing coding",
          why: "Ambient medical AI generates accurate SOAP notes and ICD-10 codes directly from patient conversations.",
          rewrite: "Adopted ambient clinical scribing to cut post-shift pajama-time charting by 82% while keeping 100% physician attestation."
        },
        {
          status: "auto",
          conf: 90,
          text: "Drafted insurance prior-authorization appeal letters citing clinical trial guidelines for denied scans.",
          onet: "O*NET 29-1214 · Prior authorization paperwork",
          why: "AI automates evidence-backed payer appeals against insurance denial templates in seconds.",
          rewrite: "Deployed automated clinical-appeal workflows raising urgent MRI approval rates from 61% to 93%."
        },
        {
          status: "augment",
          conf: 44,
          text: "Synthesized differential diagnoses across complex multi-organ presentations using lab panels and CT reads.",
          onet: "O*NET 29-1214 · Differential diagnosis synthesis",
          why: "Claude excels as a second-opinion diagnostic checklist, while physical exams and final medical liability belong to the MD.",
          rewrite: "Integrated AI differential-diagnosis checklists into trauma rounds, catching 3 rare aortic dissections early."
        },
        {
          status: "augment",
          conf: 38,
          text: "Reviewed latest peer-reviewed emergency toxicology guidelines during unusual overdose presentations.",
          onet: "O*NET 29-1214 · Clinical literature lookup",
          why: "Instant cited guideline retrieval speeds decisions; adapting treatment to an unstable body in front of you stays human.",
          rewrite: "Updated hospital-wide fentanyl and novel-synthetic overdose protocols with zero preventable mortality."
        },
        {
          status: "human",
          conf: 6,
          text: "Performed emergency endotracheal intubations, chest-tube thoracostomies, and bedside FAST trauma ultrasounds.",
          onet: "Human Moat · Life-saving physical procedures",
          why: "Hands-on invasive emergency procedures on bleeding, unstable patients cannot be automated.",
          rewrite: "Performed emergency endotracheal intubations, chest-tube thoracostomies, and bedside FAST trauma ultrasounds."
        },
        {
          status: "human",
          conf: 7,
          text: "Led Level-1 trauma resuscitation bay during mass-casualty highway pileup, directing 14 nurses, surgeons, and medics.",
          onet: "Human Moat · Physical crisis command",
          why: "Directing a chaotic multi-disciplinary trauma room under split-second life-or-death stakes is pure human leadership.",
          rewrite: "Led Level-1 trauma resuscitation bay during mass-casualty highway pileup, directing 14 nurses, surgeons, and medics."
        },
        {
          status: "human",
          conf: 5,
          text: "Delivered devastating unexpected loss news face-to-face to families with compassion and clinical clarity.",
          onet: "Human Moat · Sacred human empathy",
          why: "Human mortality, grief, and moral responsibility remain permanently human.",
          rewrite: "Delivered devastating unexpected loss news face-to-face to families with compassion and clinical clarity."
        },
        {
          status: "human",
          conf: 9,
          text: "Carried final attending medical-legal sign-off and supervised 18 emergency medicine residents on overnight shifts.",
          onet: "Human Moat · Licensed attending accountability",
          why: "Medical licensure and direct bedside supervision of trainees remain human-bound.",
          rewrite: "Carried final attending medical-legal sign-off and supervised 18 emergency medicine residents on overnight shifts."
        }
      ]
    },
    {
      id: "data-scientist",
      title: "Data Scientist / ML Engineer",
      shortTitle: "Data Scientist",
      category: "Tech & Data",
      candidate: "Lucas Meyer",
      location: "San Francisco, CA",
      email: "lucas.meyer@mlcraft.ai",
      tenure: "2023 - Present",
      company: "Helios Commerce AI · Senior Data Scientist",
      salary: "$178k median",
      aeiExposure: 69.8,
      salaryAtRisk: 52,
      verdictTier: "risk",
      verdictStamp: "63% REDACTED",
      verdictLabel: "AT RISK",
      summary: "Exploratory notebooks, standard XGBoost/scikit-learn scripts, feature-cleaning pipelines, and model summary decks are rapidly automated by Claude. Problem formulation, proprietary data acquisition, and production eval design survive.",
      skills: [
        { name: "Jupyter EDA Notebooks", status: "red" },
        { name: "Standard XGBoost Scripts", status: "red" },
        { name: "SQL Feature Pipelines", status: "red" },
        { name: "Model Metrics Slide Decks", status: "red" },
        { name: "Proprietary Data Flywheels", status: "green" },
        { name: "Online Eval & Causal Inference", status: "green" }
      ],
      bullets: [
        {
          status: "auto",
          conf: 93,
          text: "Performed exploratory data analysis (EDA), missing-value imputation, and correlation plots in Jupyter notebooks.",
          onet: "O*NET 15-2051 · Exploratory notebook scripting",
          why: "Claude Code runs end-to-end EDA, plots distributions, and flags schema anomalies automatically.",
          rewrite: "Uncovered systemic label leakage in fraud training data that had silently cost $3.8M in false declines."
        },
        {
          status: "auto",
          conf: 91,
          text: "Trained baseline scikit-learn, LightGBM, and XGBoost churn classifiers with grid-search hyperparameter tuning.",
          onet: "O*NET 15-2051 · Tabular baseline modeling",
          why: "Baseline tabular model training, cross-validation, and feature importance sweeps are automated.",
          rewrite: "Architected real-time bidding & ranking flywheel adding $18M incremental GMV verified via geo-holdouts."
        },
        {
          status: "auto",
          conf: 92,
          text: "Wrote Airflow DAGs and dbt SQL transformations to materialize daily feature store tables.",
          onet: "O*NET 15-2051 · Routine ETL feature scripts",
          why: "Standard dbt models and Airflow boilerplate are routinely authored by coding agents.",
          rewrite: "Cut inference latency from 420ms to 28ms at 25k QPS while shrinking GPU cluster costs by $610k/yr."
        },
        {
          status: "auto",
          conf: 90,
          text: "Built evaluation notebooks calculating ROC-AUC, precision-recall curves, and confusion matrices.",
          onet: "O*NET 15-2051 · Offline metric reporting",
          why: "Offline metric computation and chart generation take seconds with Claude.",
          rewrite: "Designed business-aligned online evaluation rubrics connecting model accuracy directly to net retention dollars."
        },
        {
          status: "auto",
          conf: 88,
          text: "Summarized recent arXiv machine learning papers and drafted internal tech-talk decks for the team.",
          onet: "O*NET 15-2051 · Literature synthesis",
          why: "Paper summarization, math walkthroughs, and prototype reproductions are core Claude tasks.",
          rewrite: "Shipped custom post-trained domain model that beat frontier APIs by 19% at 1/12th serving cost."
        },
        {
          status: "augment",
          conf: 47,
          text: "Designed multi-armed bandit experiments to optimize homepage ranking recommendations.",
          onet: "O*NET 15-2051 · Online experimentation",
          why: "AI writes bandit code, while guarding against short-term clickbait degradation takes product judgment.",
          rewrite: "Balanced short-term conversion with 90-day user trust in ranking objective, lifting repeat orders 14%."
        },
        {
          status: "human",
          conf: 16,
          text: "Negotiated exclusive proprietary data-sharing agreements with 5 hospital networks to create an uncopyable training moat.",
          onet: "Human Moat · Proprietary data dealmaking",
          why: "Model weights commoditize; securing exclusive human-negotiated proprietary datasets creates lasting value.",
          rewrite: "Negotiated exclusive proprietary data-sharing agreements with 5 hospital networks to create an uncopyable training moat."
        },
        {
          status: "human",
          conf: 18,
          text: "Convinced skeptical Risk & Legal boards to deploy automated credit underwriting with human-audited fairness guardrails.",
          onet: "Human Moat · Executive & regulatory trust",
          why: "Owning regulatory, ethical, and P&L accountability before a skeptical board remains human.",
          rewrite: "Convinced skeptical Risk & Legal boards to deploy automated credit underwriting with human-audited fairness guardrails."
        }
      ]
    },
    {
      id: "social-media",
      title: "Social Media Manager",
      shortTitle: "Social Media",
      category: "Creative & Legal",
      candidate: "Zoe Martinez",
      location: "Miami, FL",
      email: "zoe.martinez@viralsocial.co",
      tenure: "2022 - Present",
      company: "PulseWave Consumer · Social Media Manager",
      salary: "$66k median",
      aeiExposure: 76.4,
      salaryAtRisk: 65,
      verdictTier: "cooked",
      verdictStamp: "75% REDACTED",
      verdictLabel: "COOKED",
      summary: "Content calendars, hashtag packs, generic captions, basic community replies, and monthly engagement decks are heavily automated. Real internet taste, live cultural stunts, and on-camera charisma survive.",
      skills: [
        { name: "Monthly Content Calendars", status: "red" },
        { name: "Caption & Hashtag Packs", status: "red" },
        { name: "Sprout Engagement Reports", status: "red" },
        { name: "Routine Comment Replies", status: "red" },
        { name: "Cultural Meme Taste", status: "green" },
        { name: "Live Event / Creator Collabs", status: "green" }
      ],
      bullets: [
        {
          status: "auto",
          conf: 95,
          text: "Planned and scheduled 30+ monthly Instagram, LinkedIn, and X posts using Hootsuite and Notion calendars.",
          onet: "O*NET 27-3031 · Calendar scheduling & drafting",
          why: "Calendar-filler brand posts and scheduling workflows are completely automated.",
          rewrite: "Scrapped corporate posting calendars for real-time cultural reactions that grew organic reach 11x in 6 months."
        },
        {
          status: "auto",
          conf: 94,
          text: "Wrote brand captions, hashtag sets, and promotional announcement copy for weekly product drops.",
          onet: "O*NET 27-3043 · Routine social captions",
          why: "Generic social copy and hashtag optimization are single-prompt tasks.",
          rewrite: "Authored viral founder-voice X threads that generated 22M impressions and $1.1M in direct attributed revenue."
        },
        {
          status: "auto",
          conf: 93,
          text: "Compiled monthly follower growth, impression, and engagement-rate PowerPoint reports from Sprout Social.",
          onet: "O*NET 13-1161 · Social analytics reporting",
          why: "Automated social dashboards summarize engagement trends without human slide building.",
          rewrite: "Tied social attention directly to checkout attribution codes, proving 4.8x ROI to unlock $600k creator budget."
        },
        {
          status: "auto",
          conf: 91,
          text: "Monitored comments and DMs to reply to basic product questions, store hours, and shipping links.",
          onet: "O*NET 43-4051 · Routine DM & comment replies",
          why: "AI social inbox agents answer standard product/shipping DMs instantaneously 24/7.",
          rewrite: "Turned high-profile celebrity replies into live brand moments picked up by 12 major pop-culture outlets."
        },
        {
          status: "auto",
          conf: 90,
          text: "Repurposed long-form blog posts and webinar transcripts into 10-tweet X threads and LinkedIn carousels.",
          onet: "O*NET 27-3043 · Content repurposing",
          why: "Turning long content into thread/carousel formats is a classic automated Claude workflow.",
          rewrite: "Built a 25-creator micro-ambassador seeding engine generating 400+ authentic UGC videos per quarter."
        },
        {
          status: "auto",
          conf: 89,
          text: "Tracked trending audio clips and compiled weekly competitor social benchmark trackers.",
          onet: "O*NET 13-1161 · Trend scraping",
          why: "Automated trend scrapers monitor viral audio and competitor formats continuously.",
          rewrite: "Originated a repeatable meme format that sparked 18,000 user-generated remixes in 72 hours."
        },
        {
          status: "augment",
          conf: 43,
          text: "Coordinated PR gifting mailers and paid brand integrations with 45 lifestyle creators.",
          onet: "O*NET 27-3031 · Influencer operations",
          why: "Outreach tracking is automated; spotting breakout creators BEFORE their rates 10x takes real cultural intuition.",
          rewrite: "Scouted 15 breakout creators pre-virality, locking exclusive deals at 1/5th market CPM."
        },
        {
          status: "human",
          conf: 14,
          text: "Acted as on-camera face of the brand at live street interviews and pop-ups, generating 19M organic TikTok views.",
          onet: "Human Moat · Authentic on-camera charisma",
          why: "Real human humor, timing, and unscripted street chemistry cannot be faked without audiences smelling slop instantly.",
          rewrite: "Acted as on-camera face of the brand at live street interviews and pop-ups, generating 19M organic TikTok views."
        }
      ]
    },
    {
      id: "exec-assistant",
      title: "Executive Assistant / Chief of Staff",
      shortTitle: "Exec Assistant",
      category: "Business & Finance",
      candidate: "Claire Donovan",
      location: "San Francisco, CA",
      email: "claire.donovan@opschief.co",
      tenure: "2021 - Present",
      company: "Aether Ventures · Executive Assistant to CEO",
      salary: "$92k median",
      aeiExposure: 74.2,
      salaryAtRisk: 64,
      verdictTier: "cooked",
      verdictStamp: "75% REDACTED",
      verdictLabel: "COOKED",
      summary: "Calendar coordination, travel bookings, expense reports, meeting minutes, and inbox sorting are heavily automated. High-discretion Chief-of-Staff judgment, gatekeeping, and live event production survive.",
      skills: [
        { name: "Calendar & Travel Booking", status: "red" },
        { name: "Meeting Minutes & Recaps", status: "red" },
        { name: "Expense Report Filing", status: "red" },
        { name: "Inbox Triage & Drafts", status: "red" },
        { name: "High-Trust Gatekeeping", status: "green" },
        { name: "Board Offsite Production", status: "green" }
      ],
      bullets: [
        {
          status: "auto",
          conf: 94,
          text: "Managed complex CEO calendar scheduling, time-zone coordination, and recurring 1:1 reschedules.",
          onet: "O*NET 43-6011 · Calendar administration",
          why: "Autonomous calendar agents negotiate slots, protect focus blocks, and handle reschedules across time zones.",
          rewrite: "Reclaimed 14 hrs/week of CEO executive bandwidth by owning cross-functional priority triage and saying no."
        },
        {
          status: "auto",
          conf: 93,
          text: "Booked domestic and international flights, hotels, ground transport, and itinerary packets.",
          onet: "O*NET 43-6011 · Travel itinerary booking",
          why: "AI travel agents optimize routes, loyalty points, rebookings, and calendar syncs automatically.",
          rewrite: "Orchestrated 5-country investor roadshow with zero logistics friction across 38 back-to-back sovereign fund meetings."
        },
        {
          status: "auto",
          conf: 96,
          text: "Took detailed meeting minutes, action-item logs, and follow-up summaries for weekly executive staff meetings.",
          onet: "O*NET 43-6011 · Meeting minute transcription",
          why: "Meeting AI captures transcripts, owners, and deadlines automatically with zero manual note-taking.",
          rewrite: "Enforced post-meeting execution accountability across 7 VPs, raising quarterly OKR completion from 58% to 89%."
        },
        {
          status: "auto",
          conf: 95,
          text: "Reconciled monthly corporate credit card receipts and submitted Expensify/Ramp expense reports.",
          onet: "O*NET 43-3031 · Expense report administration",
          why: "Automated receipt OCR and policy-enforced card controls make manual expense filing obsolete.",
          rewrite: "Audited executive and G&A vendor spend, renegotiating contracts to save $290k annually."
        },
        {
          status: "auto",
          conf: 91,
          text: "Triaged 200+ daily emails, drafted routine correspondence, and organized board reading packets.",
          onet: "O*NET 43-6011 · Routine inbox drafting",
          why: "AI inbox copilots categorize threads, draft tone-matched replies, and assemble pre-read briefs.",
          rewrite: "Served as CEO's confidential sounding board, spotting interpersonal leadership friction weeks before resignations."
        },
        {
          status: "auto",
          conf: 90,
          text: "Prepared slide formatting updates and agenda templates ahead of quarterly board meetings.",
          onet: "O*NET 43-6011 · Board deck formatting",
          why: "Template alignment and agenda compilation are automated across modern workspace tools.",
          rewrite: "Co-wrote strategic board narratives with CFO and CEO, cutting pre-board prep cycles by 60%."
        },
        {
          status: "augment",
          conf: 41,
          text: "Managed vendor procurement and office lease negotiations across 2 headquarters locations.",
          onet: "O*NET 11-3012 · Facilities & vendor ops",
          why: "AI benchmarks lease rates, while hardball broker negotiations and physical buildouts stay human.",
          rewrite: "Led $1.4M HQ relocation buildout on-site 3 weeks ahead of schedule and $140k under budget."
        },
        {
          status: "human",
          conf: 12,
          text: "Produced high-security annual LP summits and private executive offsites in person for 120 founders and billionaires.",
          onet: "Human Moat · Discretion, hospitality & live orchestration",
          why: "Zero-error physical hospitality, reading VIP body language in the room, and absolute personal discretion stay human.",
          rewrite: "Produced high-security annual LP summits and private executive offsites in person for 120 founders and billionaires."
        }
      ]
    },
    {
      id: "project-manager",
      title: "Project Manager / Scrum Master",
      shortTitle: "Project Manager",
      category: "Tech & Data",
      candidate: "Brandon Cole, PMP",
      location: "Austin, TX",
      email: "b.cole@deliverypm.io",
      tenure: "2022 - Present",
      company: "Meridian Enterprise Tech · Technical Project Manager",
      salary: "$118k median",
      aeiExposure: 68.5,
      salaryAtRisk: 57,
      verdictTier: "risk",
      verdictStamp: "63% REDACTED",
      verdictLabel: "AT RISK",
      summary: "Status trackers, Gantt updates, standup summaries, RAID logs, and velocity charts are rapidly absorbed by AI project ops. Surviving PMs unblock hard organizational conflicts and own real delivery accountability.",
      skills: [
        { name: "Jira / Gantt Status Updates", status: "red" },
        { name: "Weekly RAG Status Decks", status: "red" },
        { name: "Standup & Retro Notes", status: "red" },
        { name: "RAID Log Maintenance", status: "red" },
        { name: "Cross-Org Escalation", status: "green" },
        { name: "Contract & Vendor Ownership", status: "green" }
      ],
      bullets: [
        {
          status: "auto",
          conf: 94,
          text: "Maintained Jira sprint boards, Gantt charts, and dependency trackers across 4 engineering teams.",
          onet: "O*NET 13-1082 · Schedule & ticket tracking",
          why: "Repo-connected AI agents infer task progress straight from PRs and commits without manual board updates.",
          rewrite: "Eliminated status-meeting drag across 40 engineers, shipping core banking migration 6 weeks ahead of mandate."
        },
        {
          status: "auto",
          conf: 93,
          text: "Compiled weekly Red/Amber/Green (RAG) status decks and burn-down charts for executive sponsors.",
          onet: "O*NET 13-1082 · Executive status reporting",
          why: "Automated telemetry compiles burn-down velocity and schedule slippage alerts instantaneously.",
          rewrite: "Surfaced hidden scope creep early and forced executive trade-off decisions that protected a $4M launch date."
        },
        {
          status: "auto",
          conf: 92,
          text: "Facilitated daily standups, sprint retrospectives, and documented action-item trackers in Confluence.",
          onet: "O*NET 13-1082 · Ceremony facilitation notes",
          why: "Async AI standup bots and auto-summaries replace manual Scrum ceremony transcription.",
          rewrite: "Coached stalled engineering and product leads through high-conflict delivery bottlenecks."
        },
        {
          status: "auto",
          conf: 90,
          text: "Updated RAID logs (Risks, Assumptions, Issues, Dependencies) and budget variance spreadsheets.",
          onet: "O*NET 13-1082 · Risk log administration",
          why: "AI risk monitors parse Slack, Jira, and budgets to flag emerging dependencies automatically.",
          rewrite: "Mitigated critical third-party hardware supply-chain delay by qualifying a dual-source vendor in 10 days."
        },
        {
          status: "auto",
          conf: 89,
          text: "Drafted Statements of Work (SOWs), change-order templates, and project kickoff slide decks.",
          onet: "O*NET 13-1082 · Project kickoff documentation",
          why: "Templated SOWs and kickoff collateral are generated in seconds by Claude.",
          rewrite: "Negotiated penalty-backed SLA terms with external systems integrator, recovering $450k on late milestones."
        },
        {
          status: "augment",
          conf: 46,
          text: "Managed $3.2M annual vendor implementation budget and resource capacity planning across 3 quarters.",
          onet: "O*NET 13-1082 · Budget & capacity allocation",
          why: "Software forecasts burn curves, while cutting underperforming contractors and fighting for headcount stays human.",
          rewrite: "Delivered $3.2M ERP rollout 11% under budget by replacing bloated agency tiers with lean AI-augmented squads."
        },
        {
          status: "human",
          conf: 15,
          text: "Resolved a 3-week political standoff between InfoSec, Legal, and VP Sales to unblock a $6M enterprise go-live.",
          onet: "Human Moat · Cross-org conflict resolution",
          why: "Walking into three VPs' offices and hammering out an accountable compromise requires human authority.",
          rewrite: "Resolved a 3-week political standoff between InfoSec, Legal, and VP Sales to unblock a $6M enterprise go-live."
        },
        {
          status: "human",
          conf: 17,
          text: "Commanded live weekend cutover war room across 45 engineers, data-center techs, and hospital site leads.",
          onet: "Human Moat · Real-time go-live leadership",
          why: "Calling live go/no-go rollback decisions at 3 AM with real physical downtime stakes stays human.",
          rewrite: "Commanded live weekend cutover war room across 45 engineers, data-center techs, and hospital site leads."
        }
      ]
    },
    {
      id: "supply-chain",
      title: "Supply Chain & Ops Analyst",
      shortTitle: "Supply Chain",
      category: "Business & Finance",
      candidate: "Hannah Lindqvist",
      location: "Houston, TX",
      email: "h.lindqvist@logiops.com",
      tenure: "2022 - Present",
      company: "Atlas Global Freight · Supply Chain Operations Manager",
      salary: "$102k median",
      aeiExposure: 51.4,
      salaryAtRisk: 39,
      verdictTier: "augment",
      verdictStamp: "50% REDACTED",
      verdictLabel: "AUGMENTED",
      summary: "ERP purchase orders, freight invoice auditing, SKU reorder sheets, and carrier scorecards are automated. Factory floor audits, port disruption crisis negotiation, and direct supplier leverage stay resilient.",
      skills: [
        { name: "PO Entry & Invoice Audits", status: "red" },
        { name: "Reorder Point Spreadsheets", status: "red" },
        { name: "Carrier SLA Scorecards", status: "red" },
        { name: "Customs Paperwork Checks", status: "red" },
        { name: "Factory Floor Audits", status: "green" },
        { name: "Port & Carrier Crisis Deals", status: "green" }
      ],
      bullets: [
        {
          status: "auto",
          conf: 94,
          text: "Generated daily purchase orders in SAP and audited carrier freight bills against rate tables.",
          onet: "O*NET 13-1081 · PO & freight bill auditing",
          why: "Automated ERP agents issue POs and flag freight overcharges down to the penny.",
          rewrite: "Automated freight bill auditing across 4,000 monthly shipments, recovering $520k in carrier overbilling."
        },
        {
          status: "auto",
          conf: 91,
          text: "Maintained Excel safety-stock calculators and weekly inventory reorder sheets across 900 SKUs.",
          onet: "O*NET 13-1081 · Inventory reorder modeling",
          why: "Dynamic demand-sensing software recalculates safety stock automatically.",
          rewrite: "Freed $4.1M in trapped working capital by redesigning vendor-managed inventory terms with top 8 suppliers."
        },
        {
          status: "auto",
          conf: 92,
          text: "Compiled monthly on-time-in-full (OTIF) carrier scorecards and warehouse KPI decks.",
          onet: "O*NET 13-1081 · Logistics KPI reporting",
          why: "Automated TMS integrations compute carrier OTIF reports instantaneously.",
          rewrite: "Used OTIF penalty leverage to renegotiate national LTL freight contracts, cutting shipping costs 14%."
        },
        {
          status: "auto",
          conf: 89,
          text: "Verified commercial invoices, HS tariff codes, and packing lists for cross-border customs brokers.",
          onet: "O*NET 43-5011 · Customs documentation check",
          why: "AI trade-compliance tools validate HS codes and commercial invoices in seconds.",
          rewrite: "Restructured tariff-engineering assembly flow across Mexico and Vietnam, saving $2.3M in annual duties."
        },
        {
          status: "augment",
          conf: 44,
          text: "Modeled multi-echelon warehouse placement scenarios to cut 2-day ground shipping zones.",
          onet: "O*NET 13-1081 · Network optimization",
          why: "Solvers optimize zip-code math; negotiating real warehouse leases and labor markets requires human operators.",
          rewrite: "Launched Midwest 3PL hub in 90 days, expanding 2-day ground coverage to 94% of US customers."
        },
        {
          status: "augment",
          conf: 40,
          text: "Coordinated S&OP demand-supply reviews between Sales, Finance, and overseas contract manufacturers.",
          onet: "O*NET 13-1081 · S&OP consensus",
          why: "AI highlights supply gaps, while resolving over-optimistic sales forecasts requires assertive leadership.",
          rewrite: "Instituted binding S&OP allocation rules that prevented $6M in peak-season stockouts."
        },
        {
          status: "human",
          conf: 12,
          text: "Flew to Shenzhen and Monterrey factory floors in person to audit tooling bottlenecks and qualify backup lines.",
          onet: "Human Moat · Physical factory inspection",
          why: "Factory reality rarely matches the PDF report; walking the physical floor yourself is irreplaceable.",
          rewrite: "Flew to Shenzhen and Monterrey factory floors in person to audit tooling bottlenecks and qualify backup lines."
        },
        {
          status: "human",
          conf: 14,
          text: "Negotiated emergency air-freight charter capacity during port strike via direct carrier VP relationships.",
          onet: "Human Moat · Crisis relationships & physical logistics",
          why: "When ports lock up, scarce physical space goes to operators with trusted human relationships.",
          rewrite: "Negotiated emergency air-freight charter capacity during port strike via direct carrier VP relationships."
        }
      ]
    },
    {
      id: "architect",
      title: "Architect / Civil Engineer",
      shortTitle: "Civil Engineer",
      category: "Physical & Clinical",
      candidate: "Mateo Silva, PE",
      location: "Denver, CO",
      email: "m.silva.pe@structbuild.com",
      tenure: "2020 - Present",
      company: "Ridgeline Structural Partners · Licensed Civil/Structural Engineer",
      salary: "$116k median",
      aeiExposure: 34.5,
      salaryAtRisk: 22,
      verdictTier: "proof",
      verdictStamp: "25% REDACTED",
      verdictLabel: "AI-PROOF",
      summary: "Code lookup, RFI drafting, and standard CAD detail sheets are increasingly AI-assisted. Licensed PE/AIA legal stamping, physical job-site structural inspections, and municipal zoning hearings stay firmly protected.",
      skills: [
        { name: "RFI & Submittal Drafting", status: "red" },
        { name: "Code & Spec Summaries", status: "red" },
        { name: "PE Structural Stamp Liability", status: "green" },
        { name: "Live Job-Site Inspections", status: "green" },
        { name: "City Zoning Hearings", status: "green" },
        { name: "Seismic Retrofit Judgment", status: "green" }
      ],
      bullets: [
        {
          status: "auto",
          conf: 88,
          text: "Drafted routine contractor RFI responses, submittal tracking logs, and meeting minutes in Procore.",
          onet: "O*NET 17-2051 · Construction admin logs",
          why: "AI construction copilots draft routine RFI replies and track submittal status directly inside Procore.",
          rewrite: "Automated submittal log triage to slash contractor RFI turnaround from 5 days to 6 hours."
        },
        {
          status: "auto",
          conf: 86,
          text: "Compiled municipal building code summaries, zoning setback tables, and material quantity takeoffs.",
          onet: "O*NET 17-1011 · Code lookup & takeoff tables",
          why: "Automated plan-check tools extract zoning setbacks and bill-of-materials quantities from PDFs.",
          rewrite: "Caught 7 conflicting mechanical/structural clashes pre-pour using automated BIM + manual field verification."
        },
        {
          status: "augment",
          conf: 43,
          text: "Modeled steel and post-tensioned concrete load paths in ETABS, Revit, and AutoCAD.",
          onet: "O*NET 17-2051 · Structural BIM modeling",
          why: "Generative CAD accelerates iterations, while verifying physical safety factors rests on licensed engineers.",
          rewrite: "Engineered value-engineered timber-steel hybrid frame saving $2.1M in structural steel cost."
        },
        {
          status: "augment",
          conf: 39,
          text: "Evaluated geotechnical soil reports and drainage runoff models for commercial hillside developments.",
          onet: "O*NET 17-2051 · Site civil engineering",
          why: "Software crunches hydrology curves, while judging unpredictable bedrock anomalies requires field experience.",
          rewrite: "Redesigned retaining wall drainage system after discovering unmapped groundwater seam during excavation."
        },
        {
          status: "human",
          conf: 7,
          text: "Stamped and sealed final structural blueprints under personal state PE license for 18 commercial buildings.",
          onet: "Human Moat · Legal PE stamp & public safety liability",
          why: "No AI model can carry statutory life-safety licensure or go to court if a bridge fails.",
          rewrite: "Stamped and sealed final structural blueprints under personal state PE license for 18 commercial buildings."
        },
        {
          status: "human",
          conf: 6,
          text: "Walked active construction sites weekly to inspect rebar cages, concrete pours, and weld integrity in person.",
          onet: "Human Moat · Physical structural inspection",
          why: "Spotting bad concrete consolidation or missing bolts on a live steel deck requires boots on the ground.",
          rewrite: "Walked active construction sites weekly to inspect rebar cages, concrete pours, and weld integrity in person."
        },
        {
          status: "human",
          conf: 11,
          text: "Presented project safety and traffic mitigations at heated live city-council zoning hearings, winning unanimous approval.",
          onet: "Human Moat · Public civic persuasion",
          why: "Winning over skeptical neighbors and elected council members in a town hall is purely human.",
          rewrite: "Presented project safety and traffic mitigations at heated live city-council zoning hearings, winning unanimous approval."
        },
        {
          status: "human",
          conf: 9,
          text: "Assessed emergency post-earthquake structural integrity on-site alongside municipal fire marshals.",
          onet: "Human Moat · Physical emergency engineering",
          why: "Deciding in person whether a damaged building is safe to enter cannot be delegated to software.",
          rewrite: "Assessed emergency post-earthquake structural integrity on-site alongside municipal fire marshals."
        }
      ]
    },
    {
      id: "customer-success",
      title: "Customer Success Manager",
      shortTitle: "Customer Success",
      category: "Business & Finance",
      candidate: "Hannah Wright",
      location: "Austin, TX",
      email: "hannah.wright@csgrowth.io",
      tenure: "2022 - Present",
      company: "PulseCloud SaaS · Enterprise Customer Success Manager",
      salary: "$105k median",
      aeiExposure: 64.2,
      salaryAtRisk: 51,
      verdictTier: "risk",
      verdictStamp: "63% REDACTED",
      verdictLabel: "AT RISK",
      summary: "QBR slide decks, check-in emails, onboarding checklists, and health-score reports are heavily automated. Executive renewal negotiations, expansion upsells, and rescuing red accounts at risk of churn remain human.",
      skills: [
        { name: "QBR Slide Deck Assembly", status: "red" },
        { name: "Check-In & Recap Emails", status: "red" },
        { name: "Onboarding Checklists", status: "red" },
        { name: "Usage Health Reports", status: "red" },
        { name: "Executive Renewal Saves", status: "green" },
        { name: "Multi-Year Expansion Deals", status: "green" }
      ],
      bullets: [
        {
          status: "auto",
          conf: 94,
          text: "Built 30+ quarterly business review (QBR) slide decks summarizing adoption metrics and ROI stats.",
          onet: "O*NET 11-2022 · QBR deck preparation",
          why: "Automated CS platforms generate usage-backed QBR slides straight from product telemetry.",
          rewrite: "Replaced vanity usage QBRs with CFO-level P&L impact reviews that expanded annual contract value by 28%."
        },
        {
          status: "auto",
          conf: 93,
          text: "Sent recurring check-in emails, meeting recap notes, and product release newsletters to 55 accounts.",
          onet: "O*NET 43-4051 · Routine account comms",
          why: "Automated lifecycle messaging and AI meeting recaps handle routine account touches seamlessly.",
          rewrite: "Built private peer-advisory council of 20 enterprise champions who drove 118% net dollar retention."
        },
        {
          status: "auto",
          conf: 91,
          text: "Walked new customers through standard onboarding checklists and recorded Loom feature tutorials.",
          onet: "O*NET 13-1151 · Standard product onboarding",
          why: "Interactive in-app AI walkthroughs onboard standard users faster than scheduled screen-share calls.",
          rewrite: "Re-engineered enterprise implementation playbooks to cut time-to-first-value from 60 days to 12 days."
        },
        {
          status: "auto",
          conf: 92,
          text: "Monitored Gainsight health scores and logged weekly renewal risk forecasts in Salesforce.",
          onet: "O*NET 13-1111 · Account health tracking",
          why: "Usage-drop prediction models flag churn risk and update CRM risk fields automatically.",
          rewrite: "Identified hidden executive sponsor departures early and rebuilt C-suite alignment before renewal window."
        },
        {
          status: "auto",
          conf: 89,
          text: "Compiled customer feature-request logs and filed product feedback tickets in Linear and Jira.",
          onet: "O*NET 43-4051 · Feedback ticket logging",
          why: "AI synthesizes Gong calls and support logs straight into prioritized product themes.",
          rewrite: "Co-sponsored custom enterprise security feature with VP Product that unlocked $1.5M in locked renewals."
        },
        {
          status: "augment",
          conf: 44,
          text: "Designed expansion adoption workshops introducing analytics add-ons to mid-market client teams.",
          onet: "O*NET 41-3091 · Expansion enablement",
          why: "AI customizes workshop decks, while reading live room resistance to change needs human facilitation.",
          rewrite: "Drove $1.3M in net-new expansion ARR by running tailored executive ROI workshops across top 15 logos."
        },
        {
          status: "human",
          conf: 14,
          text: "Flew on-site to rescue 4 red-status Fortune 500 accounts threatening cancellation, protecting $2.4M ARR.",
          onet: "Human Moat · Live executive turnaround",
          why: "Saving an angry enterprise buyer from walking requires human accountability in the room.",
          rewrite: "Flew on-site to rescue 4 red-status Fortune 500 accounts threatening cancellation, protecting $2.4M ARR."
        },
        {
          status: "human",
          conf: 15,
          text: "Negotiated multi-year 15% uplift renewals directly with procurement and VP buyers across a $6.8M book.",
          onet: "Human Moat · Commercial renewal leverage",
          why: "Holding price integrity against hardball procurement buyers stays human.",
          rewrite: "Negotiated multi-year 15% uplift renewals directly with procurement and VP buyers across a $6.8M book."
        }
      ]
    },
    {
      id: "investment-banker",
      title: "VC / Private Equity Associate",
      shortTitle: "VC / PE Associate",
      category: "Business & Finance",
      candidate: "Noah Vance",
      location: "San Francisco, CA",
      email: "noah@apexventures.vc",
      tenure: "2023 - Present",
      company: "Summit Ridge Ventures · Senior Associate",
      salary: "$210k median",
      aeiExposure: 66.1,
      salaryAtRisk: 54,
      verdictTier: "risk",
      verdictStamp: "63% REDACTED",
      verdictLabel: "AT RISK",
      summary: "Deal-sourcing scrapes, market maps, investment committee memo drafting, and cap-table/LBO templates are heavily automated. Winning competitive term sheets with breakout founders and backing non-consensus contrarians stay human.",
      skills: [
        { name: "Startup Market Maps", status: "red" },
        { name: "IC Memo First Drafts", status: "red" },
        { name: "LBO / Cap-Table Templates", status: "red" },
        { name: "Outbound Founder Scraping", status: "red" },
        { name: "Winning Competitive Deals", status: "green" },
        { name: "Founder Trust & Instinct", status: "green" }
      ],
      bullets: [
        {
          status: "auto",
          conf: 94,
          text: "Scraped Crunchbase, GitHub, and LinkedIn to build weekly outbound deal-sourcing pipelines.",
          onet: "O*NET 13-2051 · Deal pipeline scraping",
          why: "Automated investor agents monitor stealth founders, repo velocity, and hiring spikes 24/7.",
          rewrite: "Cultivated direct trust with 40+ repeat founders so 3 breakout seed deals came exclusively before fundraising."
        },
        {
          status: "auto",
          conf: 93,
          text: "Drafted 15-page Investment Committee (IC) memos summarizing market size, competitors, and unit economics.",
          onet: "O*NET 13-2051 · Investment memo drafting",
          why: "Claude synthesizes data rooms, cohort spreadsheets, and competitive landscapes into IC memos in minutes.",
          rewrite: "Championed a contrarian non-consensus Series A thesis against initial partner skepticism (now marked up 5.4x)."
        },
        {
          status: "auto",
          conf: 92,
          text: "Built sector market maps, cohort retention charts, and LBO / cap-table waterfall models in Excel.",
          onet: "O*NET 13-2051 · Waterfall & market-map templates",
          why: "Cap-table waterfalls, cohort visuals, and sector landscapes are generated automatically.",
          rewrite: "Structured bespoke secondary + primary growth deal that unlocked allocation in an oversubscribed AI leader."
        },
        {
          status: "auto",
          conf: 90,
          text: "Compiled quarterly LP portfolio updates and portfolio-company KPI collection trackers.",
          onet: "O*NET 13-2051 · LP reporting",
          why: "Automated portfolio data pipelines collect KPIs and draft quarterly LP letters effortlessly.",
          rewrite: "Personally recruited 6 founding VP Sales and CTO hires for portfolio startups, accelerating ARR by $14M."
        },
        {
          status: "auto",
          conf: 89,
          text: "Summarized customer reference call transcripts and product demo notes during Series A diligence.",
          onet: "O*NET 13-2051 · Diligence call synthesis",
          why: "AI extracts red flags and consensus themes across 20 reference calls instantaneously.",
          rewrite: "Ran back-channel off-list reference checks with former co-founders that prevented a $12M fraud write-off."
        },
        {
          status: "augment",
          conf: 45,
          text: "Evaluated technical moat durability across 180 early-stage AI infrastructure pitches.",
          onet: "O*NET 13-2051 · Technical diligence judgment",
          why: "AI validates architecture claims quickly, while judging founder obsession and grit stays human.",
          rewrite: "Built high-signal technical founder dinner series that sourced 4 top-decile AI infrastructure investments."
        },
        {
          status: "human",
          conf: 12,
          text: "Won lead allocation in a competitive $25M Series A over 3 tier-1 funds because the founders trusted my conviction.",
          onet: "Human Moat · Founder selection & personal trust",
          why: "Top founders pick the human investor they want in the trenches at 2 AM, never an algorithm.",
          rewrite: "Won lead allocation in a competitive $25M Series A over 3 tier-1 funds because the founders trusted my conviction."
        },
        {
          status: "human",
          conf: 14,
          text: "Sat with a portfolio CEO through a brutal co-founder split and pivot, steering the company to a $190M exit.",
          onet: "Human Moat · High-stakes board mentorship",
          why: "Navigating existential founder trauma and board crises is 100% human.",
          rewrite: "Sat with a portfolio CEO through a brutal co-founder split and pivot, steering the company to a $190M exit."
        }
      ]
    },
    {
      id: "plumber-hvac",
      title: "HVAC & Mechanical Technician",
      shortTitle: "HVAC Technician",
      category: "Physical & Clinical",
      candidate: "Jake Miller",
      location: "Columbus, OH",
      email: "jake@apexmechanical.us",
      tenure: "2019 - Present",
      company: "Midwest Commercial Mechanical · Lead HVAC & Chiller Tech",
      salary: "$94k median",
      aeiExposure: 9.8,
      salaryAtRisk: 5,
      verdictTier: "proof",
      verdictStamp: "13% REDACTED",
      verdictLabel: "AI-PROOF",
      summary: "Zero-slop physical reality: AI data centers generate massive heat and urgently require skilled HVAC, liquid-cooling, and chiller technicians. Only office work-order typing gets automated.",
      skills: [
        { name: "Service Ticket Typing", status: "red" },
        { name: "Data Center Liquid Cooling", status: "green" },
        { name: "Industrial Chiller Repair", status: "green" },
        { name: "Brazing & Refrigerant EPA", status: "green" },
        { name: "Rooftop Crane Rigging", status: "green" },
        { name: "Live Diagnostics", status: "green" }
      ],
      bullets: [
        {
          status: "auto",
          conf: 83,
          text: "Typed up daily service work-order descriptions, warranty claim forms, and preventive maintenance checklists.",
          onet: "O*NET 49-9021 · Field service admin logs",
          why: "Voice-dictated AI field apps log service notes, parts used, and invoices straight from the van.",
          rewrite: "Switched crew to voice-to-ticket AI logging, adding 2 billable service calls per tech daily."
        },
        {
          status: "augment",
          conf: 26,
          text: "Looked up obscure fault error codes across 40-year-old Trane, Carrier, and York chiller service manuals.",
          onet: "O*NET 49-9021 · Technical manual lookup",
          why: "AI finds the exact wiring diagram page in 2 seconds; physically testing pressure and replacing the compressor is all you.",
          rewrite: "Paired instant AI wiring-diagram lookup with physical diagnostics to cut chiller downtime by 44%."
        },
        {
          status: "human",
          conf: 4,
          text: "Installed and commissioned closed-loop liquid cooling manifolds for a 40MW GPU server hall.",
          onet: "Human Moat · AI infrastructure cooling craft",
          why: "Every new AI cluster increases physical demand for specialized liquid-cooling mechanical techs.",
          rewrite: "Installed and commissioned closed-loop liquid cooling manifolds for a 40MW GPU server hall."
        },
        {
          status: "human",
          conf: 4,
          text: "Brazed copper refrigerant lines, pulled deep vacuums, and charged commercial rooftop units under EPA 608 certification.",
          onet: "Human Moat · Certified physical mechanical craft",
          why: "Torch brazing, pressure testing, and EPA-regulated refrigerant handling remain 100% physical.",
          rewrite: "Brazed copper refrigerant lines, pulled deep vacuums, and charged commercial rooftop units under EPA 608 certification."
        },
        {
          status: "human",
          conf: 5,
          text: "Troubleshot failed VFD drives, seized compressor bearings, and airflow balancing across hospital surgical suites.",
          onet: "Human Moat · Physical sensory troubleshooting",
          why: "Listening to bearing whine, feeling vibration, and replacing 400-lb mechanical parts cannot be automated.",
          rewrite: "Troubleshot failed VFD drives, seized compressor bearings, and airflow balancing across hospital surgical suites."
        },
        {
          status: "human",
          conf: 5,
          text: "Coordinated live crane rigging lifts to swap 30-ton commercial rooftop units during overnight shutdowns.",
          onet: "Human Moat · Heavy physical rigging ops",
          why: "Rigging multi-ton machinery onto active commercial rooftops is completely human-operated.",
          rewrite: "Coordinated live crane rigging lifts to swap 30-ton commercial rooftop units during overnight shutdowns."
        },
        {
          status: "human",
          conf: 6,
          text: "Restored emergency heating in -10F winter storms for 14 commercial apartment complexes.",
          onet: "Human Moat · Emergency physical field dispatch",
          why: "Emergency physical restoration in extreme weather has zero software substitute.",
          rewrite: "Restored emergency heating in -10F winter storms for 14 commercial apartment complexes."
        },
        {
          status: "human",
          conf: 7,
          text: "Trained 8 junior apprentices hands-on in safe electrical testing, brazing, and customer walk-throughs.",
          onet: "Human Moat · Skilled trade apprenticeship",
          why: "Passing on physical craft mastery happens shoulder-to-shoulder on the job.",
          rewrite: "Trained 8 junior apprentices hands-on in safe electrical testing, brazing, and customer walk-throughs."
        }
      ]
    }
  ];

  // =========================================================================
  // CLIENT-SIDE CUSTOM RESUME ANALYZER (O*NET KEYWORD & TASK TAXONOMY ENGINE)
  // =========================================================================
  const AUTO_PATTERNS = [
    { re: /\b(sql|snowflake|bigquery|postgres|mysql|database queries|stored procedures)\b/i, tag: "SQL & query writing", conf: 94, why: "Schema-aware Claude agents generate and optimize complex SQL queries from plain English in seconds.", rw: "Governed canonical business metrics and automated data-quality contracts across executive dashboards." },
    { re: /\b(excel|spreadsheet|pivot table|vlookup|macros|csv|pandas|data cleaning|deduplicat|data entry)\b/i, tag: "Spreadsheet & data cleanup", conf: 95, why: "CSV wrangling, pivot tables, reconciliation sheets, and Pandas scripts are fully automated by Claude.", rw: "Eliminated manual spreadsheet reconciliation by deploying audited upstream validation and margin alerts." },
    { re: /\b(react|typescript|javascript|html|css|tailwind|frontend|crud|rest api|endpoint|boilerplate|component|figma to code)\b/i, tag: "Routine UI / CRUD coding", conf: 92, why: "Component scaffolding, REST CRUD endpoints, and boilerplate code are the #1 automated cluster in Anthropic's index.", rw: "Owned end-to-end system architecture and latency SLOs, directing AI codegen pipelines to ship 4x faster with zero SEV-1 regressions." },
    { re: /\b(unit test|integration test|jest|pytest|playwright|cypress|selenium|qa|regression|bug report|manual test|postman)\b/i, tag: "Test scripting & QA", conf: 95, why: "Claude Code writes unit/E2E tests, self-heals brittle selectors, and files root-cause fix PRs autonomously.", rw: "Architected deterministic release-gating and AI evaluation harnesses that caught silent regressions before production." },
    { re: /\b(seo|blog|article|copywriting|copywriter|newsletter|email drip|email campaign|klaviyo|hubspot|caption|social media|hashtag|landing page|ad copy|press release|product description)\b/i, tag: "Marketing & SEO copy", conf: 95, why: "SEO blogs, lifecycle email drips, ad copy variants, and product descriptions show 88%+ automation exposure.", rw: "Produced original primary-data campaigns and founder narratives rooted in live buyer interviews that drove measurable pipeline." },
    { re: /\b(ticket|zendesk|intercom|freshdesk|tier-1|tier 1|help desk|help center|faq|refund|canned response|macro|live chat|inbox triage)\b/i, tag: "Tier-1 support & routing", conf: 96, why: "Tool-connected Claude agents resolve 75-85% of routine billing, FAQ, and troubleshooting tickets end-to-end.", rw: "Supervised AI support automation & hallucination evals while personally rescuing high-stakes VIP escalations." },
    { re: /\b(nda|msa|redlin|contract review|due diligence|bluebook|cite-check|e-discovery|relativity|privilege log|deposition summary|subpoena|legal memo)\b/i, tag: "Legal review & drafting", conf: 94, why: "Playbook redlining, M&A contract scanning, cite-checking, and transcript summaries are heavily automated by legal AI.", rw: "Quantified non-standard deal risk and led live commercial negotiations to protect client economics." },
    { re: /\b(10-k|10-q|dcf|comps|pitchbook|variance|bva|reconcil|invoice|quickbooks|netsuite|journal entr|bookkeep|payroll|tax return|1040|expense report)\b/i, tag: "Finance & accounting prep", conf: 94, why: "Filing spreading, valuation templates, invoice coding, and BvA variance writeups are rapidly automated.", rw: "Advised executive leadership on capital allocation, unit-economics turnarounds, and high-stakes lender negotiations." },
    { re: /\b(summariz|transcript|meeting minutes|meeting notes|release notes|documentation|confluence|notion|slide deck|powerpoint|weekly report|kpi report|status report|dashboard|tableau|powerbi|looker)\b/i, tag: "Reporting & summaries", conf: 93, why: "Turning raw metrics, calls, or docs into formatted slide decks, summaries, and weekly reports is automated end-to-end.", rw: "Replaced recurring status decks with live executive decision reviews that drove direct P&L reallocation." },
    { re: /\b(translat|localiz|subtitle|srt|proofread|copyedit|glossary|grammar|format)\b/i, tag: "Translation & editing", conf: 96, why: "Document translation, subtitling, and copyediting sit at 90%+ end-to-end automation exposure.", rw: "Directed cultural market-entry adaptation and quality governance across international product launches." },
    { re: /\b(cold email|outreach|apollo|zoominfo|lead list|enrich|salesforce|crm|rfp|questionnaire|screen.*resume|boolean|schedul|calendar|travel|jira ticket|prd|user stor|wireframe|resize|retouch|background remov|b-roll|siem|phishing)\b/i, tag: "Ops, outreach & templates", conf: 92, why: "High-volume outreach sequences, list enrichment, CRM entry, scheduling, and template asset prep are heavily automated.", rw: "Shifted from manual execution to high-leverage human relationships, live stakeholder alignment, and AI workflow ownership." }
  ];

  const HUMAN_PATTERNS = [
    { re: /\b(patient|bedside|icu|surgery|intubat|clinical|nurse|doctor|hospital|triage|trauma|resuscitat)\b/i, tag: "Physical clinical care", why: "Hands-on bedside care, invasive procedures, and clinical empathy have near-zero software automation risk." },
    { re: /\b(wiring|conduit|switchgear|hvac|chiller|brazing|plumb|electrical|factory floor|on-site|construction|job site|crane|rigging|hardware|laboratory|lab experiment|physical)\b/i, tag: "Physical field craft", why: "Skilled physical work in unstructured real-world environments stays completely AI-proof." },
    { re: /\b(negotiat|closed \$|closed over|c-suite|board of directors|ceo|cfo|cto|executive|multi-thread|buying committee|enterprise deal|in-person|flew|hosted.*dinner|originated \$|rainmak|whistleblower)\b/i, tag: "Executive trust & dealmaking", why: "High-stakes persuasion, live negotiation, and personal trust with decision-makers remain irreducibly human." },
    { re: /\b(incident commander|war room|crisis|outage|de-escalat|furious|courtroom|trial|jury|cross-examin|zoning hearing|irs|pe license|stamped|fiduciary|veto)\b/i, tag: "Crisis ownership & liability", why: "Real-world legal liability, crisis command under pressure, and accountable human leadership cannot be delegated." },
    { re: /\b(mentor|coached|hired|managed.*team|led a \d+|classroom|student|family|grieving|on-camera|directed live|shoot|press check|award)\b/i, tag: "Human leadership & taste", why: "Live mentorship, original artistic conviction, and human presence remain durable moats in 2027." }
  ];

  const AUGMENT_PATTERNS = [
    { re: /\b(architect|distributed|system design|latency|performance|security|penetration|threat|forecast|pricing|monetiz|growth|experiment|a\/b|conversion|roadmap|strategy|brand|identity|packaging|campaign|curriculum|s&op|supply chain)\b/i, tag: "AI-augmented judgment", why: "Claude accelerates analysis and drafts, while strategic tradeoffs, domain taste, and business accountability stay human-guided.", rw: "Paired AI-accelerated modeling with decisive stakeholder alignment to own measurable revenue and reliability outcomes." }
  ];

  const SAMPLE_PASTES = {
    juniorDev: {
      name: "Sam Rivera",
      role: "Junior Full-Stack Developer",
      text: `- Built React and TypeScript dashboard pages and responsive CSS components from Figma mockups.\n- Created Node.js REST API CRUD endpoints and wrote SQL queries in PostgreSQL.\n- Wrote Jest unit tests and Playwright end-to-end regression scripts to raise test coverage.\n- Documented internal API endpoints and weekly sprint release notes in Confluence.\n- Fixed routine bug tickets and refactored legacy JavaScript helper modules.\n- Optimized slow database queries and Redis caching to cut checkout p95 latency by 45%.\n- Led live 2 AM incident war room during payment outage with CTO and enterprise clients.`
    },
    marketingCoord: {
      name: "Taylor Brooks",
      role: "Content & Social Marketing Specialist",
      text: `- Wrote 12 SEO blog posts per month targeting high-intent SaaS keywords.\n- Drafted weekly email newsletters, Klaviyo drip sequences, and LinkedIn captions.\n- Produced 40+ paid Meta and Google ad copy variations and resized banner graphics.\n- Compiled monthly Google Analytics and Sprout Social engagement PowerPoint decks.\n- Repurposed webinar transcripts into X threads and product help center FAQs.\n- Negotiated exclusive ambassador contracts in person with 8 tier-1 creators driving $900k revenue.`
    },
    bizOps: {
      name: "Alex Morgan",
      role: "Business Operations & Finance Analyst",
      text: `- Built weekly Excel pivot tables, VLOOKUP models, and monthly BvA variance commentary decks.\n- Wrote SQL queries in Snowflake to pull ad-hoc revenue and churn Tableau dashboards.\n- Reconciled vendor invoices, corporate credit card expenses, and NetSuite ledger entries.\n- Reviewed standard vendor NDAs and compiled quarterly board summary slide decks.\n- Automated Salesforce CRM data cleanup and weekly executive KPI recap emails.\n- Modeled pricing tier tradeoffs and led live negotiation with CFO to cut vendor spend by $1.2M.`
    }
  };

  function analyzeCustomResume(name, roleTitle, rawText) {
    const cleanName = (name || "Your Resume").trim() || "Your Resume";
    const cleanRole = (roleTitle || "Custom Resume Audit").trim() || "Custom Resume Audit";
    const lines = String(rawText || "")
      .split(/\r?\n/)
      .map((l) => l.replace(/^\s*[-*•▪◦‣–—\d.)]+\s*/, "").trim())
      .filter((l) => l.length >= 16)
      .slice(0, 10);

    const effectiveLines = lines.length >= 2 ? lines : SAMPLE_PASTES.juniorDev.text.split("\n").map((l) => l.replace(/^\s*-\s*/, ""));

    const bullets = effectiveLines.map((line) => {
      // Check human moat first if very strong physical/executive signal without pure clerical task
      const humanHit = HUMAN_PATTERNS.find((p) => p.re.test(line));
      const autoHit = AUTO_PATTERNS.find((p) => p.re.test(line));
      const augHit = AUGMENT_PATTERNS.find((p) => p.re.test(line));

      if (humanHit && (!autoHit || /\b(in-person|on-site|flew|bedside|icu|switchgear|hvac|courtroom|war room|whistleblower|grieving|closed \$)\b/i.test(line))) {
        return {
          status: "human",
          conf: 14,
          text: line,
          onet: `Human Moat · ${humanHit.tag}`,
          why: humanHit.why,
          rewrite: line
        };
      }
      if (autoHit) {
        return {
          status: "auto",
          conf: autoHit.conf,
          text: line,
          onet: `Anthropic AEI · ${autoHit.tag}`,
          why: autoHit.why,
          rewrite: autoHit.rw
        };
      }
      if (augHit) {
        return {
          status: "augment",
          conf: 48,
          text: line,
          onet: `AI-Augmented · ${augHit.tag}`,
          why: augHit.why,
          rewrite: augHit.rw
        };
      }
      // Fallback heuristic based on verbs
      if (/\b(wrote|drafted|created|compiled|prepared|updated|tracked|logged|monitored|maintained|formatted|checked|reviewed|scheduled|built|developed|generated|processed|handled)\b/i.test(line)) {
        return {
          status: "auto",
          conf: 86,
          text: line,
          onet: "Anthropic AEI · Routine digital execution",
          why: "Standard digital execution, tracking, and routine drafting match high-automation clusters in the Anthropic Economic Index.",
          rewrite: `Directed AI-accelerated workflows to own measurable business impact beyond routine execution: "${line.slice(0, 62)}${line.length > 62 ? "..." : ""}"`
        };
      }
      return {
        status: "augment",
        conf: 45,
        text: line,
        onet: "AI-Augmented · Hybrid knowledge work",
        why: "Claude assists with research and drafting here, but owning real stakeholder decisions and outcomes remains human.",
        rewrite: `Owned cross-functional decision outcomes and accountability while automating underlying prep work.`
      };
    });

    const autoCount = bullets.filter((b) => b.status === "auto").length;
    const augCount = bullets.filter((b) => b.status === "augment").length;
    const humCount = bullets.filter((b) => b.status === "human").length;
    const redactedPct = Math.round((autoCount / bullets.length) * 100);
    const aeiExposure = Math.min(96, Math.max(12, Math.round((autoCount * 92 + augCount * 48 + humCount * 12) / bullets.length)));
    const salaryAtRisk = Math.min(89, Math.max(8, Math.round(redactedPct * 0.85)));

    let verdictTier = "augment";
    let verdictLabel = "AUGMENTED";
    if (redactedPct >= 70) { verdictTier = "cooked"; verdictLabel = "COOKED"; }
    else if (redactedPct >= 50) { verdictTier = "risk"; verdictLabel = "AT RISK"; }
    else if (redactedPct <= 25) { verdictTier = "proof"; verdictLabel = "AI-PROOF"; }

    const skills = [];
    bullets.slice(0, 6).forEach((b) => {
      const label = b.onet.split("·")[1]?.trim() || b.onet;
      if (!skills.some((s) => s.name === label)) {
        skills.push({ name: label, status: b.status === "auto" ? "red" : b.status === "human" ? "green" : "neutral" });
      }
    });

    return {
      id: "custom",
      title: cleanRole,
      shortTitle: "Your Resume",
      category: "Custom Paste Audit",
      candidate: cleanName,
      location: "Client-Side Live Audit · 100% Private",
      email: "local-browser-scan",
      tenure: "2027 Readiness Scan",
      company: `${cleanRole} · Uploaded Experience Bullets`,
      salary: `${bullets.length} bullets scanned`,
      aeiExposure,
      salaryAtRisk,
      verdictTier,
      verdictStamp: `${redactedPct}% REDACTED`,
      verdictLabel,
      summary: `Scanned ${bullets.length} bullets locally in your browser against the Anthropic Economic Index O*NET task taxonomy: ${autoCount} automated end-to-end by Claude, ${augCount} AI-augmented, and ${humCount} durable human moat lines.`,
      skills,
      bullets
    };
  }

  window.REDACTOR_DATA = {
    ROLES,
    SAMPLE_PASTES,
    analyzeCustomResume
  };
})();
