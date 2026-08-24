export const site = {
  name: "Peter H.",
  mark: "PH",
  role: "n8n automation",
  location: "Cologne, DE",
  email: "brief@peterh.studio",
  github: "https://github.com/d0npedro",
  x: "https://x.com/djpeetsounds",
  availability: "Two retainers open for autumn 2026",
};

export const nav = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
] as const;

export type Category =
  | "Operations"
  | "Marketing"
  | "Data"
  | "AI"
  | "Integrations";

export const categories: Array<"All" | Category> = [
  "All",
  "Operations",
  "Marketing",
  "Data",
  "AI",
  "Integrations",
];

export type Project = {
  id: string;
  title: string;
  category: Category;
  year: string;
  stack: string[];
  summary: string;
  hover: string;
  featured?: boolean;
  variant: number;
};

export const projects: Project[] = [
  {
    id: "ledger-rail",
    title: "Ledger Rail",
    category: "Operations",
    year: "2026",
    stack: ["n8n", "Gmail", "lexoffice", "Slack"],
    summary: "Invoice intake that posts itself.",
    hover:
      "Reads invoices from Gmail and Drive, de-duplicates against lexoffice, and posts a daily Slack digest with exceptions only.",
    featured: true,
    variant: 0,
  },
  {
    id: "lead-desk",
    title: "Lead Desk",
    category: "Marketing",
    year: "2025",
    stack: ["n8n", "HubSpot", "OpenAI", "Calendly"],
    summary: "Inbound scored before a human sees it.",
    hover:
      "Typeform and LinkedIn leads are scored, written into HubSpot, and offered a Calendly slot — or parked with a reason.",
    variant: 1,
  },
  {
    id: "shop-pulse",
    title: "Shop Pulse",
    category: "Data",
    year: "2025",
    stack: ["n8n", "Shopify", "Stripe", "BigQuery"],
    summary: "Nightly commerce warehouse, no dashboards to babysit.",
    hover:
      "Shopify and Stripe land in BigQuery every night. Anomaly alerts fire; a Monday Notion brief writes itself.",
    variant: 2,
  },
  {
    id: "support-copilot",
    title: "Support Copilot",
    category: "AI",
    year: "2026",
    stack: ["n8n", "Zendesk", "OpenAI", "Notion"],
    summary: "Drafts in German and English, never auto-sent.",
    hover:
      "Tickets are summarised, retrieved against a Notion knowledge base, and returned as bilingual drafts for an agent to approve.",
    variant: 3,
  },
  {
    id: "onboarding-rail",
    title: "Onboarding Rail",
    category: "Operations",
    year: "2025",
    stack: ["n8n", "Personio", "Workspace", "1Password"],
    summary: "Day-zero access without a checklist.",
    hover:
      "A Personio hire provisions Google Workspace, Slack, 1Password, and a Notion handbook — then confirms in a single thread.",
    variant: 4,
  },
  {
    id: "content-relay",
    title: "Content Relay",
    category: "Marketing",
    year: "2024",
    stack: ["n8n", "RSS", "Slack", "Buffer"],
    summary: "A quiet desk for social drafts.",
    hover:
      "Sources become LinkedIn and X drafts in brand voice, wait for a Slack approval, then schedule through Buffer.",
    variant: 5,
  },
  {
    id: "error-sentinel",
    title: "Error Sentinel",
    category: "Integrations",
    year: "2026",
    stack: ["n8n", "Linear", "PagerDuty"],
    summary: "Failed runs become tickets, not folklore.",
    hover:
      "Watches n8n executions, groups identical failures, and opens Linear issues with the replay payload attached.",
    variant: 6,
  },
  {
    id: "quote-factory",
    title: "Quote Factory",
    category: "Operations",
    year: "2024",
    stack: ["n8n", "Pipedrive", "Dropbox Sign"],
    summary: "Bilingual quotes from a won-stage deal.",
    hover:
      "Pipedrive deals render DE/EN PDF quotes, route for e-sign, and write the signed file back to the record.",
    variant: 7,
  },
];

export const skillGroups = [
  {
    title: "Craft",
    items: [
      "n8n architecture",
      "Error handling & retries",
      "Idempotent writes",
      "Webhook design",
      "JS / TS in n8n",
      "Observability",
    ],
  },
  {
    title: "Platforms",
    items: [
      "Google Workspace",
      "HubSpot / Pipedrive",
      "Shopify / Stripe",
      "Slack",
      "Postgres / BigQuery",
      "OpenAI agents",
    ],
  },
  {
    title: "Practice",
    items: [
      "GDPR-aware flows",
      "DE / EN operations",
      "Runbooks",
      "Handover docs",
      "Retainers",
      "Workshops",
    ],
  },
] as const;

export const briefTypes = [
  "New system",
  "Rescue / rebuild",
  "Retainer",
  "Workshop",
] as const;

export type BriefType = (typeof briefTypes)[number];
