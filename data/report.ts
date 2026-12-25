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
  newAccelerator?: string; // slug from data/accelerators.ts — drives the newsletter spotlight and "New" badges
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
  "generated": "November 29, 2026",
  "sub": "A weekly, evidence-led scan of Optimizely product signals, releases, events, and the content angles worth acting on — for content marketers, DevRel leads, solution architects, and product marketers.",
  "newAccelerator": "2d-configurator",
  "tags": [
    {
      "label": "Action required: Web Experimentation security incident (Nov 16) — review Project JavaScript, roles and CSP on every client project; Optimizely's public account published Nov 25",
      "hot": true
    },
    {
      "label": "Configured Commerce: legacy build server incident (Nov 10–12) contained; Payment Service Token2 hotfix status — confirm with Support",
      "hot": true
    },
    {
      "label": "Mark in the PaaS portal (Nov 20): Ask Mark, Analyze my site and Analyze with Mark for failed DXP deployments"
    },
    {
      "label": "Signal window: 90 days (ending Nov 29, 2026)"
    },
    {
      "label": "Focus: Snippet & CSP hardening · Security advisories (Java4Shell, nginx2root) · Mark for DXP ops · CMS 13.7.0 · Agent ROI & model choice"
    }
  ],
  "trends": [
    {
      "rank": 1,
      "title": "Web Experimentation incident puts third-party script security at the top of every client agenda",
      "body": "On Nov 16 an attacker abused a legacy free-trial sign-up flow and a legacy impersonation feature to edit Project JavaScript in customer Web Experimentation projects, loading a script that swapped crypto wallet addresses, skimmed card details typed into on-page forms and targeted older iOS devices. Optimizely fixed the flaw within hours, removed the code from every affected project by 22:24 UTC the same day, and says fewer than 5% of customers were affected and no other product (including Feature Experimentation and SDKs) was hit. Report URI found the code in 188 of 1,611 snippets it checked, across 178 organizations including Zoom, the BBC, CNN and HSBC. Optimizely's Nov 25 public account (President Shafqat Islam and CISO Christian Stanton) commits to second-person approval for custom code, native change alerts, an OWASP ASVS 5.0 L2 review and a Mandiant report in the coming weeks.",
      "flags": [
        { "kind": "ent", "label": "Enterprise relevance" },
        { "kind": "gap", "label": "Content gap" }
      ]
    },
    {
      "rank": 2,
      "title": "Content Security Policy becomes the partner differentiator",
      "body": "Only 24 of the affected organizations (15%) had a CSP strict enough to block the attack and 68 had none, per Report URI. Allow-listing cdn.optimizely.com did not help, because the code came from Optimizely's own host; Optimizely's own login page served the code because its policy was report-only. Optimizely's new guidance: tight script-src and connect-src, report-only first then enforce within a month, keep the snippet off payment and login pages, use hosted payment fields, consider PCI mode (cdn-pci.optimizely.com), automate change alerts via webhooks, mark session cookies HttpOnly, and build a kill switch you control. MVPs quoted by CMSWire (First Three Things, UNRVLD) framed CSP as where partners 'earn their keep'.",
      "flags": [
        { "kind": "ent", "label": "Enterprise relevance" },
        { "kind": "gap", "label": "Content gap" }
      ]
    },
    {
      "rank": 3,
      "title": "A heavy security week: Configured Commerce incident, Java4Shell and nginx2root",
      "body": "Optimizely disclosed a separate incident: between Nov 10 and 12 an unauthorized party accessed a legacy Configured Commerce build and deployment server that was being retired; an injected script was removed from two sites and the server was shut down permanently (unrelated to the Experimentation incident). It also published advisories for Java4Shell (CVE-2026-114938, OpenJDK 17.0.6+; all mitigations applied Nov 20) and five critical 'nginx2root' NGINX flaws (CVSS 9.2; Optimizely-managed services patched — self-hosted nginx must move to 1.30.7 / 1.31.9 and fully restart). No exploitation was found in either. The Node.js and .NET Brotli advisories from October also remain on the checklist.",
      "flags": [
        { "kind": "ent", "label": "Enterprise relevance" },
        { "kind": "gap", "label": "Content gap" }
      ]
    },
    {
      "rank": 4,
      "title": "Mark moves into DXP operations",
      "body": "On Nov 20 Optimizely added Mark to the PaaS portal: Ask Mark opens chat on any project page, Analyze my site on the Troubleshoot tab checks site health and recent activity, and Analyze with Mark on a failed deployment finds the likely cause and suggests next steps. Mark reads deployment logs, application logs and metrics but cannot change environments. This brings agents to developers and platform owners, not just marketers — and gives partners a faster first-line triage tool for managed-service clients.",
      "flags": [
        { "kind": "ai", "label": "AI relevance" },
        { "kind": "ent", "label": "Enterprise relevance" },
        { "kind": "gap", "label": "Content gap" }
      ]
    },
    {
      "rank": 5,
      "title": "Mark's November release settles in: model choice, Desktop, value tracking",
      "body": "The November release (video Nov 9, notes Nov 10) added OpenAI models next to Anthropic and Google — with Anthropic the default since Nov 2 — Mark Desktop for Windows, macOS and Linux (mobile 'coming soon'), agent value tracking with an Impact tab, consent-based agent ownership transfer, in-platform connector installs and access requests, and new agents including GEO Readiness Scorer and Flag Idea Builder. After the security news, admins will scrutinise Desktop's local-file access, connector approvals and agent ownership more closely — governance content is now doubly relevant.",
      "flags": [
        { "kind": "ai", "label": "AI relevance" },
        { "kind": "ent", "label": "Enterprise relevance" }
      ]
    },
    {
      "rank": 6,
      "title": "CMS 13.7.0 tightens Graph sync and DAM in rich text",
      "body": "CMS.Core 13.7.0 (Nov 18) brings image/video buttons to the rich-text editor (dragged or pasted images now upload to CMS instead of being stored as embedded data), Refresh from Graph for connected content types, a Delta Synchronization job that reports deletions and fails if a delete fails, and up to 3x faster Graph tree walks on sites with long version histories. It fixes DAM links in rich text (CMS-59042, lost links not restored), REST API #fragment loss, Visual Builder resolution drift and contract/Graph mismatches (sites will not start until settings match). It follows 13.6.0 (Nov 10) and CMS SaaS's Nov 10 UI extensions and Nov 12 Preview3 retirement (410 Gone).",
      "flags": [
        { "kind": "ent", "label": "Enterprise relevance" },
        { "kind": "gap", "label": "Content gap" }
      ]
    },
    {
      "rank": 7,
      "title": "Configured Commerce: Payment Service deadlines and an unconfirmed Token2 fix",
      "body": "The Nov 13 known issue (Payment Service on STS 5.2.2610+ not saving Token2; TokenEx unaffected) expected a hotfix the week of Nov 16, but no public release note confirms it yet, and the 5.2.2611 STS (scheduled Nov 19) has no published notes. Hotfixes are built only against the current cloud release, so accepting one moves a site to the latest version. Deadlines also differ by page: the Sep STS highlights say Payment Service sites must be on 5.2.2609+ by Dec 31, 2026, while the Oct 28 notice names 5.2.2608.722+lts or newer by Dec 31, 2027. Confirm each client's path with Optimizely Support.",
      "flags": [
        { "kind": "ent", "label": "Enterprise relevance" },
        { "kind": "gap", "label": "Content gap" }
      ]
    },
    {
      "rank": 8,
      "title": "Agent-ready websites and AI visibility stay the growth story",
      "body": "Optimizely's Dec 3 'How to build an agent-ready website' webinar, the GEO Readiness Scorer agent and CMS 13's clean-markdown-for-agents beta keep AI visibility front and centre, while Sitecore pushes MarketingIQ (built on Scrunch) and Adobe brings CX Enterprise Coworker to GenStudio. The security incident adds a trust dimension: buyers will ask how agent-facing and experimentation scripts are governed. Content that pairs AI visibility with security posture will stand out.",
      "flags": [
        { "kind": "ai", "label": "AI relevance" },
        { "kind": "ent", "label": "Enterprise relevance" },
        { "kind": "gap", "label": "Content gap" }
      ]
    },
    {
      "rank": 9,
      "title": "Campaign gets agentic: email design agents and a 100+ integration marketplace",
      "body": "Optimizely is promoting agentic email marketing for Optimizely Campaign — Nov 17 DMEXCO sessions claimed 53.7% less processing time per campaign with agents across the lifecycle — alongside the Nov 10 Campaign Performance Digest and Target Group Guidance agents and the Oct 13 Smart Campaign Design and Eye Tracking Auditor agents. A Dec 3 webinar tours the Campaign Integrations Marketplace (100+ integrations). Klaviyo and Braze connectors in Mark show Optimizely wants email work in Mark whichever ESP a client uses.",
      "flags": [
        { "kind": "ai", "label": "AI relevance" },
        { "kind": "ent", "label": "Enterprise relevance" }
      ]
    }
  ],
  "releases": [
    {
      "product": "Web Experimentation — security incident",
      "date": "Nov 25, 2026",
      "highlight": "Public incident account (Shafqat Islam, Christian Stanton): timeline, IOCs (1688360[.]cc, webshell[.]lol, 5vobauua3ojpklx[.]icu, atob( / var TCODE=dec(T)), Mandiant engaged, second-person approval for custom code and native change alerts planned, CSP and PCI-mode guidance. No new snippet or password reset needed.",
      "source": "optimizely.com/field-notes",
      "type": "Security notice"
    },
    {
      "product": "CMS 13 (PaaS) / DXP",
      "date": "Nov 20, 2026",
      "highlight": "Mark in the PaaS portal: Ask Mark on any project page, Analyze my site (Troubleshoot tab), Analyze with Mark on failed deployments. Read-only access to deployment logs, app logs and metrics.",
      "source": "docs.optimizely.com",
      "type": "Enhancement"
    },
    {
      "product": "Security advisories — Java4Shell & NGINX",
      "date": "Nov 20, 2026",
      "highlight": "Java4Shell (CVE-2026-114938, OpenJDK 17.0.6+) and five 'nginx2root' NGINX flaws (CVSS 9.2): all Optimizely-managed mitigations applied; no exploitation found. Self-hosted nginx: upgrade to 1.30.7 / 1.31.9 and fully restart, or disable HTTP/2 as a stop-gap.",
      "source": "support.optimizely.com",
      "type": "Security advisory"
    },
    {
      "product": "Configured Commerce — incident",
      "date": "Nov 19–21, 2026",
      "highlight": "Unauthorized access (Nov 10–12) to a legacy build and deployment server being retired; injected script removed from two sites; server permanently shut down; third-party forensics under way. Unrelated to the Experimentation incident.",
      "source": "support.optimizely.com",
      "type": "Security notice"
    },
    {
      "product": "Web Experimentation — security incident",
      "date": "Nov 16–19, 2026",
      "highlight": "Attacker exploited a legacy sign-up flow to impersonate users and inject Project JavaScript; vulnerability closed within hours; code removed from all affected projects by 22:24 UTC Nov 16. <5% of customers affected; Feature Experimentation, SDKs and other products unaffected. Incident report Nov 17, IOC update Nov 19.",
      "source": "support.optimizely.com",
      "type": "Security notice"
    },
    {
      "product": "CMS 13 (PaaS)",
      "date": "Nov 18, 2026",
      "highlight": "CMS.Core 13.7.0: image/video buttons in rich text (pasted images upload to CMS), Refresh from Graph for connected content types, Delta Sync reports deletions, up to 3x faster Graph sync on long version histories; fixes for DAM links in rich text, REST API #fragments, Visual Builder resolution.",
      "source": "docs.optimizely.com",
      "type": "Enhancement / Bug fix"
    },
    {
      "product": "Configured Commerce",
      "date": "Nov 19, 2026 (scheduled)",
      "highlight": "5.2.2611 STS was scheduled for Nov 19; no published notes found yet. Payment Service Token2 hotfix (known issue on 5.2.2610+) not yet confirmed in public notes — check with Support.",
      "source": "docs.optimizely.com",
      "type": "Release schedule"
    },
    {
      "product": "Configured Commerce — Payment Service",
      "date": "Nov 13, 2026",
      "highlight": "Known issue: on STS 5.2.2610 and higher, Payment Service does not save Token2 to the database (TokenEx unaffected). Hotfix was expected the week of Nov 16.",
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
      "date": "Nov 9–10, 2026",
      "highlight": "OpenAI models as third provider; Mark Desktop (Windows/macOS/Linux); agent value tracking; ownership transfer; in-platform connector installs and access requests; Microsoft Dynamics Sales tools; new agents: GEO Readiness Scorer, Flag Idea Builder, Campaign Performance Digest, Target Group Guidance; faster, cheaper FX Governance agent.",
      "source": "docs.optimizely.com",
      "type": "GA release"
    },
    {
      "product": "CMS (SaaS)",
      "date": "Nov 10, 2026",
      "highlight": "UI extensions (sidebar, extensions view, property editors via OCP apps); insert images/video from CMS or DAM in rich text; edit sections in the Visual Builder outline; page-tree picker; ImageSharp 4.",
      "source": "docs.optimizely.com",
      "type": "Enhancement"
    },
    {
      "product": "CMS 13 (PaaS)",
      "date": "Nov 10, 2026",
      "highlight": "CMS.Core 13.6.0: faster Graph Full/Smooth Rebuild sync on asset-heavy sites; fixes for Graph out-of-memory, CMS 12 DAM legacy asset migration and ReadOnly-mode scheduled jobs.",
      "source": "docs.optimizely.com",
      "type": "Enhancement"
    },
    {
      "product": "Feature Experimentation",
      "date": "Nov 10, 2026",
      "highlight": "Build an A/B test rule from an idea with Mark (Flag Idea Builder); FX Governance agent adds confirm-before-apply chat actions.",
      "source": "docs.optimizely.com",
      "type": "Enhancement"
    },
    {
      "product": "Web Experimentation",
      "date": "Nov 2026",
      "highlight": "Mark QA runs for A/B tests (incl. Browser QA via Web Companion for pages behind a login); template creation in the development agent.",
      "source": "docs.optimizely.com",
      "type": "Enhancement"
    },
    {
      "product": "Mark connectors",
      "date": "Nov 2–5, 2026",
      "highlight": "Figma (Nov 2), Klaviyo (Nov 5) and Adobe Workfront beta (Nov 5) remote MCP connectors; default model provider switched to Anthropic (Nov 2).",
      "source": "docs.optimizely.com",
      "type": "GA release / Beta"
    },
    {
      "product": "Security advisory — .NET Brotli",
      "date": "Nov 2, 2026 (updated)",
      "highlight": ".NET Brotli vulnerability advisory updated; pair with the open Node.js advisory (Oct 27) and .NET 8 end of support (Nov 10).",
      "source": "support.optimizely.com",
      "type": "Security advisory"
    },
    {
      "product": "Configured Commerce — Payment Service",
      "date": "Oct 28, 2026 (updated)",
      "highlight": "Move to Spreedly Web Checkout SDK: upgrade to 5.2.2608.722+lts or newer by Dec 31, 2027 (Sep STS highlights cite 5.2.2609+ by Dec 31, 2026 — confirm with Support). iFrame updates stopped Oct 31, 2026.",
      "source": "docs.optimizely.com",
      "type": "Notice"
    },
    {
      "product": "Security advisory — Node.js",
      "date": "Oct 22–27, 2026",
      "highlight": "Node.js 22/24/26 vulnerabilities. DXP: deploy a new package name/version to rebuild containers; move off Node 18/20. Configured Commerce: 5.2.2610.487+sts or 5.2.2608.730+lts. SaaS patched automatically.",
      "source": "support.optimizely.com",
      "type": "Security advisory"
    }
  ],
  "events": [
    {
      "event": "100+ Integrations: a tour of the Campaign Marketplace",
      "when": "Dec 3, 2026 · Online · 45 min",
      "focus": "Connecting Optimizely Campaign with the tools you already use",
      "register": "https://www.optimizely.com/field-notes/events/optimizely-campaign-marketplace/"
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
      "event": "Optimizely Virtual Happy Hour (developer community)",
      "when": "Last Friday of the month · Online",
      "focus": "Community catch-up; confirm the December date on the Academy events page",
      "register": "https://academy.optimizely.com/student/all_events"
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
        "Mark mobile app (announced as 'coming soon' with Desktop)",
        "Voice Mode — hands-free, real-time chat",
        "Human-in-the-loop — native approval checkpoints embedded in workflows",
        "AEM and Adobe Workfront connectors moving from beta toward GA",
        "Shipped Nov: OpenAI provider, Mark Desktop, value tracking, ownership transfer, Mark in the DXP PaaS portal (Nov 20)"
      ],
      "link": "https://www.optimizely.com/product-updates/ai/"
    },
    {
      "product": "Web Experimentation — security hardening",
      "phase": "Committed (Nov 25)",
      "items": [
        "Second-person approval before Project JavaScript and other custom code goes live",
        "Native alerts when code, users, tokens or webhooks change",
        "Review of sign-in, sessions, permissions and tokens against OWASP ASVS 5.0 Level 2",
        "Public docs aligned with the new CSP guidance; securing-implementation guide to be published as a blog",
        "Mandiant final report expected in a few weeks"
      ],
      "link": "https://www.optimizely.com/field-notes/articles/web-experimentation-security-incident-update"
    },
    {
      "product": "Content Management (CMS)",
      "phase": "Now / Next",
      "items": [
        "Opti ID sign-in for the CMS 13 MCP server",
        "More UI extension placements for SaaS (sidebar, extensions view, property editors shipped Nov 10)",
        "Content-model locking and taxonomy/tagging improvements",
        "Shipped Nov: CMS.Core 13.6.0 and 13.7.0, Mark in the PaaS portal, Preview3 API retired (410)"
      ],
      "link": "https://www.optimizely.com/product-updates/content-management/"
    },
    {
      "product": "Content Marketing (CMP)",
      "phase": "Now / Next",
      "items": [
        "Cutting-edge release Nov 29, 2026; standard release Nov 1",
        "Mark image generation — structured, template-based, multi-brand",
        "Mark for managing assets — metadata, alt text, auto-archive",
        "Resource Management (capacity & time tracking); Brand Portal",
        "Omnichannel publishing to SaaS CMS"
      ],
      "link": "https://www.optimizely.com/product-updates/content-marketing/"
    },
    {
      "product": "Configured Commerce",
      "phase": "Coming soon",
      "items": [
        "Next STS: Dec 17 (5.2.2612) — dates may shift; 5.2.2611 (Nov 19) notes pending",
        "Payment Service Token2 hotfix for STS 5.2.2610+ — confirm availability with Support",
        "Payment Service → Spreedly Web Checkout SDK (5.2.2609+ by Dec 31, 2026 per STS highlights; 5.2.2608.722+lts by Dec 31, 2027 per Oct 28 notice)",
        "Legacy build/deployment server retired after the Nov 10–12 incident",
        "Buy-now-pay-later payments; storefront and Admin CSP report-only controls (Sep release)"
      ],
      "link": "https://www.optimizely.com/product-updates/commerce/"
    },
    {
      "product": "Feature Experimentation",
      "phase": "Now / Next",
      "items": [
        "Feature Rollouts — release with experiment-grade measurement",
        "Global holdouts, extending rule-scoped Local holdouts",
        "Bayesian stats engine; Unified Results Page",
        "Shipped Nov 10: Flag Idea Builder; faster Governance agent with chat actions"
      ],
      "link": "https://www.optimizely.com/product-updates/feature-experimentation/"
    },
    {
      "product": "Personalization & Web Experimentation features",
      "phase": "In beta / In development",
      "items": [
        "Developer Mode — full-screen code workspace",
        "Contextual Bandits — deeper insights, audience hand-off",
        "Custom Fields — centralized program source of truth",
        "Optimizely Desktop deprecated Dec 31, 2026 — move to the Visual Editor"
      ],
      "link": "https://www.optimizely.com/product-updates/web-experimentation/"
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
      "title": "After the Optimizely Web Incident: A Partner's Checklist for Securing Experimentation Snippets",
      "why": "Why now: Optimizely's Nov 25 public account gives the facts and best practices; clients want a hands-on, step-by-step plan from their partner (roles, history review, webhooks, kill switch, snippet off payment pages).",
      "audience": "Digital leaders, IT/security, experimentation owners",
      "difficulty": "Intermediate",
      "engagement": 10,
      "uniqueness": 9,
      "priority": 9.5
    },
    {
      "title": "A Strict Content Security Policy for Optimizely Sites: From Report-Only to Enforced in 30 Days",
      "why": "Why now: allow-listing cdn.optimizely.com didn't help and only 15% of affected sites were protected — a practical CSP guide for CMS 12/13 and Configured Commerce is high-demand and evergreen.",
      "audience": "Developers, architects, security teams",
      "difficulty": "Advanced",
      "engagement": 9,
      "uniqueness": 9,
      "priority": 9.0
    },
    {
      "title": "Troubleshooting DXP Deployments with Mark: Ask Mark, Analyze My Site and Failed-Deployment Analysis",
      "why": "Why now: Nov 20 feature with little coverage; shows Mark's value to developers and managed-service teams.",
      "audience": "CMS developers, platform owners, managed services",
      "difficulty": "Intermediate",
      "engagement": 8,
      "uniqueness": 9,
      "priority": 8.5
    },
    {
      "title": "Patch Week Explained: Java4Shell, nginx2root and What Self-Hosted Optimizely Teams Must Do",
      "why": "Why now: Optimizely-managed services are patched, but self-hosted nginx and Java runtimes need action — clear per-environment guidance is missing.",
      "audience": "IT/ops, developers",
      "difficulty": "Intermediate",
      "engagement": 8,
      "uniqueness": 8,
      "priority": 8.0
    },
    {
      "title": "CMS 13.7.0 Upgrade Notes: Graph Delta Sync, Refresh from Graph and DAM in Rich Text",
      "why": "Why now: 13.7.0 changes how pasted images are stored and can stop sites starting on contract mismatches — upgrade teams need a heads-up.",
      "audience": "CMS developers, architects",
      "difficulty": "Advanced",
      "engagement": 7,
      "uniqueness": 9,
      "priority": 8.0
    },
    {
      "title": "Payment Service in Configured Commerce: Token2, Hotfixes and the Web Checkout SDK Deadline",
      "why": "Still open: Token2 fix unconfirmed publicly, 5.2.2611 notes pending and two different deadlines in Optimizely's docs — merchants need one clear plan.",
      "audience": "B2B commerce admins, developers",
      "difficulty": "Intermediate",
      "engagement": 8,
      "uniqueness": 9,
      "priority": 8.0
    },
    {
      "title": "Proving Agent ROI with Mark Value Tracking and Agent Ownership",
      "why": "Still timely: Nov 10 features answer the 'what are agents worth?' question; ownership also matters for governance after the security news.",
      "audience": "Digital leaders, Mark admins",
      "difficulty": "Intermediate",
      "engagement": 8,
      "uniqueness": 8,
      "priority": 7.5
    },
    {
      "title": "Building an Agent-Ready Website on Optimizely CMS 13",
      "why": "Why now: Optimizely's Dec 3 webinar and the GEO Readiness Scorer agent will drive search interest; partners can own the hands-on angle.",
      "audience": "Developers, digital leaders",
      "difficulty": "Advanced",
      "engagement": 8,
      "uniqueness": 7,
      "priority": 7.5
    }
  ],
  "whitepapers": [
    {
      "title": "Trusted Third-Party JavaScript: A Governance Framework for Experimentation, Tag and Personalization Scripts",
      "why": "The Nov 16 incident showed one login could change code on every page; enterprises need a framework covering roles, approvals, CSP, PCI scope, monitoring and kill switches.",
      "audience": "CISOs, IT leaders, digital leaders",
      "difficulty": "Advanced",
      "engagement": 9,
      "uniqueness": 9,
      "priority": 9.0
    },
    {
      "title": "Patch-Ready Optimizely: Runtime and Release Governance for DXP and Configured Commerce",
      "why": "Node.js, .NET Brotli, Java4Shell and nginx2root advisories plus Payment Service deadlines and STS/LTS cadence show why teams need a runtime plan.",
      "audience": "IT leaders, platform owners",
      "difficulty": "Advanced",
      "engagement": 8,
      "uniqueness": 8,
      "priority": 8.0
    },
    {
      "title": "Governing an Agent Workforce: Model Choice, Ownership, Value Tracking and Access in Optimizely Mark",
      "why": "Multi-provider models, Desktop local-file access, connector approvals, ownership and value tracking add up to one enterprise governance story.",
      "audience": "IT/security, digital leaders, legal",
      "difficulty": "Advanced",
      "engagement": 8,
      "uniqueness": 8,
      "priority": 8.0
    }
  ],
  "linkedin": [
    {
      "title": "Allow-listing your vendor's CDN is not a security policy",
      "why": "Short, practical lesson from the Optimizely Web incident: strict script-src/connect-src, enforce don't just report, keep scripts off payment pages.",
      "audience": "Digital leaders, developers, security",
      "engagement": 9,
      "uniqueness": 8
    },
    {
      "title": "Five things to check in your Optimizely Web projects this week",
      "why": "Checklist post: Project JavaScript, users/invites, API tokens, webhooks, project history — with an offer of a Royal Cyber review.",
      "audience": "Experimentation teams, clients",
      "engagement": 9,
      "uniqueness": 8
    },
    {
      "title": "Mark can now tell you why your DXP deployment failed",
      "why": "Quick explainer on Analyze with Mark and Ask Mark in the PaaS portal (Nov 20).",
      "audience": "Developers, platform owners",
      "engagement": 8,
      "uniqueness": 9
    },
    {
      "title": "Self-hosting nginx in front of Optimizely? Patch and restart",
      "why": "Practical alert on nginx2root: upgrade to 1.30.7 / 1.31.9 and fully restart — a reload isn't enough.",
      "audience": "IT/ops",
      "engagement": 7,
      "uniqueness": 8
    },
    {
      "title": "Is your website ready for AI agents? Join Optimizely on Dec 3",
      "why": "Promote the agent-ready website webinar with a Royal Cyber point of view — and a note that agent-ready also means secure.",
      "audience": "Digital leaders, prospects",
      "engagement": 7,
      "uniqueness": 6
    },
    {
      "title": "See it before you order it: 2D product configuration on Configured Commerce",
      "why": "Introduce the new Royal Cyber 2D Configurator accelerator (proven POC): dimensions and parts, colors and materials, and text or logo decoration on a 2D preview. Pair with a short screen recording.",
      "audience": "Manufacturers, distributors, B2B commerce leaders",
      "engagement": 7,
      "uniqueness": 7
    }
  ],
  "competitive": [
    {
      "theme": "Platform security & trust",
      "optimizely": "Web Experimentation incident (Nov 16) contained same day; detailed public account, IOCs, CSP guidance and hardening plan (Nov 25)",
      "competitor": "All script-based testing, tag and personalization tools carry the same supply-chain risk (Kissmetrics, StorifyMe and minute-ly also carried related code)",
      "opportunity": "Lead with transparent remediation and partner-led hardening (CSP, approvals, alerts) — turn the incident into a trust and services conversation"
    },
    {
      "theme": "Agents for platform operations",
      "optimizely": "Mark in the DXP PaaS portal: site analysis and failed-deployment diagnosis (Nov 20)",
      "competitor": "Sitecore and Adobe focus agent messaging on marketers and content supply chains",
      "opportunity": "Position Mark as useful to developers and ops, not only marketing"
    },
    {
      "theme": "Model choice & agent reach",
      "optimizely": "Mark supports Anthropic, Google and OpenAI models; Mark Desktop reaches local files",
      "competitor": "Adobe Creative Agent across Creative Cloud apps; CX Enterprise Coworker in GenStudio",
      "opportunity": "Position Mark as model-neutral and cross-tool — not locked to one vendor's LLM or suite"
    },
    {
      "theme": "AI visibility / agent-ready sites",
      "optimizely": "GEO Readiness Scorer agent, clean markdown for agents (beta), Dec 3 webinar",
      "competitor": "Sitecore MarketingIQ built on Scrunch; Contentstack Agent OS",
      "opportunity": "Publish an agent-ready (and secure) CMS 13 implementation guide around Dec 3"
    },
    {
      "theme": "Agent ROI & governance",
      "optimizely": "Agent value tracking, ownership transfer, private executions, Brand Packs",
      "competitor": "Adobe CX Enterprise Coworker reusable workflows; Salesforce Agentforce (incl. Contentful)",
      "opportunity": "Lead with measurable, owned, on-brand agents — governance and ROI built in"
    }
  ],
  "actions": [
    {
      "n": 1,
      "title": "Run a Web Experimentation security review for every client using Optimizely Web",
      "why": "Check project history for the Nov 16 window, search code for the published IOCs, prune code-editing roles, enforce Opti ID SSO/MFA, revoke unexplained API tokens and webhooks, and confirm each client's affected status with their CSM.",
      "priority": 10,
      "format": "Client advisory + review checklist"
    },
    {
      "n": 2,
      "title": "Roll out Content Security Policy on client sites",
      "why": "Start report-only this week on CMS and Commerce sites, enforce within a month; strict script-src/connect-src with exact Optimizely sources; keep the snippet off payment and login pages.",
      "priority": 9.5,
      "format": "Delivery tickets + CSP template"
    },
    {
      "n": 3,
      "title": "Close out the November security advisories",
      "why": "Self-hosted nginx → 1.30.7 / 1.31.9 with full restart; check self-hosted Java runtimes for Java4Shell; finish Node.js redeploys and .NET 8 exposure.",
      "priority": 9.0,
      "format": "Upgrade plan + tickets"
    },
    {
      "n": 4,
      "title": "Confirm Payment Service status for Configured Commerce clients",
      "why": "Token2 hotfix not confirmed in public notes; deadlines differ between docs. Get each client's version and upgrade path from Optimizely Support.",
      "priority": 8.5,
      "format": "Support ticket + client advisory"
    },
    {
      "n": 5,
      "title": "Publish the snippet-security checklist and CSP guide",
      "why": "Highest-intent topic in the market right now; positions Royal Cyber as a security-minded Optimizely partner.",
      "priority": 8.5,
      "format": "Blog + LinkedIn series"
    },
    {
      "n": 6,
      "title": "Adopt Mark in the PaaS portal for managed DXP clients",
      "why": "Use Analyze with Mark on failed deployments and Analyze my site in support triage; capture time saved for a case study.",
      "priority": 7.5,
      "format": "Internal pilot + case study"
    }
  ],
  "next7": [
    {
      "bold": "List every client running Optimizely Web Experimentation",
      "text": "and complete the security review: Nov 16 project history, IOC search, users/invites, API tokens, webhooks, and CSM confirmation of affected status."
    },
    {
      "bold": "Deploy report-only CSP",
      "text": "on at least the top client sites, and move the Web snippet off payment and login pages where no tests run."
    },
    {
      "bold": "Patch self-hosted nginx and Java runtimes",
      "text": "(nginx 1.30.7 / 1.31.9 with full restart; Java4Shell fixes) and finish Node.js redeploys."
    },
    {
      "bold": "Open a Support ticket on Payment Service Token2 and the 5.2.2611 release",
      "text": "for Configured Commerce clients on STS 5.2.2610+, and confirm which Web Checkout SDK deadline applies."
    },
    {
      "bold": "Plan CMS 13.7.0 upgrades",
      "text": "— test rich-text image handling, Graph Delta Sync and contract/Graph settings (sites won't start on mismatches)."
    },
    {
      "bold": "Try Mark in the PaaS portal",
      "text": "on one DXP project: Ask Mark, Analyze my site, and Analyze with Mark on a failed deployment."
    },
    {
      "bold": "Register for the Dec 3 webinars",
      "text": "(agent-ready website; Campaign Marketplace tour) and decide attendance for Boston Holiday Connect (Dec 9)."
    },
    {
      "bold": "Subscribe the team to status.optimizely.com",
      "text": "and add it to the support runbook, as Optimizely recommends."
    }
  ]
};
