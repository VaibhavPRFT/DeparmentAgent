// ---------------------------------------------------------------------------
// OPTIMIZELY WEEKLY PLAN AGENT — output data
// ---------------------------------------------------------------------------
// This file holds the structured output of the Weekly Plan agent.
// To refresh the dashboard, replace the `weeklyPlan` object below with the
// agent's latest run. Keep the shape the same and the UI updates automatically.
// ---------------------------------------------------------------------------

export type TaskStatus = "todo" | "prog" | "sched" | "done";

export type TaskType =
  | "Blog Post"
  | "Blog"
  | "Whitepaper"
  | "LinkedIn Post"
  | "Internal Milestone"
  | "Review"
  | "Meeting"
  | "Campaign"
  | "Accelerator"
  | "Integration"
  | "Content"
  | "Email"
  | "Webinar";

export interface PlanTask {
  day: string;
  date: string;
  activity: string;
  team: string;
  type: TaskType;
  kpi: string;
  owner: string;
  department: string;
  status: TaskStatus;
}

export interface FocusCard {
  team: string;
  text: string;
}

export interface PlanWeek {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  focus: FocusCard[];
  tasks: PlanTask[];
}

export type Raci = "R" | "A" | "C" | "I" | "";

export interface RaciMatrix {
  roles: string[];
  rows: { deliverable: string; values: Raci[] }[];
}

export interface WeeklyPlan {
  org: string;
  generated: string;
  weeks: PlanWeek[];
  raci: RaciMatrix;
}

export const weeklyPlan: WeeklyPlan = {
  "org": "Royal Cyber",
  "generated": "Nov 29, 2026 IST",
  "weeks": [
    {
      "id": "wk1",
      "label": "Week 1",
      "title": "Royal Cyber — Week 1: Optimizely Web Security Response",
      "subtitle": "Nov 30 – Dec 04, 2026 | Client security reviews after the Nov 16 Web Experimentation incident + snippet-security content",
      "focus": [
        {
          "team": "Practice",
          "text": "Run Web Experimentation security reviews for every client on Optimizely Web (history, IOCs, roles, tokens, webhooks); patch self-hosted nginx / Java."
        },
        {
          "team": "Content",
          "text": "Draft and publish the partner snippet-security checklist blog."
        },
        {
          "team": "Marketing",
          "text": "Client advisory email plus two LinkedIn posts on CSP and the five-point project check."
        },
        {
          "team": "Sales",
          "text": "Offer a no-cost security review to Optimizely Web clients and prospects."
        }
      ],
      "tasks": [
        {
          "day": "Mon",
          "date": "Nov 30",
          "activity": "Kick-off: list all clients on Optimizely Web Experimentation; assign reviewers",
          "team": "Practice Head",
          "type": "Internal Milestone",
          "kpi": "Client list + owners assigned",
          "owner": "Vaibhav",
          "department": "Practice",
          "status": "todo"
        },
        {
          "day": "Mon",
          "date": "Nov 30",
          "activity": "Client advisory email: Web Experimentation incident — what to check now",
          "team": "Marketing",
          "type": "Email",
          "kpi": "Advisory sent to all Optimizely clients",
          "owner": "Pooja",
          "department": "Marketing",
          "status": "todo"
        },
        {
          "day": "Tue",
          "date": "Dec 01",
          "activity": "Security reviews batch 1: project history (Nov 16), IOC search, users/invites, API tokens, webhooks",
          "team": "Senior Architect",
          "type": "Review",
          "kpi": "50% of client projects reviewed",
          "owner": "Vaibhav",
          "department": "Practice",
          "status": "todo"
        },
        {
          "day": "Tue",
          "date": "Dec 01",
          "activity": "Post: 'Allow-listing your vendor's CDN is not a security policy'",
          "team": "Marketing Writer",
          "type": "LinkedIn Post",
          "kpi": "Post published",
          "owner": "Pooja",
          "department": "Marketing",
          "status": "todo"
        },
        {
          "day": "Wed",
          "date": "Dec 02",
          "activity": "Blog: 'After the Optimizely Web Incident: A Partner's Checklist for Securing Experimentation Snippets'",
          "team": "Technical Writer",
          "type": "Blog Post",
          "kpi": "Draft completed",
          "owner": "TBD",
          "department": "Content",
          "status": "todo"
        },
        {
          "day": "Wed",
          "date": "Dec 02",
          "activity": "Patch self-hosted nginx (1.30.7 / 1.31.9, full restart) and Java runtimes (Java4Shell)",
          "team": "Practice",
          "type": "Internal Milestone",
          "kpi": "All self-hosted environments patched",
          "owner": "TBD",
          "department": "Practice",
          "status": "todo"
        },
        {
          "day": "Thu",
          "date": "Dec 03",
          "activity": "Attend Optimizely webinars: agent-ready website + Campaign Marketplace tour",
          "team": "Practice + Marketing",
          "type": "Webinar",
          "kpi": "Notes shared internally",
          "owner": "Zainab",
          "department": "Marketing",
          "status": "todo"
        },
        {
          "day": "Thu",
          "date": "Dec 03",
          "activity": "Security reviews batch 2 + CSM confirmation of each client's affected status",
          "team": "Senior Architect",
          "type": "Review",
          "kpi": "100% of client projects reviewed",
          "owner": "Vaibhav",
          "department": "Practice",
          "status": "todo"
        },
        {
          "day": "Fri",
          "date": "Dec 04",
          "activity": "Blog review & publish: snippet-security checklist",
          "team": "Editor + Architect",
          "type": "Blog Post",
          "kpi": "Published",
          "owner": "TBD",
          "department": "Content",
          "status": "todo"
        },
        {
          "day": "Fri",
          "date": "Dec 04",
          "activity": "Weekly standup: security review status and blockers",
          "team": "All Teams",
          "type": "Review",
          "kpi": "Status logged",
          "owner": "All",
          "department": "All Departments",
          "status": "todo"
        }
      ]
    },
    {
      "id": "wk2",
      "label": "Week 2",
      "title": "Royal Cyber — Week 2: Content Security Policy Rollout",
      "subtitle": "Dec 07 – Dec 11, 2026 | Report-only CSP on client sites + CSP guide and template",
      "focus": [
        {
          "team": "Practice",
          "text": "Deploy report-only CSP on top client CMS and Commerce sites; move the Web snippet off payment and login pages."
        },
        {
          "team": "Content",
          "text": "Publish 'A Strict CSP for Optimizely Sites: Report-Only to Enforced in 30 Days'."
        },
        {
          "team": "Partnerships",
          "text": "Attend Boston Partner Holiday Connect (Dec 9) and share Royal Cyber's security POV."
        },
        {
          "team": "Design",
          "text": "CSP rollout diagram and checklist visuals."
        }
      ],
      "tasks": [
        {
          "day": "Mon",
          "date": "Dec 07",
          "activity": "Build reusable CSP template for CMS 12/13 and Configured Commerce (script-src / connect-src)",
          "team": "Senior Architect",
          "type": "Accelerator",
          "kpi": "Template ready",
          "owner": "Vaibhav",
          "department": "Practice",
          "status": "todo"
        },
        {
          "day": "Tue",
          "date": "Dec 08",
          "activity": "Deploy report-only CSP on top 5 client sites; set up violation reporting",
          "team": "Practice",
          "type": "Integration",
          "kpi": "5 sites in report-only",
          "owner": "TBD",
          "department": "Practice",
          "status": "todo"
        },
        {
          "day": "Tue",
          "date": "Dec 08",
          "activity": "Post: 'Five things to check in your Optimizely Web projects this week'",
          "team": "Marketing Writer",
          "type": "LinkedIn Post",
          "kpi": "Post published",
          "owner": "Pooja",
          "department": "Marketing",
          "status": "todo"
        },
        {
          "day": "Wed",
          "date": "Dec 09",
          "activity": "Blog: strict CSP for Optimizely sites — report-only to enforced in 30 days",
          "team": "Technical Writer",
          "type": "Blog Post",
          "kpi": "Draft completed",
          "owner": "TBD",
          "department": "Content",
          "status": "todo"
        },
        {
          "day": "Wed",
          "date": "Dec 09",
          "activity": "Partner Holiday Connect — Boston",
          "team": "Partnerships",
          "type": "Meeting",
          "kpi": "Attended + contacts logged",
          "owner": "Vaibhav",
          "department": "Partnerships",
          "status": "todo"
        },
        {
          "day": "Thu",
          "date": "Dec 10",
          "activity": "CSP rollout diagram for blog and LinkedIn",
          "team": "Designer",
          "type": "Content",
          "kpi": "Visual ready",
          "owner": "TBD",
          "department": "Design",
          "status": "todo"
        },
        {
          "day": "Fri",
          "date": "Dec 11",
          "activity": "Blog publish: CSP guide",
          "team": "Editor",
          "type": "Blog Post",
          "kpi": "Published",
          "owner": "TBD",
          "department": "Content",
          "status": "todo"
        },
        {
          "day": "Fri",
          "date": "Dec 11",
          "activity": "Weekly standup: all teams report vs targets",
          "team": "All Teams",
          "type": "Review",
          "kpi": "Status logged",
          "owner": "All",
          "department": "All Departments",
          "status": "todo"
        }
      ]
    },
    {
      "id": "wk3",
      "label": "Week 3",
      "title": "Royal Cyber — Week 3: Mark for DXP Operations + CMS 13.7.0",
      "subtitle": "Dec 14 – Dec 18, 2026 | Mark in the PaaS portal pilot, CMS 13.7.0 upgrade notes, Payment Service check",
      "focus": [
        {
          "team": "Practice",
          "text": "Pilot Ask Mark / Analyze with Mark on managed DXP projects; test CMS 13.7.0 upgrade."
        },
        {
          "team": "Content",
          "text": "Publish 'Troubleshooting DXP Deployments with Mark' and CMS 13.7.0 upgrade notes."
        },
        {
          "team": "Commerce",
          "text": "Confirm Payment Service Token2 fix and Web Checkout SDK deadline per client; review Dec 17 STS (5.2.2612)."
        },
        {
          "team": "Marketing",
          "text": "Promote the security content series and the free review offer."
        }
      ],
      "tasks": [
        {
          "day": "Mon",
          "date": "Dec 14",
          "activity": "Pilot Mark in the PaaS portal on 2 managed DXP projects; record time saved",
          "team": "Practice",
          "type": "Integration",
          "kpi": "Pilot complete + metrics captured",
          "owner": "TBD",
          "department": "Practice",
          "status": "todo"
        },
        {
          "day": "Tue",
          "date": "Dec 15",
          "activity": "Blog: 'Troubleshooting DXP Deployments with Mark'",
          "team": "Technical Writer",
          "type": "Blog Post",
          "kpi": "Draft completed",
          "owner": "TBD",
          "department": "Content",
          "status": "todo"
        },
        {
          "day": "Tue",
          "date": "Dec 15",
          "activity": "Post: 'Mark can now tell you why your DXP deployment failed'",
          "team": "Marketing Writer",
          "type": "LinkedIn Post",
          "kpi": "Post published",
          "owner": "Pooja",
          "department": "Marketing",
          "status": "todo"
        },
        {
          "day": "Wed",
          "date": "Dec 16",
          "activity": "Test CMS 13.7.0 upgrade on a sandbox (rich-text images, Graph Delta Sync, contract settings)",
          "team": "Senior Architect",
          "type": "Review",
          "kpi": "Upgrade notes written",
          "owner": "Vaibhav",
          "department": "Practice",
          "status": "todo"
        },
        {
          "day": "Thu",
          "date": "Dec 17",
          "activity": "Configured Commerce: review 5.2.2612 STS notes; confirm Payment Service status per client with Support",
          "team": "Commerce Lead",
          "type": "Review",
          "kpi": "Client status matrix updated",
          "owner": "TBD",
          "department": "Practice",
          "status": "todo"
        },
        {
          "day": "Thu",
          "date": "Dec 17",
          "activity": "Blog publish: Mark for DXP troubleshooting",
          "team": "Editor",
          "type": "Blog Post",
          "kpi": "Published",
          "owner": "TBD",
          "department": "Content",
          "status": "todo"
        },
        {
          "day": "Fri",
          "date": "Dec 18",
          "activity": "Weekly standup: all teams report vs targets",
          "team": "All Teams",
          "type": "Review",
          "kpi": "Status logged",
          "owner": "All",
          "department": "All Departments",
          "status": "todo"
        }
      ]
    },
    {
      "id": "wk4",
      "label": "Week 4",
      "title": "Royal Cyber — Week 4: Whitepaper Sprint (Holiday Week)",
      "subtitle": "Dec 21 – Dec 24, 2026 | 'Trusted Third-Party JavaScript' whitepaper draft; light publishing",
      "focus": [
        {
          "team": "Practice",
          "text": "Draft the 'Trusted Third-Party JavaScript' governance whitepaper."
        },
        {
          "team": "Content",
          "text": "Schedule holiday LinkedIn posts; edit whitepaper sections."
        },
        {
          "team": "Marketing",
          "text": "Year-in-review post: Optimizely 2026 highlights (CMS 13, Mark, security lessons)."
        }
      ],
      "tasks": [
        {
          "day": "Mon",
          "date": "Dec 21",
          "activity": "Whitepaper outline: 'Trusted Third-Party JavaScript' (roles, approvals, CSP, PCI scope, monitoring, kill switch)",
          "team": "Senior Architect",
          "type": "Whitepaper",
          "kpi": "Outline approved",
          "owner": "Vaibhav",
          "department": "Practice",
          "status": "todo"
        },
        {
          "day": "Tue",
          "date": "Dec 22",
          "activity": "Whitepaper draft sections 1–3",
          "team": "Senior Architect",
          "type": "Whitepaper",
          "kpi": "Draft completed",
          "owner": "Vaibhav",
          "department": "Practice",
          "status": "todo"
        },
        {
          "day": "Tue",
          "date": "Dec 22",
          "activity": "Post: 'Optimizely in 2026 — CMS 13, Mark and the lessons of November'",
          "team": "Marketing Writer",
          "type": "LinkedIn Post",
          "kpi": "Post scheduled",
          "owner": "Zainab",
          "department": "Marketing",
          "status": "todo"
        },
        {
          "day": "Wed",
          "date": "Dec 23",
          "activity": "Week 1 CSP violation review: tune policies on report-only sites",
          "team": "Practice",
          "type": "Review",
          "kpi": "Policies tuned",
          "owner": "TBD",
          "department": "Practice",
          "status": "todo"
        },
        {
          "day": "Thu",
          "date": "Dec 24",
          "activity": "Async standup: holiday coverage and status",
          "team": "All Teams",
          "type": "Review",
          "kpi": "Status logged",
          "owner": "All",
          "department": "All Departments",
          "status": "todo"
        }
      ]
    },
    {
      "id": "wk5",
      "label": "Week 5",
      "title": "Royal Cyber — Week 5: Year-End Close-Out",
      "subtitle": "Dec 28, 2026 – Jan 01, 2027 | Optimizely Desktop deprecation (Dec 31), whitepaper review, Q1 planning",
      "focus": [
        {
          "team": "Practice",
          "text": "Confirm no client depends on Optimizely Desktop (deprecated Dec 31); finish whitepaper draft."
        },
        {
          "team": "Marketing",
          "text": "Plan Q1 2027 content calendar from the latest trend report."
        },
        {
          "team": "Sales",
          "text": "Follow up on security-review leads."
        }
      ],
      "tasks": [
        {
          "day": "Mon",
          "date": "Dec 28",
          "activity": "Check clients for Optimizely Desktop usage; move to the Visual Editor before Dec 31",
          "team": "Practice",
          "type": "Review",
          "kpi": "All clients confirmed",
          "owner": "TBD",
          "department": "Practice",
          "status": "todo"
        },
        {
          "day": "Tue",
          "date": "Dec 29",
          "activity": "Whitepaper draft sections 4–6 + Practice Head review",
          "team": "Senior Architect",
          "type": "Whitepaper",
          "kpi": "Full draft reviewed",
          "owner": "Vaibhav",
          "department": "Practice",
          "status": "todo"
        },
        {
          "day": "Wed",
          "date": "Dec 30",
          "activity": "Q1 2027 content calendar draft",
          "team": "Marketing",
          "type": "Internal Milestone",
          "kpi": "Calendar drafted",
          "owner": "Pooja",
          "department": "Marketing",
          "status": "todo"
        },
        {
          "day": "Wed",
          "date": "Dec 30",
          "activity": "Follow up on security-review leads; log opportunities",
          "team": "Sales",
          "type": "Campaign",
          "kpi": "Leads followed up",
          "owner": "TBD",
          "department": "Sales",
          "status": "todo"
        },
        {
          "day": "Thu",
          "date": "Dec 31",
          "activity": "Async standup: year-end status",
          "team": "All Teams",
          "type": "Review",
          "kpi": "Status logged",
          "owner": "All",
          "department": "All Departments",
          "status": "todo"
        }
      ]
    },
    {
      "id": "wk6",
      "label": "Week 6",
      "title": "Royal Cyber — Week 6: Enforce CSP + Whitepaper Launch",
      "subtitle": "Jan 04 – Jan 08, 2027 | Move report-only CSP to enforced; publish whitepaper; Agent ROI content",
      "focus": [
        {
          "team": "Practice",
          "text": "Switch tuned client sites from report-only to enforced CSP; add webhook-based change alerts on Web projects."
        },
        {
          "team": "Content",
          "text": "Publish the whitepaper and the Agent ROI (value tracking + ownership) blog."
        },
        {
          "team": "Design",
          "text": "Final whitepaper layout."
        },
        {
          "team": "Marketing",
          "text": "Whitepaper launch campaign: LinkedIn + email to Optimizely clients and prospects."
        }
      ],
      "tasks": [
        {
          "day": "Mon",
          "date": "Jan 04",
          "activity": "Enforce CSP on tuned client sites; set up project webhooks / scheduled checks for code changes",
          "team": "Practice",
          "type": "Integration",
          "kpi": "Sites enforced + alerts live",
          "owner": "TBD",
          "department": "Practice",
          "status": "todo"
        },
        {
          "day": "Tue",
          "date": "Jan 05",
          "activity": "Finalise & design 'Trusted Third-Party JavaScript' whitepaper",
          "team": "Designer",
          "type": "Internal Milestone",
          "kpi": "Design ready",
          "owner": "TBD",
          "department": "Design",
          "status": "todo"
        },
        {
          "day": "Wed",
          "date": "Jan 06",
          "activity": "Blog: 'Proving Agent ROI with Mark Value Tracking and Agent Ownership'",
          "team": "Content Writer",
          "type": "Blog Post",
          "kpi": "Draft completed",
          "owner": "TBD",
          "department": "Content",
          "status": "todo"
        },
        {
          "day": "Thu",
          "date": "Jan 07",
          "activity": "Whitepaper launch: LinkedIn post + email to Optimizely client base",
          "team": "Marketing",
          "type": "Campaign",
          "kpi": "Whitepaper live + email sent",
          "owner": "Pooja",
          "department": "Marketing",
          "status": "todo"
        },
        {
          "day": "Fri",
          "date": "Jan 08",
          "activity": "Weekly standup: all teams report vs targets",
          "team": "All Teams",
          "type": "Review",
          "kpi": "Status logged",
          "owner": "All",
          "department": "All Departments",
          "status": "todo"
        }
      ]
    }
  ],
  "raci": {
    "roles": [
      "Practice Head",
      "Senior Architect",
      "Technical Writer",
      "Content Writer",
      "Marketing Writer",
      "Editor",
      "Designer",
      "Marketing Team",
      "Sales",
      "Partnerships"
    ],
    "rows": [
      {
        "deliverable": "Blog Posts (technical)",
        "values": [
          "A",
          "C",
          "R",
          "",
          "",
          "R",
          "",
          "I",
          "",
          ""
        ]
      },
      {
        "deliverable": "Blog Posts (marketing)",
        "values": [
          "I",
          "C",
          "",
          "R",
          "",
          "R",
          "",
          "A",
          "",
          ""
        ]
      },
      {
        "deliverable": "Whitepapers",
        "values": [
          "A",
          "R",
          "",
          "",
          "",
          "C",
          "C",
          "I",
          "",
          ""
        ]
      },
      {
        "deliverable": "LinkedIn Posts",
        "values": [
          "I",
          "C",
          "C",
          "",
          "R",
          "",
          "C",
          "A",
          "",
          ""
        ]
      },
      {
        "deliverable": "Architecture Visuals",
        "values": [
          "I",
          "C",
          "R",
          "",
          "",
          "",
          "R",
          "A",
          "",
          ""
        ]
      },
      {
        "deliverable": "Internal Milestones / Retros",
        "values": [
          "A",
          "C",
          "I",
          "I",
          "I",
          "I",
          "I",
          "R",
          "I",
          "I"
        ]
      },
      {
        "deliverable": "Migration Accelerators",
        "values": [
          "A",
          "R",
          "I",
          "",
          "",
          "",
          "",
          "I",
          "C",
          ""
        ]
      },
      {
        "deliverable": "Campaign Launches",
        "values": [
          "I",
          "C",
          "",
          "",
          "C",
          "",
          "C",
          "R",
          "A",
          ""
        ]
      },
      {
        "deliverable": "Partnership Meetings",
        "values": [
          "C",
          "C",
          "",
          "",
          "",
          "",
          "",
          "I",
          "I",
          "R"
        ]
      },
      {
        "deliverable": "Weekly Standups",
        "values": [
          "A",
          "R",
          "R",
          "R",
          "R",
          "R",
          "R",
          "R",
          "I",
          "I"
        ]
      }
    ]
  }
};
