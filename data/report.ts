// ---------------------------------------------------------------------------
// OPTIMIZELY DEPARTMENT AGENT — weekly intelligence sweep
// ---------------------------------------------------------------------------
// Structured output of the Department Agent's "Trend & Content Opportunities"
// report. Replace the `report` object below with the agent's latest run to
// refresh the dashboard. Keep the same shape.
// ---------------------------------------------------------------------------

export type FlagKind = "ai" | "ent" | "gap";

export interface TrendFlag {
  kind: FlagKind;
  label: string;
}

export interface Trend {
  rank: number;
  title: string;
  body: string;
  flags: TrendFlag[];
}

export interface ReleaseUpdate {
  product: string;
  date: string;
  highlight: string;
  source: string;
  type: string;
}

export interface EventItem {
  event: string;
  when: string;
  focus: string;
  register: string;
}

export interface RoadmapCard {
  product: string;
  phase: string;
  items: string[];
  link: string;
}

export interface ContentIdea {
  title: string;
  why: string;
  audience: string;
  difficulty?: string;
  engagement?: number;
  uniqueness?: number;
  priority?: number;
}

export interface CompetitiveRow {
  theme: string;
  optimizely: string;
  competitor: string;
  opportunity: string;
}

export interface ActionItem {
  n: number;
  title: string;
  why: string;
  priority: number;
  format: string;
}

export interface NextItem {
  bold: string;
  text: string;
}

export interface Report {
  title: string;
  generated: string;
  sub: string;
  tags: { label: string; hot?: boolean }[];
  trends: Trend[];
  releases: ReleaseUpdate[];
  events: EventItem[];
  royalCyberEvents: EventItem[];
  roadmap: RoadmapCard[];
  blogs: ContentIdea[];
  whitepapers: ContentIdea[];
  linkedin: ContentIdea[];
  competitive: CompetitiveRow[];
  actions: ActionItem[];
  next7: NextItem[];
}


export const report: Report = {
  "title": "Optimizely Trend and Content Opportunities",
  "generated": "November 16, 2026",
  "sub": "A weekly, evidence-led scan of Optimizely product signals, releases, events, and the content angles worth acting on — for content marketers, DevRel leads, solution architects, and product marketers.",
  "tags": [
    {
      "label": "Action required: Configured Commerce STS 5.2.2610+ — Payment Service not saving Token2 (hotfix expected week of Nov 16); Node.js redeploys still due",
      "hot": true
    },
    {
      "label": "Mark goes multi-model: OpenAI GPT added (Nov 10); default provider switched from Gemini to Anthropic (Nov 2)"
    },
    {
      "label": "Partner newsletter (Nov 9): Academy Partner section switched off — partner learning now in the Optimizely Partner Portal"
    },
    {
      "label": "Signal window: 90 days (ending Nov 16, 2026)"
    },
    {
      "label": "Focus: Mark Desktop & model choice · Agent impact and ownership · New MCP connectors · CMS SaaS UI extensions · Payment Service fixes"
    }
  ],
  "trends": [
    {
      "rank": 1,
      "title": "Mark goes multi-model and leaves the browser",
      "body": "On Nov 10 Optimizely added OpenAI GPT as a third model provider in Mark alongside Anthropic Claude and Google Gemini — admins can make it the Default Model Provider and agent builders can pick it per specialized agent. A week earlier (Nov 2) Optimizely switched every customer's default provider from Gemini to Anthropic for higher-quality chat responses. It also released Mark Desktop, a native Windows, macOS and Linux app that lets agents work with local files and folders a browser cannot reach. Model choice and desktop reach move Mark closer to a general-purpose work assistant, and raise new data-governance questions for admins.",
      "flags": [
        { "kind": "ai", "label": "AI relevance" },
        { "kind": "ent", "label": "Enterprise relevance" },
        { "kind": "gap", "label": "Content gap" }
      ]
    },
    {
      "rank": 2,
      "title": "Connector sprawl accelerates: Figma, Klaviyo, Workfront and Dynamics CRM join AEM and Siteimprove",
      "body": "In three weeks Mark gained remote MCP connectors for Figma (Nov 2 — turn approved designs into Web Experimentation variations and SaaS CMS pages), Klaviyo (Nov 5), Adobe Workfront (beta, Nov 5) and Microsoft Dynamics 365 CRM tools (Nov 10, per-user sign-in that respects Dynamics security roles), on top of Siteimprove (Oct 19) and AEM (beta, Oct 27). Admins can now install and configure connectors directly from the Connectors page instead of OCP, and users can request a connector with Contact Admin. Optimizely agents increasingly sell into mixed, Adobe- or Microsoft-led estates.",
      "flags": [
        { "kind": "ai", "label": "AI relevance" },
        { "kind": "ent", "label": "Enterprise relevance" },
        { "kind": "gap", "label": "Content gap" }
      ]
    },
    {
      "rank": 3,
      "title": "Agents become accountable: impact reporting, ownership and private logs",
      "body": "The Nov 10 release adds agent impact reporting — attach an estimated value (for example two hours saved) to an agent and Mark totals it per successful run on a new Impact tab — and agent ownership, where each specialized and workflow agent runs autonomously under one owner's identity and credits, with transferable (and admin-forced) ownership. A new For Me column lets users switch tools off for themselves. Combined with the Oct 28 rename of sub-agent tiers to Advanced/Standard/Simple and private sub-agent logs, Optimizely now has a credible ROI-and-governance story for agent programs.",
      "flags": [
        { "kind": "ai", "label": "AI relevance" },
        { "kind": "ent", "label": "Enterprise relevance" },
        { "kind": "gap", "label": "Content gap" }
      ]
    },
    {
      "rank": 4,
      "title": "Experimentation goes idea-to-test-to-QA inside Mark",
      "body": "Feature Experimentation can now build an A/B test rule straight from an idea (Nov 10) — Mark creates or reuses the flag, variations, primary metric and audience — and the FX Governance agent now offers chat actions to conclude tests, promote rules and archive flags after confirmation. Web Experimentation added Mark QA runs for A/B tests (including Browser QA in your own Chrome session via Web Companion, reaching pages behind a login) and template creation in the development agent. SDK evaluation of Local holdouts also changed on Oct 29 so a holdout only skips the rules it targets.",
      "flags": [
        { "kind": "ai", "label": "AI relevance" },
        { "kind": "ent", "label": "Enterprise relevance" }
      ]
    },
    {
      "rank": 5,
      "title": "Payment Service: LTS path, a new known issue and the Nov 19 release",
      "body": "Payment Service is moving card capture from Spreedly's legacy iFrame to the Spreedly Web Checkout SDK; the Oct 28 notice requires 5.2.2608.722+lts or newer by Dec 31, 2027 (iFrame updates stopped Oct 31, 2026; retired 2028). On Nov 13 Optimizely flagged a known issue: on STS 5.2.2610 and higher, Payment Service does not save Token2 to the Configured Commerce database (TokenEx payments unaffected), with a hotfix expected the week of Nov 16. Mission Control and the v1 build service also reported degraded performance on Nov 13. The next STS release (5.2.2611) is scheduled for Nov 19.",
      "flags": [
        { "kind": "ent", "label": "Enterprise relevance" },
        { "kind": "gap", "label": "Content gap" }
      ]
    },
    {
      "rank": 6,
      "title": "Node.js vulnerabilities keep the patch cycle open",
      "body": "Optimizely's Oct 22 review (updated Oct 27) of Node.js 22/24/26 vulnerabilities still requires action: most SaaS products are patched automatically, but DXP (CMS and Commerce Connect) customers must deploy a newly named or versioned package to force a fresh container build, Node.js 18/20 sites must first move to Node 22 or 24, and Configured Commerce must run 5.2.2610.487+sts or 5.2.2608.730+lts. Optimizely Desktop gets no fixes and is deprecated Dec 31, 2026. .NET 8 also reached end of support on Nov 10, 2026 — relevant for CMS 12 estates still on it.",
      "flags": [
        { "kind": "ent", "label": "Enterprise relevance" },
        { "kind": "gap", "label": "Content gap" }
      ]
    },
    {
      "rank": 7,
      "title": "CMS SaaS opens up to custom tools; CMS 13 hardens Graph sync",
      "body": "The Nov 10 CMS (SaaS) release added UI extensions — custom sidebars, full-page views and property editors delivered as OCP apps — plus image and video buttons in rich text that insert media from CMS or Optimizely DAM, section-level editing in the Visual Builder outline, a page-tree picker and ImageSharp 4. Preview3 CMS REST API calls now return 410 Gone (Nov 12), so integrations must be on REST API v1. On PaaS, CMS.Core 13.5.0 (Oct 27) added device preview for all content, 13.5.1 (Oct 30) fixed Graph editor search (run a Full Synchronization after upgrading) and 13.6.0 (Nov 10) speeds Graph sync and fixes CMS 12 DAM asset migration failures.",
      "flags": [
        { "kind": "ent", "label": "Enterprise relevance" },
        { "kind": "gap", "label": "Content gap" }
      ]
    },
    {
      "rank": 8,
      "title": "Partner enablement moves to the Partner Portal as Optimizely pushes an AI-led go-to-market",
      "body": "Optimizely's Nov 9 partner newsletter switched off the Partner section of Academy: all partner learning paths, enablement and credentials now live in the Optimizely Partner Portal (OPP). It also promoted Simon Chapman's 'Get Top Marks – Win the AI Conversation' session (Nov 16) on how AI is changing customer buying and partner go-to-market, new Brand Packs resources for Mark, a SaaS CMS for Developers Advanced path (content modelling, Graph queries, indexing and caching, external content, production headless builds) and beginner Product Recommendations training. In-person partner events follow in Stockholm (Nov 18), London (Nov 24) and Boston (Dec 9).",
      "flags": [
        { "kind": "ai", "label": "AI relevance" },
        { "kind": "ent", "label": "Enterprise relevance" }
      ]
    },
    {
      "rank": 9,
      "title": "Competitors answer with AI visibility and agentic content supply chains",
      "body": "At Sitecore Symposium (Nov 10–12) Sitecore demoed MarketingIQ, built on its Scrunch acquisition, to track and reformat how brands appear in AI search. At Adobe MAX (Nov 10–12) Adobe expanded Creative Agent across Creative Cloud apps, previewed a Creative Cloud MCP for third-party agents and launched CX Enterprise Coworker for GenStudio's content supply chain. Optimizely's counters — the new GEO Readiness Scorer agent, Brand Packs, the AEM and Workfront connectors and the Dec 3 'agent-ready website' webinar — need to be in market now.",
      "flags": [
        { "kind": "ai", "label": "AI relevance" },
        { "kind": "ent", "label": "Enterprise relevance" },
        { "kind": "gap", "label": "Content gap" }
      ]
    }
  ],
  "releases": [
    {
      "product": "Configured Commerce — Payment Service",
      "date": "Nov 13, 2026",
      "highlight": "Known issue: on STS 5.2.2610 and higher, Payment Service does not save Token2 to the database (TokenEx unaffected). Hotfix expected week of Nov 16. Separate Nov 13 notice: Mission Control actions and v1 build service degraded.",
      "source": "docs.optimizely.com",
      "type": "Notice"
    },
    {
      "product": "CMS (SaaS)",
      "date": "Nov 12, 2026",
      "highlight": "Retired Preview3 CMS REST API endpoints now return 410 Gone — move integrations to CMS REST API v1.",
      "source": "docs.optimizely.com",
      "type": "Notice"
    },
    {
      "product": "Mark (Agent Platform)",
      "date": "Nov 10, 2026",
      "highlight": "OpenAI GPT as third model provider; Mark Desktop (Windows/macOS/Linux); install connectors from the Connectors page + connector access requests; Microsoft Dynamics 365 CRM tools; agent impact reporting; agent ownership and transfer; For Me tool toggle; new agents: Campaign Performance Digest, Campaign Status Insights, GEO Readiness Scorer, Target Group Guidance.",
      "source": "docs.optimizely.com",
      "type": "GA release"
    },
    {
      "product": "CMS (SaaS)",
      "date": "Nov 10, 2026",
      "highlight": "UI extensions (sidebar, extensions view, property editors via OCP apps); insert images/video from CMS or DAM in rich text; edit sections in the Visual Builder outline; page-tree picker; lighter Graph full sync; ImageSharp 4.",
      "source": "docs.optimizely.com",
      "type": "Enhancement"
    },
    {
      "product": "CMS 13 (PaaS)",
      "date": "Nov 10, 2026",
      "highlight": "CMS.Core 13.6.0: faster Graph Full/Smooth Rebuild sync on asset-heavy sites; fixes for Graph out-of-memory, CMS 12 DAM legacy asset migration, [CultureSpecific] saves and ReadOnly-mode scheduled jobs.",
      "source": "docs.optimizely.com",
      "type": "Enhancement"
    },
    {
      "product": "Feature Experimentation",
      "date": "Nov 10, 2026",
      "highlight": "Build an A/B test rule from an idea with Mark; FX Governance agent adds confirm-before-apply chat actions (conclude, promote, archive, mark permanent).",
      "source": "docs.optimizely.com",
      "type": "Enhancement"
    },
    {
      "product": "Partner Portal / Optimizely Academy",
      "date": "Nov 9, 2026",
      "highlight": "Academy Partner section switched off — partner enablement, learning paths and credentials now in the Optimizely Partner Portal (OPP). New SaaS CMS for Developers Advanced path; beginner Product Recommendations paths; Brand Packs resources for Mark.",
      "source": "Optimizely partner newsletter",
      "type": "Enablement"
    },
    {
      "product": "Mark connectors",
      "date": "Nov 5, 2026",
      "highlight": "Klaviyo remote MCP connector (email/SMS campaigns, flow audits, predicted-value targeting); Adobe Workfront remote MCP connector in beta (projects, requests, approvals, dashboards).",
      "source": "docs.optimizely.com",
      "type": "GA release / Beta"
    },
    {
      "product": "Web Experimentation",
      "date": "Nov 2026",
      "highlight": "Mark QA runs for A/B tests (incl. Browser QA via Web Companion for pages behind a login); template creation in the development agent.",
      "source": "docs.optimizely.com",
      "type": "Enhancement"
    },
    {
      "product": "CMS 13 (PaaS)",
      "date": "Nov 3, 2026",
      "highlight": "EPiServer.GoogleAnalytics 13.0.0 adds CMS 13 support.",
      "source": "docs.optimizely.com",
      "type": "Enhancement"
    },
    {
      "product": "Mark (Agent Platform)",
      "date": "Nov 2, 2026",
      "highlight": "Default model provider switched from Google Gemini to Anthropic for all customers (admins can switch back); Figma remote MCP connector turns approved designs into experiment variations and SaaS CMS pages.",
      "source": "docs.optimizely.com",
      "type": "Enhancement"
    },
    {
      "product": "CMS 13 (PaaS)",
      "date": "Oct 27–30, 2026",
      "highlight": "CMS.Core 13.5.0: device preview for all content in Visual Builder. 13.5.1: Graph editor-search fixes (run Full Synchronization after upgrade). Optimizely.Cms.Opal.Tools 13.4.0 (Oct 29).",
      "source": "docs.optimizely.com",
      "type": "Enhancement / Bug fix"
    },
    {
      "product": "Feature Experimentation SDKs",
      "date": "Oct 29, 2026",
      "highlight": "Local holdouts now hold users back only from targeted rules; later rules can still serve them (JS, Ruby, C#, Swift, Go, Python, Java SDKs).",
      "source": "docs.optimizely.com",
      "type": "Behavior change"
    },
    {
      "product": "Configured Commerce — Payment Service",
      "date": "Oct 28, 2026 (updated)",
      "highlight": "Move to Spreedly Web Checkout SDK: upgrade to 5.2.2608.722+lts or newer by Dec 31, 2027. iFrame updates stopped Oct 31, 2026; retired 2028. Configurations carry over.",
      "source": "docs.optimizely.com",
      "type": "Notice"
    },
    {
      "product": "Mark (Agent Platform)",
      "date": "Oct 28, 2026",
      "highlight": "Sub-agent tiers renamed Advanced / Standard / Simple (were Deep / Fast / Mini); sub-agent execution logs private to the conversation owner.",
      "source": "docs.optimizely.com",
      "type": "Enhancement"
    },
    {
      "product": "Mark connectors",
      "date": "Oct 27, 2026",
      "highlight": "Adobe Experience Manager remote MCP connector (beta) — manage assets, content fragments, pages and launches, check brand governance, troubleshoot CDN/replication.",
      "source": "docs.optimizely.com",
      "type": "Beta"
    },
    {
      "product": "Security advisory — Node.js",
      "date": "Oct 22–27, 2026",
      "highlight": "Node.js 22/24/26 vulnerabilities (Brotli overflow rated High; no evidence of exploitation). DXP: deploy a new package name/version to rebuild containers; move off Node 18/20. Configured Commerce: upgrade to 5.2.2610.487+sts or 5.2.2608.730+lts. SaaS patched automatically.",
      "source": "support.optimizely.com",
      "type": "Security advisory"
    },
    {
      "product": "Mark connectors",
      "date": "Oct 19, 2026",
      "highlight": "Siteimprove remote MCP connector — page accessibility checks with WCAG-based fix suggestions.",
      "source": "docs.optimizely.com",
      "type": "GA release"
    },
    {
      "product": "Mark (Agent Platform)",
      "date": "Oct 13, 2026",
      "highlight": "Brand Packs and image Variants; Skills Directory; Web Manager and Content Marketer Virtual Teammates; seven new directory agents incl. Experiment Value Estimator and WCAG Compliance Auditor; LinkedIn Ads write tools.",
      "source": "docs.optimizely.com",
      "type": "GA release"
    }
  ],
  "events": [
    {
      "event": "Get Top Marks – Win the AI Conversation (Simon Chapman) — APJ session",
      "when": "Nov 16, 2026 · Online",
      "focus": "What the AI-driven go-to-market means for your Optimizely business (partners)",
      "register": "https://events.teams.microsoft.com/event/e7f14cfd-c550-4936-ad56-897c13b8d99d@3ec00d79-021a-42d4-aac8-dcb35973dff2"
    },
    {
      "event": "Get Top Marks – Win the AI Conversation (Simon Chapman) — Americas & Europe session",
      "when": "Nov 16, 2026 · Online",
      "focus": "What the AI-driven go-to-market means for your Optimizely business (partners)",
      "register": "https://events.teams.microsoft.com/event/ff2b8ec5-5153-497b-8cd1-5e21c2999c59@3ec00d79-021a-42d4-aac8-dcb35973dff2"
    },
    {
      "event": "Academy live: Choosing the Right Metrics for Your Experiments (Sam Pointing)",
      "when": "Nov 17, 2026 · Online · 10–11 AM EST",
      "focus": "Experiment metrics",
      "register": "https://academy.optimizely.com/student/page/3635892-choosing-the-right-metrics-for-your-experiments"
    },
    {
      "event": "Academy live: Optimizely Agent for Feature Experimentation (Matjaz Pirnovar)",
      "when": "Nov 18, 2026 · Online · 10–11 AM EST",
      "focus": "Feature Experimentation agent",
      "register": "https://academy.optimizely.com/student/page/3664251-optimizely-agent-for-feature-experimentation"
    },
    {
      "event": "Partner Lunch & Learn — Stockholm",
      "when": "Nov 18, 2026 · Optimizely Stockholm office",
      "focus": "CMP, AI, what's new at Optimizely and what it means for partners (contact Magnus Corlin)",
      "register": "mailto:Magnus.Corlin@optimizely.com"
    },
    {
      "event": "No account left behind",
      "when": "Nov 19, 2026 · Online",
      "focus": "Agentic personalization framework for top accounts — tailored research, messaging and experiences",
      "register": "https://www.optimizely.com/field-notes/events/no-account-left-behind/"
    },
    {
      "event": "Optimizely x First Line Software Partner Social",
      "when": "Nov 24, 2026 · London · Evening",
      "focus": "Partner leaders meet peers; how AI agents are changing the way teams work",
      "register": "https://firstlinesoftware.com/firstlinesoftware-optimizely-partner-event-2026/"
    },
    {
      "event": "How to build an agent-ready website",
      "when": "Dec 3, 2026 · Online",
      "focus": "Making a site AI agents can find, read, trust and buy from",
      "register": "https://www.optimizely.com/field-notes/events/agent-ready-website-webinar/"
    },
    {
      "event": "Partner Holiday Connect — Boston",
      "when": "Dec 9, 2026 · F1 Arcade Boston",
      "focus": "Partner networking: simulator racing, team competitions, holiday celebration",
      "register": "https://www.optimizely.com/field-notes/events/partner-community-event"
    },
    {
      "event": "Academy live: Going Agentic with Experimentation",
      "when": "Feb 15, 2027 · Online · 10–11 AM EST",
      "focus": "Agentic experimentation",
      "register": "https://academy.optimizely.com/student/page/3768254-going-agentic-with-experimentation"
    }
  ],
  "royalCyberEvents": [],
  "roadmap": [
    {
      "product": "Mark (Optimizely Agent Platform)",
      "phase": "Now / Next",
      "items": [
        "Voice Mode — hands-free, real-time chat",
        "Human-in-the-loop — native approval checkpoints embedded in workflows",
        "AEM and Adobe Workfront connectors moving from beta toward GA",
        "More Virtual Teammates and directory agents",
        "Shipped Nov 2–10: OpenAI GPT provider, Anthropic default, Mark Desktop, Figma/Klaviyo/Workfront/Dynamics connectors, impact reporting, agent ownership"
      ],
      "link": "https://www.optimizely.com/product-updates/ai/"
    },
    {
      "product": "Content Management (CMS)",
      "phase": "Now / Next",
      "items": [
        "Opti ID sign-in for the CMS 13 MCP server (client-secret today)",
        "More UI extension placements for SaaS (shipped Nov 10: sidebar, extensions view, property editors)",
        "Content-model locking and taxonomy/tagging improvements",
        "JavaScript SDK improvements",
        "Shipped Oct 27–Nov 12: CMS.Core 13.5.0 / 13.5.1 / 13.6.0, GoogleAnalytics 13.0.0, DAM media in SaaS rich text, Preview3 API retired (410)"
      ],
      "link": "https://www.optimizely.com/product-updates/content-management/"
    },
    {
      "product": "Content Marketing (CMP)",
      "phase": "Now / Next",
      "items": [
        "Mark image generation — structured, template-based, multi-brand",
        "Mark for managing assets — metadata, alt text, auto-archive",
        "Suggested Assets by brief and relevancy score",
        "Resource Management (capacity & time tracking); Brand Portal",
        "Omnichannel publishing to SaaS CMS"
      ],
      "link": "https://www.optimizely.com/product-updates/content-marketing/"
    },
    {
      "product": "Configured Commerce",
      "phase": "Coming soon",
      "items": [
        "Next releases: Nov 19 (5.2.2611 STS) and Dec 17 (5.2.2612 STS) — dates may shift",
        "Payment Service Token2 hotfix for STS 5.2.2610+ expected week of Nov 16",
        "Payment Service → Spreedly Web Checkout SDK: 5.2.2608.722+lts or newer by Dec 31, 2027",
        "Node.js security: 5.2.2610.487+sts or 5.2.2608.730+lts",
        "Buy-now-pay-later payments (Klarna, Afterpay, Affirm); Cloudflare for SaaS; Datadog in Mission Control"
      ],
      "link": "https://www.optimizely.com/product-updates/commerce/"
    },
    {
      "product": "Web Experimentation",
      "phase": "In beta / In development",
      "items": [
        "Developer Mode — full-screen code workspace",
        "Contextual Bandits — deeper segment insights",
        "Shipped Nov: Mark QA runs (incl. Browser QA) and template creation in the development agent",
        "Optimizely Desktop deprecated Dec 31, 2026 — move to the Visual Editor",
        "Bayesian & Frequentist stats engines; Akamai edge delivery"
      ],
      "link": "https://www.optimizely.com/product-updates/web-experimentation/"
    },
    {
      "product": "Feature Experimentation",
      "phase": "Now / Next",
      "items": [
        "Feature Rollouts — release with experiment-grade measurement",
        "Global holdouts, extending Local holdouts (rule-scoped since Oct 29)",
        "Bayesian stats engine; Unified Results Page",
        "Experiment Plan Creation agent (pushes plans to Jira)",
        "Shipped Nov 10: build experiments from ideas; Governance agent chat actions"
      ],
      "link": "https://www.optimizely.com/product-updates/feature-experimentation/"
    },
    {
      "product": "Personalization",
      "phase": "In development",
      "items": [
        "Custom Fields — centralized program source of truth",
        "Contextual Bandits — deeper insights, audience hand-off",
        "Web Companion extension; Variation & Template creation in Visual Editor",
        "Bayesian stats engine",
        "Next-gen experimentation analytics in-workflow"
      ],
      "link": "https://www.optimizely.com/product-updates/personalization/"
    },
    {
      "product": "Data Platform (ODP)",
      "phase": "Now / Next",
      "items": [
        "CMS–ODP real-time audiences on CMS 13 / .NET 10 (shipped Sep 2026)",
        "Mark onboarding agent & integration tools (guided setup)",
        "Mark contextual actions embedded across ODP"
      ],
      "link": "https://www.optimizely.com/product-updates/platform/"
    }
  ],
  "blogs": [
    {
      "title": "GPT, Claude or Gemini? Choosing a Model Provider in Optimizely Mark (and What Changed on Nov 2)",
      "why": "Why now: OpenAI GPT arrived Nov 10 and the default silently moved from Gemini to Anthropic on Nov 2 — admins need guidance on quality, cost and data policy.",
      "audience": "Mark admins, IT/security, marketing ops",
      "difficulty": "Intermediate",
      "engagement": 9,
      "uniqueness": 9,
      "priority": 9.0
    },
    {
      "title": "Payment Service Known Issue (STS 5.2.2610+): Token2, the Hotfix and Your LTS Upgrade Path",
      "why": "Why now: the Nov 13 known issue and the Nov 19 STS release land on top of the Dec 31, 2027 Web Checkout SDK deadline — merchants need one clear plan.",
      "audience": "B2B commerce admins, developers",
      "difficulty": "Intermediate",
      "engagement": 8,
      "uniqueness": 9,
      "priority": 8.5
    },
    {
      "title": "Proving Agent ROI with Mark Impact Reporting and Agent Ownership",
      "why": "Why now: Nov 10 features answer the CFO question 'what are agents worth?' — few partners have written about them.",
      "audience": "Digital leaders, Mark admins",
      "difficulty": "Intermediate",
      "engagement": 8,
      "uniqueness": 9,
      "priority": 8.5
    },
    {
      "title": "Mark Beyond Optimizely: Figma, Klaviyo, Workfront, Dynamics CRM and AEM Connectors in Practice",
      "why": "Why now: six new connectors in a month, plus one-click install from the Connectors page — buyers want concrete mixed-stack use cases.",
      "audience": "Martech leaders, solution architects",
      "difficulty": "Intermediate",
      "engagement": 8,
      "uniqueness": 8,
      "priority": 8.0
    },
    {
      "title": "Optimizely Node.js Security Advisory: What DXP and Configured Commerce Teams Must Do Now",
      "why": "Still open: DXP sites need a fresh container build and Configured Commerce needs a patched version; .NET 8 also hit end of support Nov 10.",
      "audience": "Developers, platform owners, IT/security",
      "difficulty": "Intermediate",
      "engagement": 8,
      "uniqueness": 8,
      "priority": 8.0
    },
    {
      "title": "Extending CMS SaaS: Building UI Extensions with OCP (Sidebars, Dashboards and Custom Property Editors)",
      "why": "Why now: Nov 10 UI extensions open a new developer surface — and the Preview3 API retirement (410 Gone) needs a migration note.",
      "audience": "CMS developers, architects",
      "difficulty": "Advanced",
      "engagement": 7,
      "uniqueness": 9,
      "priority": 8.0
    },
    {
      "title": "Building an Agent-Ready Website on Optimizely CMS 13",
      "why": "Why now: Optimizely's Dec 3 webinar and the new GEO Readiness Scorer agent will drive search interest; partners can own the hands-on angle.",
      "audience": "Developers, digital leaders",
      "difficulty": "Advanced",
      "engagement": 8,
      "uniqueness": 8,
      "priority": 7.5
    },
    {
      "title": "Brand Packs Explained: Making Every AI-Generated Asset On-Brand by Default",
      "why": "Still timely: Optimizely's Nov 9 partner newsletter pushed new Brand Packs resources — and Adobe's CX Enterprise Coworker makes brand governance the battleground.",
      "audience": "Brand managers, content leaders",
      "difficulty": "Intermediate",
      "engagement": 8,
      "uniqueness": 7,
      "priority": 7.5
    }
  ],
  "whitepapers": [
    {
      "title": "Governing an Agent Workforce: Model Choice, Ownership, Impact and Private Logs in Optimizely Mark",
      "why": "Nov 10 ownership and impact features, multi-provider models and private sub-agent logs add up to one enterprise governance story.",
      "audience": "IT/security, digital leaders, legal",
      "difficulty": "Advanced",
      "engagement": 8,
      "uniqueness": 9,
      "priority": 8.5
    },
    {
      "title": "Patch-Ready Optimizely: Runtime and Release Governance for DXP and Configured Commerce",
      "why": "Node.js advisory, .NET 8 end of support, Payment Service notices and STS/LTS cadence show why teams need a runtime plan.",
      "audience": "IT leaders, platform owners",
      "difficulty": "Advanced",
      "engagement": 8,
      "uniqueness": 8,
      "priority": 8.0
    },
    {
      "title": "Agent-Ready Experiences: GEO, WebMCP and AI Visibility on Optimizely vs. Sitecore MarketingIQ and Contentstack Canoe",
      "why": "Sitecore's Scrunch-based MarketingIQ and Optimizely's GEO Readiness Scorer make AI visibility the new competitive front; buyers need an independent view.",
      "audience": "Enterprise buyers, SEO leaders",
      "difficulty": "Advanced",
      "engagement": 8,
      "uniqueness": 8,
      "priority": 8.0
    }
  ],
  "linkedin": [
    {
      "title": "Your Mark default model changed on Nov 2 — did you notice?",
      "why": "Short, surprising hook on the Gemini → Anthropic default switch and the new OpenAI GPT option.",
      "audience": "Mark admins, marketing ops",
      "engagement": 9,
      "uniqueness": 9
    },
    {
      "title": "Mark now runs on your desktop",
      "why": "Mark Desktop for Windows, macOS and Linux lets agents work with local files — quick explainer with a Royal Cyber use case.",
      "audience": "Marketers, content teams",
      "engagement": 8,
      "uniqueness": 8
    },
    {
      "title": "Configured Commerce on STS 5.2.2610+? Check your Payment Service tokens",
      "why": "Practical alert on the Token2 known issue and the expected hotfix.",
      "audience": "B2B commerce leaders",
      "engagement": 7,
      "uniqueness": 9
    },
    {
      "title": "After Sitecore Symposium and Adobe MAX: what Optimizely shipped",
      "why": "Roundup contrasting Optimizely's October–November releases with last week's competitor announcements.",
      "audience": "Customers, prospects",
      "engagement": 8,
      "uniqueness": 7
    },
    {
      "title": "AI is changing how customers buy — and how partners sell",
      "why": "Royal Cyber takeaways from Simon Chapman's 'Win the AI Conversation' session (Nov 16); invite peers to the London partner social (Nov 24).",
      "audience": "Partner ecosystem, prospects",
      "engagement": 7,
      "uniqueness": 7
    },
    {
      "title": "Is your website ready for AI agents? Join Optimizely on Dec 3",
      "why": "Promote the agent-ready website webinar with a Royal Cyber point of view and the GEO Readiness Scorer.",
      "audience": "Digital leaders, prospects",
      "engagement": 7,
      "uniqueness": 6
    }
  ],
  "competitive": [
    {
      "theme": "Model choice & agent reach",
      "optimizely": "Mark supports Anthropic, Google and OpenAI models (Nov 10); Mark Desktop reaches local files",
      "competitor": "Adobe Creative Agent across Creative Cloud apps; Creative Cloud MCP preview for third-party agents (MAX, Nov 10–12)",
      "opportunity": "Position Mark as model-neutral and cross-tool — not locked to one vendor's LLM or suite"
    },
    {
      "theme": "Cross-platform connectors",
      "optimizely": "Figma, Klaviyo, Workfront (beta), Dynamics CRM, AEM (beta), Siteimprove; install from Connectors page",
      "competitor": "Adobe GenStudio + CX Enterprise Coworker inside the Adobe stack; Contentstack Canoe for non-Contentstack brands",
      "opportunity": "Land Mark in Adobe- and Microsoft-led estates via connectors, then expand"
    },
    {
      "theme": "Agent ROI & governance",
      "optimizely": "Agent impact reporting, agent ownership, private sub-agent logs, Brand Packs",
      "competitor": "Adobe CX Enterprise Coworker reusable workflows; Salesforce Agentforce Campaign Agent",
      "opportunity": "Lead with measurable, owned, on-brand agents — governance and ROI built in"
    },
    {
      "theme": "AI visibility / agent-ready sites",
      "optimizely": "GEO Readiness Scorer agent (Nov 10), GEO Schema agent, WebMCP preview; Dec 3 webinar",
      "competitor": "Sitecore MarketingIQ built on Scrunch (Symposium, Nov 10–12); Contentstack Canoe",
      "opportunity": "Publish an agent-ready CMS 13 implementation guide before Dec 3"
    },
    {
      "theme": "Platform security posture",
      "optimizely": "Public Node.js advisory and Payment Service known-issue notices with per-version actions",
      "competitor": "Every Node-based DXP/headless stack faces the same Node.js patches",
      "opportunity": "Use transparent remediation guidance as a trust signal in enterprise deals"
    }
  ],
  "actions": [
    {
      "n": 1,
      "title": "Protect Configured Commerce clients on STS 5.2.2610+ from the Token2 issue",
      "why": "Payment Service is not saving Token2 (TokenEx unaffected); apply the hotfix when released this week and hold non-urgent STS upgrades until then.",
      "priority": 9.5,
      "format": "Client advisory + delivery tickets"
    },
    {
      "n": 2,
      "title": "Close out the Node.js remediation and .NET 8 exposure",
      "why": "DXP sites need a new-version redeploy (and Node 22/24); Configured Commerce needs 5.2.2610.487+sts or 5.2.2608.730+lts; .NET 8 went out of support Nov 10.",
      "priority": 9.0,
      "format": "Client advisory + upgrade plan"
    },
    {
      "n": 3,
      "title": "Review Mark admin settings with every client",
      "why": "Default provider moved to Anthropic on Nov 2; OpenAI GPT is now selectable; agent owners and impact values should be set for autonomous agents.",
      "priority": 8.5,
      "format": "Admin checklist + client call"
    },
    {
      "n": 4,
      "title": "Publish the model-choice and agent-ROI explainers",
      "why": "High-intent, timely topics with little partner coverage — ahead of the competitor news cycle settling.",
      "priority": 8.0,
      "format": "Blog + LinkedIn series"
    },
    {
      "n": 5,
      "title": "Check CMS SaaS integrations for Preview3 API calls",
      "why": "Preview3 endpoints now return 410 Gone; anything not on REST API v1 is broken.",
      "priority": 8.0,
      "format": "Code scan + fix tickets"
    },
    {
      "n": 6,
      "title": "Move the team's Optimizely learning and credentials to the Partner Portal",
      "why": "The Academy Partner section is switched off; enablement, paths and credentials now live only in OPP. Assign the SaaS CMS Advanced and Product Recommendations paths.",
      "priority": 7.5,
      "format": "Internal enablement plan"
    }
  ],
  "next7": [
    {
      "bold": "List Configured Commerce clients on STS 5.2.2610 or later using Payment Service",
      "text": "and schedule the Token2 hotfix as soon as Optimizely releases it; review the Nov 19 STS (5.2.2611) notes."
    },
    {
      "bold": "Finish DXP redeploys and Node 22/24 upgrades",
      "text": "for the Node.js advisory, and flag any CMS 12 sites still on .NET 8."
    },
    {
      "bold": "Audit Mark settings",
      "text": "— confirm the Default Model Provider each client wants, set agent owners and impact values, and try Mark Desktop internally."
    },
    {
      "bold": "Search client code for /preview3/ CMS REST API calls",
      "text": "and migrate them to REST API v1."
    },
    {
      "bold": "Request Optimizely Partner Portal (OPP) access for every consultant",
      "text": "with business emails — Academy's Partner section is switched off."
    },
    {
      "bold": "Attend Simon Chapman's 'Win the AI Conversation' session (Nov 16) and the Nov 17–18 Academy sessions",
      "text": "(experiment metrics; Feature Experimentation agent); register for the Dec 3 agent-ready website webinar."
    },
    {
      "bold": "Decide partner-event attendance",
      "text": "— Stockholm Lunch & Learn (Nov 18), London partner social (Nov 24), Boston Holiday Connect (Dec 9)."
    },
    {
      "bold": "Tell client teams about the Optimizely User Community",
      "text": "(Admin Center > Help and Resources > User Community, Opti ID required — customers only)."
    }
  ]
};
