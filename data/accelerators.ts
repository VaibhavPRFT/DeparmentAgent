// ---------------------------------------------------------------------------
// ROYAL CYBER ACCELERATORS — Optimizely Center of Excellence
// ---------------------------------------------------------------------------
// Curated catalogue of Royal Cyber's Optimizely accelerators. The /accelerators
// page is a landing grid of summary cards; each card links to a dedicated
// detail page at /accelerators/<slug>. An optional `video` embeds a walkthrough
// on the detail page. Keep the shape stable; the deploy agent regenerates this
// file from accelerators.json|.docx|.xlsx as "this header + the JSON object".
// ---------------------------------------------------------------------------

export interface AccelBenefit {
  title: string;
  text: string;
}

export interface AccelChallenge {
  title: string;
  text: string;
}

export interface AccelVideo {
  url: string;          // YouTube link, or a file in /public such as "/videos/demo.mp4"
  title?: string;
  poster?: string;      // preview image for hosted files
}

export interface Accelerator {
  n: string;            // "01"
  slug: string;         // anchor id / detail-page route, e.g. "optimizely-mcp-server"
  name: string;         // "Optimizely MCP Server"
  category: string;     // "B2B Commerce · Conversational AI"
  tagline: string;      // one-line positioning
  maturity: string;     // "Live pilot" | "In production" | "Production-ready"
  customerValue: string;// headline customer outcome
  overview: string;     // longer description
  benefits: AccelBenefit[];
  technical: string[];  // technical standpoint
  challenge: AccelChallenge;
  resolves: string[];   // how the accelerator resolves the challenge
  idealCustomer: string;
  signals: string[];
  valueOptimizely: string;
  valueRoyalCyber: string;
  video?: AccelVideo;   // optional walkthrough video shown on the detail page
}

export interface AcceleratorsData {
  org: string;
  title: string;
  heading: string;
  intro: string;
  generated: string;
  items: Accelerator[];
}

export const accelerators: AcceleratorsData = {
  "org": "Royal Cyber",
  "title": "Royal Cyber Accelerators",
  "heading": "Six Accelerators, Built for Customer Value",
  "intro": "Each accelerator extends Optimizely with applied AI, analytics, automation, personalization and visual product configuration — and answers a real customer pain. Built and proven by the Royal Cyber Optimizely Center of Excellence, they shorten time-to-value across B2B commerce, content management, analytics, digital asset management, retail personalization and product configuration.",
  "generated": "Dec 29, 2026",
  "items": [
    {
      "n": "01",
      "slug": "optimizely-mcp-server",
      "name": "Optimizely MCP Server",
      "category": "B2B Commerce · Conversational AI",
      "tagline": "AI-powered product discovery & order submission",
      "maturity": "Live pilot",
      "customerValue": "Buyers self-serve faster, with fewer support calls.",
      "overview": "An MCP server layer on Configured Commerce lets buyers search in plain language, get contract pricing, and place orders through conversation — turning a large B2B catalog into a guided, AI-native ordering experience.",
      "benefits": [
        {
          "title": "AI-Driven Search",
          "text": "Describe needs in plain English — no menus or SKU lists."
        },
        {
          "title": "Conversational Ordering",
          "text": "Search, select and checkout all through dialogue."
        },
        {
          "title": "Customer-Specific Pricing",
          "text": "Each buyer's contract pricing is applied automatically."
        },
        {
          "title": "Reduced Service Load",
          "text": "Fewer routine order calls and emails reach reps."
        }
      ],
      "technical": [
        "MCP layer integrated with Configured Commerce",
        "Live pilot running inside Microsoft Teams",
        "Non-catalog add-to-cart via photo upload"
      ],
      "challenge": {
        "title": "Slow Product Discovery",
        "text": "Large B2B catalogs and manual order entry stretch sales cycles and tie up CSR teams."
      },
      "resolves": [
        "Conversational search replaces manual catalog navigation.",
        "Plain-language ordering removes manual entry for buyers and CSRs.",
        "Order status, stock and pricing are answered instantly in chat.",
        "Non-catalog parts are added by photo upload."
      ],
      "idealCustomer": "Mid-to-large B2B distributors and manufacturers on Configured Commerce with complex catalogs, contract pricing, and busy CSR teams.",
      "signals": [
        "Large or complex B2B catalog",
        "High volume of phone / email orders",
        "Customer-specific contract pricing",
        "Microsoft Teams already used day-to-day"
      ],
      "valueOptimizely": "An AI-native ordering experience that differentiates Configured Commerce and deepens platform usage.",
      "valueRoyalCyber": "Accelerator-led implementation plus managed services across new channels and catalogs.",
      "video": {
        "url": "https://www.youtube.com/watch?v=emiG2GzLBMo",
        "title": "Optimizely MCP with Microsoft-Copilot"
      }
    },
    {
      "n": "02",
      "slug": "cms-upgrade-modernization",
      "name": "CMS Upgrade Modernization",
      "category": "Digital Experience · Platform Modernization",
      "tagline": "CMS 11 → 12 → 13 with intelligent automation",
      "maturity": "Production-ready",
      "customerValue": "Weeks of upgrade effort cut to under a day.",
      "overview": "An automated framework carries Optimizely CMS through the 11 → 12 → 13 upgrade path with intelligent compatibility checks — far less manual effort and materially lower migration risk.",
      "benefits": [
        {
          "title": "Reduced Upgrade Risk",
          "text": "Compatibility issues are surfaced before migration begins."
        },
        {
          "title": "Faster Delivery",
          "text": "Less manual code review and regression testing."
        },
        {
          "title": "Future-Proof Platform",
          "text": "Lands on a cloud-native, secure, current platform."
        }
      ],
      "technical": [
        "Automated CMS 11 → 12 → 13 framework",
        "Pre-migration compatibility scanning",
        "Less manual review and regression effort"
      ],
      "challenge": {
        "title": "Aging Platforms",
        "text": "Legacy CMS versions raise security risk and maintenance cost."
      },
      "resolves": [
        "Compatibility checks find breaking changes up front.",
        "Automation cuts manual review across 11 → 12 → 13.",
        "Moves customers onto a cloud-native, secure platform.",
        "Lowers risk and effort, shortening time-to-value."
      ],
      "idealCustomer": "Optimizely CMS customers on CMS 11 or early 12, facing rising cost or support deadlines, who want CMS 13 without a risky rebuild.",
      "signals": [
        "Running CMS 11 or early CMS 12",
        "Concerned about end-of-support",
        "Limited capacity for a manual upgrade",
        "Wants newer cloud-native capability"
      ],
      "valueOptimizely": "Moves customers to the latest supported CMS, reducing legacy support and lifting adoption.",
      "valueRoyalCyber": "Defined-scope upgrade engagements plus follow-on enhancement and optimization."
    },
    {
      "n": "03",
      "slug": "power-bi-integration",
      "name": "Power BI Integration",
      "category": "Analytics & Reporting · Configured Commerce",
      "tagline": "Real-time dashboards inside Configured Commerce",
      "maturity": "In production",
      "customerValue": "One trusted set of numbers, faster decisions.",
      "overview": "Commerce, ERP and inventory data are unified into one connected dataset and surfaced as live Power BI dashboards inside Configured Commerce — replacing scheduled pulls and disconnected exports.",
      "benefits": [
        {
          "title": "Single Source of Truth",
          "text": "Commerce, ERP and inventory unified into one dataset."
        },
        {
          "title": "Real-Time Visibility",
          "text": "Revenue, orders and inventory update live."
        },
        {
          "title": "Executive Scorecards",
          "text": "Leadership views built into the commerce platform."
        }
      ],
      "technical": [
        "Power BI embedded inside Configured Commerce",
        "Live client in production today",
        "Replaces scheduled pulls with live data"
      ],
      "challenge": {
        "title": "Limited Reporting Visibility",
        "text": "Commerce, ERP and inventory data sit in separate tools."
      },
      "resolves": [
        "Unifies commerce, ERP and inventory — no manual exports.",
        "Live dashboards replace scheduled, batch reporting.",
        "Executive scorecards give one trusted set of numbers.",
        "Operations and BI reporting run from one platform."
      ],
      "idealCustomer": "Configured Commerce customers running ERP and inventory in separate systems, where teams rely on manual or scheduled reports.",
      "signals": [
        "Commerce, ERP, inventory in separate systems",
        "Manual or scheduled reporting cycles",
        "Leadership asks for 'one number'",
        "Existing or planned Power BI investment"
      ],
      "valueOptimizely": "Positions Configured Commerce as an operational hub, keeping analytics on the platform.",
      "valueRoyalCyber": "Data-integration and dashboard engagements plus recurring scorecard and report work."
    },
    {
      "n": "04",
      "slug": "dam-bulk-upload-automation",
      "name": "DAM Bulk Upload Automation",
      "category": "Digital Asset Management · AI Tagging",
      "tagline": "Automated asset onboarding with metadata",
      "maturity": "Production-ready",
      "customerValue": "Assets live in hours, not weeks.",
      "overview": "AI-assisted tagging brings thousands of assets into Optimizely DAM in hours, applying consistent categories, keywords and taxonomy automatically as files are ingested.",
      "benefits": [
        {
          "title": "Hours, Not Weeks",
          "text": "Rapid migration of large asset libraries into DAM."
        },
        {
          "title": "Consistent Metadata",
          "text": "Categories, keywords and taxonomy applied automatically."
        },
        {
          "title": "Improved Searchability",
          "text": "Teams find the right asset on the first search."
        }
      ],
      "technical": [
        "AI tagging engine during bulk ingestion",
        "Categories and taxonomy applied at upload",
        "Built for large-volume libraries"
      ],
      "challenge": {
        "title": "Asset Governance Gaps",
        "text": "Manual uploads and inconsistent metadata make assets hard to find."
      },
      "resolves": [
        "Bulk automation replaces one-by-one uploads.",
        "AI tagging applies consistent metadata automatically.",
        "Consistent metadata improves search accuracy.",
        "Reduces ongoing manual governance overhead."
      ],
      "idealCustomer": "Optimizely DAM customers and prospects with large or growing libraries, multiple contributing teams, and inconsistent metadata.",
      "signals": [
        "Large or fast-growing asset library",
        "Multiple teams contributing assets",
        "Inconsistent metadata or taxonomy",
        "Migrating from legacy DAM or shared drives"
      ],
      "valueOptimizely": "Accelerates DAM adoption and time-to-value, supporting attach and renewal.",
      "valueRoyalCyber": "Migration and onboarding plus ongoing taxonomy and governance services."
    },
    {
      "n": "05",
      "slug": "loyalty-tier-homepage-personalization",
      "name": "Loyalty-Tier Homepage Personalization",
      "category": "Retail Commerce · Personalization",
      "tagline": "One homepage, every loyalty tier served its own message",
      "maturity": "Proven POC",
      "customerValue": "Loyal members see their own homepage the moment they sign in, and campaigns go live in hours, not sprints.",
      "overview": "On most Salesforce Commerce Cloud sites, the homepage doesn't change when a loyal customer signs in: Gold and Platinum members get the same hero as an anonymous visitor, and every new campaign means another page build and another dev ticket. Royal Cyber's accelerator runs every campaign on one Optimizely homepage template. A real Salesforce sign-in picks Public, Silver, Gold or Platinum content on the server before the page is sent, ad and email interest carries through to the homepage, and Marketing owns the copy in Optimizely. In the POC it passed 12 of 12 content checks, a 600-case regression and 30 of 30 journey tests on real SFCC accounts, with content lookups as fast as 43 ms.",
      "benefits": [
        {
          "title": "One Template, Every Campaign",
          "text": "Washer, TV, laundry and living-room promotions all share one Optimizely homepage layout — new campaigns are content entries, not page builds."
        },
        {
          "title": "A Message for Every Tier",
          "text": "Public, Silver, Gold and Platinum content is chosen on the server before the page is sent, so there's no flicker and no wrong banner first."
        },
        {
          "title": "Ad & Email Interest Carries Through",
          "text": "40 interest personas × 5 creative themes = 200 combinations mapped onto the same homepage template."
        },
        {
          "title": "Marketing Owns the Copy",
          "text": "Edit one headline in Optimizely and publish; pricing, images and links stay locked, and drafts stay hidden from real customers."
        }
      ],
      "technical": [
        "Server-side content selection from the utm tag plus the shopper's Salesforce sign-in and loyalty tier — matching content in the first HTML",
        "Optimizely campaign template with separate Public, Silver, Gold and Platinum experiences; only headline, text, banner, button and destination change",
        "Three delivery paths on one content ID: Optimizely template (685 ms), published JSON (70 ms), MongoDB snapshot (43 ms)",
        "ImageKit DAM for approved, hosted campaign banners",
        "Optimizely Web runs in the background for audience matching and measurement — never swaps the hero after render, so no flicker or hydration errors",
        "Tier can't be forced through the URL; signing out returns the public message",
        "Validated: 12/12 content-selection checks, 600-case regression on the 200 interest mappings, 30/30 HTTP journeys on real SFCC accounts; publish verified across Optimizely, JSON and MongoDB in 113 s"
      ],
      "challenge": {
        "title": "Loyal Customers See the Anonymous Page",
        "text": "Platinum members get the same hero as a first-time visitor, every campaign is a new build and dev ticket, client-side swaps cause flicker, and Marketing waits on developers to change one headline."
      },
      "resolves": [
        "One template carries every campaign, so new promotions need no new page builds or QA cycles.",
        "Tier content is selected on the server before HTML is sent, protecting Core Web Vitals and SEO.",
        "Interest (from the ad or email tag) and loyalty tier (from the account) are kept as separate signals, so targeting rules don't collide.",
        "Marketing edits copy with prices, images and links locked; drafts stay hidden and every channel is checked against one content ID."
      ],
      "idealCustomer": "Retailers on Salesforce Commerce Cloud with a tiered loyalty programme and frequent campaigns, who want loyalty-aware homepages without a new build for every promotion.",
      "signals": [
        "Tiered loyalty programme (e.g. Silver, Gold, Platinum)",
        "Same homepage for members and anonymous visitors",
        "Every campaign needs a page build and a dev ticket",
        "Client-side personalization causing flicker or Core Web Vitals issues",
        "Paid and email traffic landing on a generic homepage"
      ],
      "valueOptimizely": "Puts Optimizely CMS and Web Experimentation at the centre of retail homepage personalization on Salesforce Commerce Cloud, opening a new storefront use case.",
      "valueRoyalCyber": "Optimizely Silver Solution Partner with in-house commerce engineers: an 8-minute walkthrough on a 30-minute call, a fit check against the customer's tiers and top campaigns, then a one-campaign pilot measured against an A/B holdback."
    },
    {
      "n": "06",
      "slug": "2d-configurator",
      "name": "2D Configurator",
      "category": "B2B Commerce · Product Configuration",
      "tagline": "Configure, color and decorate products on a live 2D preview",
      "maturity": "Proven POC",
      "customerValue": "Buyers see what they are ordering before they order it.",
      "overview": "The 2D Configurator brings visual product configuration to Optimizely Configured Commerce. Buyers choose dimensions and parts, pick colors and materials, and add text, logos or artwork, with a flat 2D preview that reflects their choices — so made-to-order products can be specified online instead of over email.",
      "benefits": [
        {
          "title": "Decorate Products",
          "text": "Add text, logos or artwork and see them placed on the product."
        },
        {
          "title": "Colors & Materials",
          "text": "The product image updates as options are chosen."
        },
        {
          "title": "Dimensions & Parts",
          "text": "Rules guide buyers to valid sizes and components, shown as a 2D drawing."
        },
        {
          "title": "Clearer Specifications",
          "text": "Buyers review their choices visually before they commit."
        }
      ],
      "technical": [
        "Built for Optimizely Configured Commerce",
        "2D product preview that updates with each selection",
        "Rule-based dimension and component options",
        "Text, logo and artwork decoration on the product image"
      ],
      "challenge": {
        "title": "Custom Products Are Hard to Buy Online",
        "text": "Static images and long option lists don't show what a configured product will look like, so buyers fall back on emails, calls and repeated proofs."
      },
      "resolves": [
        "A visual preview replaces guesswork from static images and option lists.",
        "Configuration rules steer buyers away from invalid combinations.",
        "Colors, materials and decoration are chosen in one guided flow.",
        "Buyers specify the product themselves, reducing back-and-forth."
      ],
      "idealCustomer": "Manufacturers and distributors on Configured Commerce selling made-to-order, configurable or decorated products that are still specified by phone, email or PDF.",
      "signals": [
        "Made-to-order or configurable products",
        "Logo, text or artwork personalization",
        "Many color, material or size options",
        "Custom orders handled by phone, email or PDF"
      ],
      "valueOptimizely": "Extends Configured Commerce to visually configured and decorated products, opening more made-to-order use cases.",
      "valueRoyalCyber": "Pilot engagements on a chosen product line, followed by rollout, rule setup and catalog onboarding services.",
      "video": {
        "url": "/videos/2d-configurator-demo.mp4",
        "title": "2D Configurator: product personalization demo",
        "poster": "/videos/2d-configurator-demo-poster.jpg"
      }
    }
  ]
}
;
