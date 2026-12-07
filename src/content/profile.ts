export type Link = {
  label: string;
  href: string;
  handle: string;
};

export type ExternalLink = {
  label: string;
  href: string;
};

export type Role = {
  role: string;
  company: string;
  links?: ExternalLink[];
  start: string;
  end: string;
  location: string;
  blurb: string;
  highlights: string[];
  stack: string[];
  metric?: { value: string; label: string };
  caseStudy?: string;
  /** Month a contract with the same company ran to after the employed role ended, e.g. "Apr 2025". */
  contractUntil?: string;
  /** Employment type and setup, e.g. "Permanent · Remote". */
  engagement?: string;
  /** Team Juan led in the role, e.g. "Led a team of 7+ engineers". */
  team?: string;
  /** Extra detail for the CV generator only (not shown on the site). Taken from about-me.md. */
  cv?: { company?: string; highlights?: string[] };
};

export type EarlierRole = {
  company: string;
  location: string;
  roles: { text: string; link?: ExternalLink }[];
};

export type Project = {
  name: string;
  description: string;
  stack: string[];
  /** A GitHub repository, or the project's own site. */
  href: string;
  /** A live demo, for a project with its own site. */
  demo?: string;
  /** A page of its own at /work/<slug>, for projects with enough real material to fill one. */
  page?: ProjectPage;
};

/** A project's own page: search copy, the opening, a facts plate and the long read. */
export type ProjectPage = {
  slug: string;
  seoTitle: string;
  metaDescription: string;
  /** One short line under the name on the share card. */
  tagline: string;
  lede: string;
  facts: { label: string; value: string }[];
  sections: ArticleSection[];
};

export type ServiceLane = "edge" | "core" | "worker";

export type Service = {
  name: string;
  lane: ServiceLane;
  role: string;
  tech: string[];
};

export type Flow = {
  id: string;
  title: string;
  summary: string;
  steps: { actor: string; text: string }[];
  backoff?: number[];
};

/** One section of a long-form page: an anchor id, a heading and its paragraphs. */
export type ArticleSection = {
  id: string;
  title: string;
  paragraphs: string[];
};

/** A link to one section of a long read, as the contents row and the section rail list it. */
export type SectionLink = Pick<ArticleSection, "id" | "title">;

/**
 * The full case study's own page. Declared up here because `experience` links to it and is declared
 * before `caseStudy`. next.config.ts imports it too, so this file stays free of imports: anything it imported
 * would be loaded with the config.
 */
export const caseStudyPath = "/case-study/wyzetalk-next";

/** Where Juan is based. The display strings below and the JSON-LD address are all built from this. */
const address = { locality: "Plettenberg Bay", region: "Western Cape", country: "ZA", countryName: "South Africa" };

export const profile = {
  name: "Juan Botha",
  firstName: "Juan",
  lastName: "Botha",
  title: "Lead Backend Engineer",
  location: `${address.locality}, ${address.region}, ${address.countryName}`,
  address,
  timezone: "Africa/Johannesburg",
  available: true,
  availability: "Open to select opportunities",
  /** Shown in the hero legend's Work row and at the top of the CV. */
  workMode: "Remote · UTC+2",
  notice: "1 month's notice",
  /** Core stack, shown in the hero legend's Stack row and on the share image. */
  stack: ["TypeScript", "Node.js", "Kafka", "MongoDB", "Kubernetes"],
  experienceYears: "12+ yrs",
  /** Practical terms agencies ask about, shown on About's Working terms plate. The chat assistant answers from about-me.md. */
  terms: {
    // U+2011 non-breaking hyphen keeps "fixed‑term" on one line.
    engagement: "Permanent, B2B contract, fixed\u2011term or EOR",
    rightToWork: "South African citizen; remote via B2B or EOR",
    rate: "On request",
    response: "I reply within 24 hours (UTC+2)",
  },
  tagline: "I design and build event-driven backend platforms that are reliable, observable and built to scale.",
  /** Search and link-preview description; LinkedIn recommends at least 100 characters. */
  metaDescription:
    "Lead Backend Engineer in South Africa. I design and build event-driven TypeScript and Node.js platforms that are reliable, observable and built to scale.",
  /** Hero line, in the voice of the electrical trade Juan came from. */
  lede: "I design event-driven backend platforms the way I wired boards: know the load, plan for the fault, label every circuit.",
  summary: [
    "Backend engineer with 12+ years of experience building software. My background is in electrical engineering, and I still approach systems the same way: understand the load, design for failure and document every circuit.",
    "I work primarily in TypeScript on Node.js, with Go, Python and C++ where a problem calls for them. I specialise in distributed, event-driven architecture: multi-tenant platforms, multi-region data sync infrastructure, typed service contracts, and the observability and cost visibility that keep them dependable. I have led ground-up platform rebuilds and supported large multi-region production estates. I currently lead a TypeScript platform rebuild at Alpha7x, and I am the founder of WrenchEase, a workshop management system for small vehicle repair workshops.",
  ],
  links: {
    email: {
      label: "Email",
      href: "mailto:juanbo.home@gmail.com",
      handle: "juanbo.home@gmail.com",
    },
    github: {
      label: "GitHub",
      href: "https://github.com/EspressoTrip-v2",
      handle: "EspressoTrip-v2",
    },
    linkedin: {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/juan-b-14b1b6138",
      handle: "in/juan-b-14b1b6138",
    },
  } satisfies Record<string, Link>,
};

export const experience: Role[] = [
  {
    role: "Lead Backend Engineer",
    company: "Alpha7x",
    links: [{ label: "Alpha7x", href: "https://alpha7x.com" }],
    start: "Jun 2026",
    end: "Present",
    location: "Plettenberg Bay, ZA",
    engagement: "Contract · Remote",
    team: "Leading a team of 2–3 engineers",
    blurb: "Trust infrastructure for mortgage assets.",
    highlights: [
      "Leading the rebuild of a legacy .NET backend as TypeScript services on Fastify, with Zod-typed contracts and generated OpenAPI documentation.",
      "Designed Kafka event flows across the backend, import, communication, orders and response services, with retry and version-conflict handling for tenant events.",
      "Built the import pipeline: authenticated document uploads into MongoDB GridFS, BullMQ background workflows and pluggable Azure, AWS and FTP storage providers.",
      "Created @alpha7x/common-ts, the shared ESM contracts package for roles, identity, Kafka topics and error schemas, published to a private Azure Artifacts feed.",
      "Delivering to AKS through ArgoCD GitOps, with a standard Minikube, Skaffold and Docker Compose development environment across services.",
    ],
    stack: [
      "TypeScript",
      "Fastify",
      "Zod",
      "Kafka",
      "MongoDB",
      "BullMQ",
      "Redis",
      "Keycloak",
      "Datadog",
      "AKS",
      "ArgoCD",
    ],
    cv: {
      company:
        "Trust infrastructure for mortgage assets: AI agents run quality-control checks on mortgage loans (post-close QC, appraisal review, post-settlement checks) and people review the evidence.",
      highlights: [
        "Built the multi-tenant core platform API on Fastify with a database per tenant, Zod-typed schemas, generated OpenAPI documentation and an internal service-to-service API secured with inter-service JWTs.",
        "Implemented Keycloak authentication and role-based access control, including programmatic tenant provisioning of identity realms, identity providers and login flows.",
        "Added real-time progress updates to the UI with Socket.IO and a Redis adapter, authenticated with Keycloak tokens that refresh on long-lived connections.",
        "Wrote the communication service, which consumes Kafka events and sends templated email through a provider factory, and scaffolded the orders and response services.",
        "Set engineering standards across services: Vitest with in-memory MongoDB, conventional commits with commitlint and Husky, and shared guidance for AI coding agents.",
      ],
    },
  },
  {
    role: "Founder",
    company: "WrenchEase",
    links: [
      { label: "getwrenchease.com", href: "https://www.getwrenchease.com" },
      { label: "Try the demo", href: "https://demo.getwrenchease.com" },
    ],
    start: "Apr 2026",
    end: "Present",
    location: "Plettenberg Bay, ZA",
    blurb: "Workshop management for small, independent vehicle repair workshops.",
    cv: {
      company:
        "Workshop management for small, independent vehicle repair workshops. getwrenchease.com, with a live demo at demo.getwrenchease.com.",
    },
    highlights: [
      "Designed and built the whole product: job cards from intake to invoice, stock that drops as parts are used, messages between admins and mechanics, invoices sent by email or WhatsApp, and white-label branding.",
      'Designed it for mechanics who aren\'t confident with technology, on shared iPads used with gloved hands: name-and-PIN sign-in, large touch targets, plain words and "Show me how" walkthroughs for every part of the workshop.',
      "Built it with Claude Code under my own plan, build, review and walkthrough workflow, with 250+ unit and Playwright browser tests on WebKit and Chromium and axe checks to WCAG 2.2 AA.",
    ],
    stack: [
      "TypeScript",
      "React",
      "Vite",
      "Tailwind CSS",
      "TanStack Query",
      "Radix UI",
      "Vitest",
      "Playwright",
      "Docker",
      "Kubernetes",
    ],
  },
  {
    role: "Senior Backend Engineer",
    company: "JourneyApps",
    links: [
      { label: "JourneyApps", href: "https://www.journeyapps.com" },
      { label: "PowerSync", href: "https://www.powersync.com" },
    ],
    start: "Apr 2025",
    end: "Apr 2026",
    location: "Cape Town, ZA",
    engagement: "Permanent · Remote",
    blurb:
      "Enterprise application platform and the company behind PowerSync, the open-source engine that keeps on-device SQLite in sync with Postgres, MongoDB, MySQL and SQL Server.",
    highlights: [
      "Delivered SDK and client-connection reporting end to end, from the open-source PowerSync Service through the cloud management API to usage storage, giving the business visibility into SDK adoption, versions and connection behaviour.",
      "Built usage metering that aggregates Prometheus metrics across PowerSync Cloud's multi-region Kubernetes clusters, supporting usage-based billing and dashboard reporting.",
      "Designed and delivered the dashboard sync service, which runs PowerSync's own sync engine in-house to power the PowerSync Cloud dashboard.",
      "Built infrastructure cost attribution across OpenCost, MongoDB Atlas invoices and AWS spend, reported per cluster, database and client, with scheduled pipelines that handle month boundaries and late invoices correctly.",
      "Led platform-wide upgrades across 50+ repositories, covering Node.js and toolchains, an OAuth provider migration, secret rotation, OIDC-based CI authentication, Redis and MongoDB Atlas migrations, and observability upgrades on regional clusters.",
      "Rebuilt the employee access-control service with Slack-based approvals and signed-request verification, and extended the platform's permission-policy APIs.",
    ],
    stack: [
      "TypeScript",
      "Node.js",
      "MongoDB Atlas",
      "PostgreSQL",
      "Kubernetes",
      "Pulumi",
      "Prometheus",
      "Grafana",
      "OpenTelemetry",
      "AWS",
    ],
    metric: { value: "50+", label: "platform repositories" },
  },
  {
    role: "Senior Developer",
    company: "AnyVan",
    links: [{ label: "AnyVan", href: "https://www.anyvan.com" }],
    start: "Jan 2025",
    end: "Mar 2025",
    location: "Cape Town, ZA",
    engagement: "Permanent · Remote",
    blurb:
      "UK marketplace that matches customers with transport providers and uses spare vehicle capacity to cut cost and emissions.",
    highlights: [
      "Planned a five-stage migration from Nuxt 2 to Nuxt 3 and delivered stage one to production.",
      "Began redesigning the repository architecture for the TPP and Admin front ends, introducing standards to improve developer productivity.",
      "Set up CircleCI alerts that report AWS Fargate deployment failures to Slack, reducing production risk and shortening response times.",
    ],
    stack: ["Nuxt 3", "Vue", "CircleCI", "AWS Fargate", "Slack"],
  },
  {
    role: "Senior Developer / Technical Lead",
    company: "Wyzetalk",
    links: [{ label: "Wyzetalk", href: "https://www.wyzetalk.com" }],
    start: "Jan 2022",
    end: "Jan 2025",
    contractUntil: "Apr 2025",
    location: "Stellenbosch, ZA",
    team: "Led a team of 7+ engineers",
    blurb: "Award-winning digital employee experience platform for frontline workforces.",
    highlights: [
      "Led the ground-up rebuild of Wyzetalk as Wyzetalk Next: a multi-tenant, event-driven TypeScript platform on RabbitMQ, isolated per tenant from identity realm to database.",
      "Authored the shared platform library underpinning every service: typed publishers and consumers, retry and dead-letter topology, tenant-aware authentication middleware and per-tenant database pools.",
      "Built a segmentation engine on Redis set algebra to replace the legacy segmentation filter, removing the bottlenecks that slowed new imports.",
      "Designed a segment-targeted feed based on fan-out-on-write. Audience changes are applied as they happen, so each feed read is a single RediSearch query.",
      "Kept the platform vendor-agnostic through adapter interfaces for email, push, SMS and AI, keeping it portable across Azure, AWS, IBM and GCP.",
      "Standardised testing across the platform with Vitest and Supertest suites that run against in-memory MongoDB replica sets and Redis Stack rather than mocks.",
    ],
    stack: [
      "TypeScript",
      "Express",
      "MongoDB",
      "Redis Search",
      "RedisJSON",
      "RabbitMQ",
      "BullMQ",
      "Keycloak",
      "Vault",
      "Kubernetes",
    ],
    metric: { value: "Greenfield", label: "multi-tenant platform rebuild" },
    caseStudy: caseStudyPath,
  },
  {
    role: "Senior Developer",
    company: "Wyzetalk",
    links: [{ label: "Wyzetalk", href: "https://www.wyzetalk.com" }],
    start: "Aug 2021",
    end: "Jan 2022",
    location: "Stellenbosch, ZA",
    blurb: "Joined the core platform team and took ownership of the legacy API.",
    highlights: [
      "Rewrote the algorithm that builds the admin dashboard's content tree, cutting its load time from 30 seconds to 2 seconds.",
      "Found and fixed long-standing production bugs that had been causing data inconsistencies.",
      "Introduced a standardised API structure with consistent error handling.",
      "Mentored UI developers as they integrated the new API.",
    ],
    stack: ["TypeScript", "Node.js", "MongoDB", "REST APIs"],
    metric: { value: "30 s to 2 s", label: "content tree load time" },
  },
  {
    role: "Software Developer, P2Sys Viewer",
    company: "A.C Whitcher",
    links: [{ label: "A.C Whitcher", href: "https://www.acwhitcher.co.za" }],
    start: "Aug 2020",
    end: "Jul 2021",
    location: "Eastern Cape, ZA",
    blurb:
      "Long-established timber and sawmill group. Built desktop tooling that connected sales staff with the Sage ERP.",
    highlights: [
      "Built a Windows desktop application that runs alongside Sage, letting staff copy and paste price-list data with one click.",
      "Added fast customer price-list search with summarised views generated by P2Sys Manager.",
      "Added validation that emails the sales manager, Sage admin and director when price lists are missing or prices do not match.",
      "Made sales order creation faster and less error-prone by automating manual steps.",
    ],
    stack: ["Node.js", "Electron", "PowerShell", "Sage"],
  },
  {
    role: "Software Developer, P2Sys Manager",
    company: "A.C Whitcher",
    links: [{ label: "A.C Whitcher", href: "https://www.acwhitcher.co.za" }],
    start: "Jan 2019",
    end: "Aug 2020",
    location: "Eastern Cape, ZA",
    blurb: "Designed and delivered the company's price-list management platform end to end.",
    highlights: [
      "Gave sales managers and directors one tool to create and manage timber price lists, with editing shared across departments.",
      "Added scheduled and pausable price lists for targeted pricing, with automatic emails that send sample price lists to clients.",
      "Built a Sage ERP integration that syncs pricing every 15 minutes.",
    ],
    stack: ["Python", "Node.js", "Electron", "PowerShell", "Sage ERP"],
    metric: { value: "15 min", label: "automated ERP sync cadence" },
  },
];

/** Software work that ran alongside the earlier roles; backs the "12+ years" claim. */
export const earlierNote = "Freelance and own-business software work, 2013–2018";

export const earlier: EarlierRole[] = [
  {
    company: "Sport In Life",
    location: "Dubai, UAE",
    roles: [
      { text: "Division Manager" },
      { text: "Product development for", link: { label: "Grit&Tonic", href: "https://gritandtonic.com/" } },
    ],
  },
  {
    company: "Carbon Wheels",
    location: "Qatar",
    roles: [{ text: "General Manager" }],
  },
  {
    company: "Salam International",
    location: "Qatar",
    roles: [
      {
        text: "HRV analysis software for",
        link: { label: "Abuissa Racing (Dakar)", href: "https://www.instagram.com/abuissaracing/" },
      },
      {
        text: "Client monitoring & training app for",
        link: { label: "Ox Fitness Lab", href: "https://www.oxfitnesslab.com/" },
      },
    ],
  },
];

export const caseStudy = {
  name: "Wyzetalk Next",
  period: "2022 – 2025",
  /** The full case study's own page. The home page shows a short version that links here. */
  path: caseStudyPath,
  /** The full page's opening. The summary's last sentence opens "The rebuild" there instead. */
  lede: "A ground-up rebuild of a frontline employee-communication product as a multi-tenant platform: each customer gets its own subdomain, identity realm and database.",
  /** Search and link-preview copy for the full page. */
  seoTitle: "Wyzetalk Next: multi-tenant platform case study",
  metaDescription:
    "How I led the rebuild of Wyzetalk as a multi-tenant, event-driven TypeScript platform: 14 services, a database per tenant, RabbitMQ retries and 880+ tests.",
  summary:
    "A ground-up rebuild of a frontline employee-communication product as a multi-tenant platform. Each customer gets its own subdomain, identity realm and database. Admins target posts at audience segments, and employees get a personalised feed with comments, reactions, notifications and support.",
  metrics: [
    { value: "1:1", label: "Tenant to identity realm" },
    { value: "1:1", label: "Tenant to database" },
    { value: "0", label: "Central orchestrators" },
    { value: "1", label: "Query per feed read" },
    { value: "2 to 32 s", label: "Exponential retry backoff" },
    { value: "4", label: "Swappable provider adapters" },
    { value: "9", label: "UI languages" },
    { value: "880+", label: "Integration tests" },
  ],
  services: [
    {
      name: "public",
      lane: "edge",
      role: "Unauthenticated tenant lookup that starts the login flow.",
      tech: ["Express"],
    },
    { name: "report", lane: "edge", role: "Public webhook that receives SMS delivery reports.", tech: ["Express"] },
    {
      name: "profile",
      lane: "core",
      role: "Users and tenants admin, invites, imports and state workflows.",
      tech: ["Keycloak admin", "Mongoose"],
    },
    {
      name: "content",
      lane: "core",
      role: "Post CMS: drafts, approvals, publishing, moderation and AI writing assist.",
      tech: ["Mongoose", "Gemini"],
    },
    {
      name: "interface",
      lane: "core",
      role: "Employee read API: feed, comments, reactions, tags and directory.",
      tech: ["RedisJSON", "RediSearch"],
    },
    {
      name: "grouping",
      lane: "core",
      role: "Audience segmentation engine built on Redis set algebra.",
      tech: ["Redis", "redis-om", "BullMQ"],
    },
    {
      name: "communication",
      lane: "core",
      role: "In-app notification centre with counts and approval actions.",
      tech: ["Mongoose"],
    },
    { name: "support", lane: "core", role: "Helpdesk tickets bridged to Jira.", tech: ["Mongoose", "Jira"] },
    {
      name: "logging",
      lane: "core",
      role: "Central log sink and analytics API for users, posts and segments.",
      tech: ["Winston", "Axiom", "Papertrail"],
    },
    {
      name: "file",
      lane: "core",
      role: "Image upload and lifecycle, with per-device variants.",
      tech: ["Cloudflare Images", "BullMQ"],
    },
    {
      name: "import",
      lane: "worker",
      role: "Bulk user import and per-tenant identity realm creation.",
      tech: ["Keycloak admin", "BullMQ"],
    },
    {
      name: "email",
      lane: "worker",
      role: "Templated email delivery behind a provider adapter.",
      tech: ["AWS SES", "BullMQ"],
    },
    { name: "push", lane: "worker", role: "Mobile and web push behind a provider adapter.", tech: ["FCM", "BullMQ"] },
    { name: "sms", lane: "worker", role: "SMS delivery behind a provider adapter.", tech: ["HTTP provider", "BullMQ"] },
  ] satisfies Service[],
  flows: [
    {
      id: "tenant",
      title: "Tenant provisioning saga",
      summary:
        "Creating a tenant is a choreographed saga. No central orchestrator runs it: each service reacts to an event, does its part and reports back.",
      steps: [
        { actor: "profile", text: "Publishes tenant.create when an operator adds a customer." },
        {
          actor: "import",
          text: "Creates a dedicated Keycloak realm for the tenant and replies with tenant.create-success.",
        },
        { actor: "profile", text: "Fans out create-model, add-data and create-index events." },
        {
          actor: "6 services",
          text: "Communication, content, grouping, interface, logging and support each build their per-tenant models and search indexes.",
        },
      ],
    },
    {
      id: "feed",
      title: "Segment-targeted feed",
      summary:
        "Posts are stored once and targeted at audience segments. Membership changes are pushed when they happen, so a feed read is one indexed query.",
      steps: [
        { actor: "admin", text: "Defines a segment as AND / OR / NOT rules over employee attributes." },
        {
          actor: "grouping",
          text: "Evaluates the rules with Redis set algebra and diffs the old audience against the new one.",
        },
        {
          actor: "workers",
          text: "Only the subscribe and unsubscribe deltas are published. BullMQ workers update per-user subscription sets in pipelines.",
        },
        {
          actor: "interface",
          text: "Serves the feed with one RediSearch query over the user's segments, sorted by publish date, with full-text search.",
        },
      ],
    },
    {
      id: "retry",
      title: "Retry & dead-letter topology",
      summary:
        "Every consumer inherits the same failure handling from the shared library. Transient errors back off and recover without manual intervention.",
      steps: [
        { actor: "consumer", text: "Sends a failed message to a TTL retry queue for that attempt." },
        {
          actor: "broker",
          text: "When the TTL expires, a dead-letter exchange routes the message back to the main queue.",
        },
        {
          actor: "consumer",
          text: "Version conflicts from optimistic concurrency take a separate fixed 2 s loop instead.",
        },
        {
          actor: "logging",
          text: "After the last attempt the message is acknowledged and a consumer-error event goes to central logging.",
        },
      ],
      backoff: [2, 4, 8, 16, 32],
    },
    {
      id: "import",
      title: "Rate-limited bulk import",
      summary: "Onboards thousands of employees in one upload without overloading the identity provider.",
      steps: [
        { actor: "profile", text: "Accepts the upload and records an import document to track progress." },
        {
          actor: "import",
          text: "Splits identities into chunks of 100 for BullMQ workers, with concurrency caps, rate limits and exponential backoff.",
        },
        {
          actor: "keycloak",
          text: "Creates users in the tenant's own realm, and grouping indexes them for segmentation.",
        },
        { actor: "profile", text: "Reports identity and segment progress. Failed chunks can be retried from the API." },
      ],
    },
  ] satisfies Flow[],
  stack: [
    "TypeScript",
    "Express",
    "RabbitMQ",
    "BullMQ",
    "MongoDB",
    "Redis Stack",
    "Keycloak",
    "Vault",
    "Kubernetes",
    "Skaffold",
    "Vitest",
  ],
  /** The section of the long read that the interactive flows follow on the full page. */
  flowsAfter: "feed",
  /** The full page's long read, taken from about-me.md. */
  article: [
    {
      id: "rebuild",
      title: "The rebuild",
      paragraphs: [
        "Admins target posts at audience segments, and employees get a personalised feed with comments, reactions, notifications and support.",
        "I led and architected the ground-up rebuild of Wyzetalk's product as a multi-tenant, event-driven TypeScript platform. I was technical lead for a team of 7+ engineers and wrote effectively all of the backend code.",
        "The platform runs as 14 services: public tenant lookup, a delivery-report webhook, users and invites, a content CMS with drafts, approvals, moderation and Google Gemini writing assist, the employee read API for the feed, comments, reactions and directory, an audience segmentation engine, a notification centre, a helpdesk bridged to Jira, central logging and analytics, image handling, bulk import, and email, push and SMS workers.",
        "Every service is built on a shared platform library I wrote: typed RabbitMQ publishers and consumers, the retry and dead-letter topology, tenant-aware authentication middleware, per-tenant database pools, and Keycloak, Kubernetes, Mongoose and Redis helpers.",
      ],
    },
    {
      id: "tenancy",
      title: "Tenants isolated by design",
      paragraphs: [
        "Each customer gets its own subdomain, its own Keycloak identity realm and its own database, and Redis keys carry a tenant prefix. Tenants are kept apart by the architecture rather than by query filters.",
        "Creating a tenant is a choreographed saga with no central orchestrator. The profile service publishes a tenant-create event, the import service creates the identity realm, and six services build their per-tenant models and search indexes in response.",
      ],
    },
    {
      id: "failures",
      title: "Failure handling designed in",
      paragraphs: [
        "A failed message goes to a TTL retry queue for that attempt, and when the TTL expires a dead-letter exchange routes it back. Backoff is exponential: 2, 4, 8, 16 and 32 seconds.",
        "Version conflicts from optimistic concurrency take a separate, fixed 2-second loop. After the last attempt the message is acknowledged and a consumer-error event goes to central logging, so nothing fails silently.",
      ],
    },
    {
      id: "feed",
      title: "One query per feed read",
      paragraphs: [
        "I rebuilt audience segmentation on Redis set algebra, with AND, OR and NOT rules over employee attributes. That removed the bottlenecks that slowed imports in the legacy filter.",
        "Posts are stored once and targeted at segments. When an audience changes, only the subscribe and unsubscribe deltas are published, and BullMQ workers update per-user subscription sets. Each feed read is then a single RediSearch query, with full-text search.",
        "Bulk import uses the same workers. One upload can onboard thousands of employees: identities are split into chunks of 100 for workers with concurrency caps, rate limits and exponential backoff, so the identity provider is never overloaded. Progress is tracked and failed chunks can be retried.",
      ],
    },
    {
      id: "quality",
      title: "Contracts, tests and portability",
      paragraphs: [
        "Services agree on typed contracts before implementation: shared TypeScript event interfaces, and an OpenAPI spec for every service, enforced at runtime.",
        "880+ integration tests in standardised Vitest and Supertest suites run against in-memory MongoDB replica sets and Redis Stack rather than mocks, because mocks hide the defects that matter.",
        "Email, push, SMS and AI sit behind adapter interfaces, which keeps the platform portable across Azure, AWS, IBM Cloud and GCP. The UI ships in 9 languages.",
      ],
    },
    {
      id: "local-platform",
      title: "A one-command local platform",
      paragraphs: [
        "One command starts the whole platform locally: Minikube sized like the production VM, Skaffold hot reload, HashiCorp Vault and Consul for secrets, Keycloak via Helm, MongoDB replica sets, and Redis and RabbitMQ in Docker Compose. An internal CLI handles Kubernetes manifests, sealed secrets and releases.",
      ],
    },
  ] satisfies ArticleSection[],
};

export const principles = [
  {
    title: "Contracts first",
    body: "Services agree on typed contracts before implementation begins. If the compiler rejects a payload on the wrong exchange, it cannot reach production.",
    evidence: ["Shared typed event contracts at Wyzetalk", "Zod schemas and generated OpenAPI at Alpha7x"],
  },
  {
    title: "Design for failure",
    body: "Every dependency will eventually fail. Retries, backoff and dead-letter paths are part of the initial design, not added later.",
    evidence: [
      "TTL retry queues and dead-letter exchanges",
      "2 to 32 s backoff",
      "Cost pipelines with retry limits, chunked writes and reprocessing",
    ],
  },
  {
    title: "Isolate tenants by default",
    body: "Tenant boundaries belong in the architecture, not in query filters that are easy to overlook.",
    evidence: ["Identity realm per tenant", "Database per tenant", "Tenant-prefixed Redis keys"],
  },
  {
    title: "Observability is part of the feature",
    body: "Metrics, traces and cost data are delivered with the feature. A service is ready when its broker, database and cache are ready, not when the process starts.",
    evidence: [
      "Readiness gated on live broker, database and cache state",
      "Prometheus usage metering and per-cluster cost attribution at PowerSync",
    ],
  },
  {
    title: "Test what ships",
    body: "Tests run against real engines in memory, catching the defects that mocks conceal.",
    evidence: [
      "Vitest and Supertest against in-memory MongoDB replica sets and Redis Stack",
      "Legacy suites moved to Vitest at JourneyApps",
    ],
  },
  {
    title: "Developer experience is infrastructure",
    body: "When the stack takes a day to run locally, every production fix takes a week. Fast local environments are a delivery requirement.",
    evidence: [
      "One make deploy for the whole data tier",
      "An internal CLI for Kubernetes manifests, sealed secrets and releases",
      "Pattern reused at Alpha7x",
    ],
  },
];

export const skillGroups = [
  {
    title: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "SQL", "Go", "C++"],
  },
  {
    title: "Backend & Messaging",
    items: ["Node.js", "Fastify", "Express", "Gorilla MUX", "gRPC", "OpenAPI", "Zod", "RabbitMQ", "Kafka", "BullMQ"],
  },
  {
    title: "Data",
    items: ["MongoDB", "MongoDB Atlas", "Redis", "Redis Search", "RedisJSON", "PostgreSQL", "SQLite", "SQL"],
  },
  {
    title: "Cloud & Platform",
    items: [
      "Kubernetes",
      "EKS",
      "AKS",
      "Helm",
      "ArgoCD",
      "LinkerD",
      "Vault",
      "Pulumi",
      "Skaffold",
      "Minikube",
      "AWS",
      "Azure",
      "IBM Cloud",
      "GitHub Actions",
      "CI/CD",
    ],
  },
  {
    title: "Observability & Identity",
    items: [
      "OpenTelemetry",
      "Prometheus",
      "Grafana",
      "Grafana Tempo",
      "Datadog",
      "Jaeger",
      "Sentry",
      "OpenCost",
      "Keycloak",
      "OAuth",
      "JumpCloud",
    ],
  },
  {
    title: "Frontend & Quality",
    items: ["React", "Nuxt", "HTML", "CSS", "Vitest", "Supertest", "Agile", "OOP"],
  },
];

export const education = [{ name: "Electrical Trade", issuer: "ECT", period: "2000 – 2004" }];

export const languages = [
  { name: "English", level: "Native" },
  { name: "Afrikaans", level: "Professional" },
];

export const projects: Project[] = [
  {
    name: "WrenchEase",
    description:
      "My own product: workshop management for small, independent vehicle repair workshops, from job card to invoice, with stock, messages between admins and mechanics, and each workshop's own branding. Built for shared iPads, with a live demo of the whole product.",
    stack: ["TypeScript", "React", "Vite", "Tailwind CSS", "Playwright"],
    href: "https://www.getwrenchease.com",
    demo: "https://demo.getwrenchease.com",
    page: {
      slug: "wrenchease",
      seoTitle: "WrenchEase: workshop management system",
      tagline: "Workshop management system",
      metaDescription:
        "WrenchEase is my own product: workshop management for small vehicle repair workshops, built in TypeScript and React for shared iPads, with 250+ tests.",
      lede: "My own product: a workshop management system for small, independent vehicle repair workshops, from job card to invoice.",
      facts: [
        { label: "Role", value: "Founder" },
        { label: "Since", value: "Apr 2026" },
        { label: "Built for", value: "Shared iPads" },
        { label: "Tests", value: "250+" },
        { label: "Accessibility checks", value: "WCAG 2.2 A and AA" },
        { label: "Status", value: "Live demo" },
      ],
      sections: [
        {
          id: "product",
          title: "From intake to invoice",
          paragraphs: [
            "WrenchEase covers a job's life in a small workshop: job cards that an admin creates and assigns and that mechanics work through, stock that drops as parts are used, messages between admins and mechanics about each job card, invoices sent to the customer by email or WhatsApp, and each workshop's own branding on every screen.",
            'I built the whole product: sign-in by name and PIN on a shared device, My jobs for mechanics, the admin\'s job board with "Your turn" to-dos, job cards with tasks, parts, messages and review, customers and their vehicles, stock with low-stock alerts, receiving, corrections with a reason and a stock audit as a PDF, suppliers, staff, invoices and white-label branding settings.',
            "It aims to cost far less to run than commercial workshop systems, and to be easy to use for mechanics who aren't confident with technology.",
          ],
        },
        {
          id: "workshop-floor",
          title: "Designed for the workshop floor",
          paragraphs: [
            'The app runs on shared iPads used in short bursts, often with dirty or gloved hands. That means large touch targets, plain words, and "Show me how" walkthroughs that guide mechanics and admins through every part of the workshop.',
          ],
        },
        {
          id: "testing",
          title: "Tested in the browser it runs on",
          paragraphs: [
            "250+ unit and browser tests run with Playwright on WebKit, iPad Safari's engine, as well as Chromium, with axe accessibility checks to WCAG 2.2 A and AA.",
          ],
        },
        {
          id: "workflow",
          title: "Built with AI coding agents, under review",
          paragraphs: [
            "I built it with Claude Code under a plan, build, review and walkthrough workflow I designed, so every change is planned, reviewed and validated before it is committed.",
          ],
        },
        {
          id: "architecture",
          title: "Cheap to run by design",
          paragraphs: [
            "The front end is static files in a pnpm monorepo that any web server can serve; the backend will be a separate app. These decisions are recorded as architecture decision records, and the app also runs on a local Minikube cluster with Skaffold.",
            "Today the whole product runs as a live demo in the browser on sample data. The backend comes next.",
          ],
        },
      ],
    },
  },
  {
    name: "concept-application",
    description:
      "A five-week proof of concept for an event-driven microservice platform. Six domains, each split into an API and a service, with TypeScript and Go services communicating over gRPC and RabbitMQ. MongoDB, PostgreSQL and RabbitMQ are provisioned by Kubernetes operators, with a LinkerD service mesh and Jaeger tracing.",
    stack: ["TypeScript", "Go", "Kubernetes", "LinkerD", "gRPC", "RabbitMQ"],
    href: "https://github.com/EspressoTrip-v2/concept-application",
  },
  {
    name: "powersync-service",
    description:
      "Merged contributions to PowerSync's open-source sync service, which keeps on-device SQLite in sync with Postgres, MongoDB and MySQL. Contributions include SDK reporting, client analytics, replication replicas and a JWT handling fix.",
    stack: ["TypeScript", "Node.js", "PostgreSQL", "MongoDB", "MySQL"],
    href: "https://github.com/powersync-ja/powersync-service",
    page: {
      slug: "powersync-service",
      seoTitle: "PowerSync Service: open-source contributions",
      tagline: "Open-source contributions",
      metaDescription:
        "My merged contributions to PowerSync's open-source sync service: SDK connection reporting on MongoDB and Postgres, client analytics and replication fixes.",
      lede: "Merged contributions to PowerSync's open-source sync service, which keeps on-device SQLite in sync with Postgres, MongoDB, MySQL and SQL Server.",
      facts: [
        { label: "Role", value: "Senior Backend Engineer, JourneyApps" },
        { label: "Period", value: "Apr 2025 – Apr 2026" },
        { label: "Code", value: "Open source" },
        { label: "Storage", value: "MongoDB and Postgres" },
      ],
      sections: [
        {
          id: "reporting",
          title: "SDK and client-connection reporting",
          paragraphs: [
            "I designed a typed event engine and a storage-agnostic reporting interface, with both MongoDB and Postgres implementations and their migrations, and hooked connect and disconnect events into both sync transports: WebSocket over RSocket, and HTTP streaming.",
            "Each connection records the client, the user, the SDK version parsed from the user agent, token expiry and timing. The storage tests run the same suite against both MongoDB and Postgres.",
          ],
        },
        {
          id: "analytics",
          title: "Client analytics",
          paragraphs: [
            "Client analytics followed: cursor-paginated queries, daily, weekly and monthly unique-user and per-SDK breakdowns, and cleanup of old data.",
            "On the PowerSync Cloud side I built the reporting module and the management API's report routes, so the business could see SDK adoption, versions and connection behaviour.",
          ],
        },
        {
          id: "fixes",
          title: "Replication and token fixes",
          paragraphs: [
            "Quieter replication-lock handling, so replica pods waiting for the lock no longer flood the logs, and a fix that makes sure the JWT sub claim is always a string, with tests.",
          ],
        },
      ],
    },
  },
  {
    name: "https-proxy-socket",
    description:
      "JourneyApps' open-source Node.js library for socket connections through an HTTPS proxy. Fixed socket cleanup and error handling, released v1.0.0, and introduced Vitest and changeset-based releases.",
    stack: ["TypeScript", "Node.js", "Vitest", "Changesets", "GitHub Actions"],
    href: "https://github.com/journeyapps/https-proxy-socket",
  },
];

/** The path of a project's own page. */
export function projectPath(slug: string): string {
  return `/work/${slug}`;
}

/** A project that has its own page, with that page's content alongside it. */
export type ProjectWithPage = Project & { page: ProjectPage };

/** Every project that has its own page, in the order the home page lists them. */
export function projectsWithPages(): ProjectWithPage[] {
  return projects.filter((project): project is ProjectWithPage => project.page !== undefined);
}

/** The project whose page lives at /work/<slug>, if there is one. */
export function findProjectPage(slug: string): ProjectWithPage | undefined {
  return projectsWithPages().find((project) => project.page.slug === slug);
}

/** Whether a project link goes to a GitHub repository rather than the project's own site. */
export function isGitHubUrl(href: string): boolean {
  return href.startsWith("https://github.com/");
}

/** The words on a project's main link: GitHub repositories and the project's own sites read differently. */
export function projectLinkLabel(href: string): string {
  if (isGitHubUrl(href)) return "View on GitHub";
  return "Visit site";
}

/** A long-form page on the site: the case study or a project's own page. */
export type WriteUp = { name: string; path: string };

/** Every long-form page, the case study first. The sitemap, the command palette and "More work" list these. */
export function writeUps(): WriteUp[] {
  const projectPages = projectsWithPages().map((project) => ({
    name: project.name,
    path: projectPath(project.page.slug),
  }));
  return [{ name: caseStudy.name, path: caseStudy.path }, ...projectPages];
}
