/**
 * Centralized portfolio content model.
 * All sections consume this data to keep copy consistent and maintainable.
 */

export const profile = {
  name: "Adrian Cole",
  initials: "AC",
  role: "Senior Oracle APEX Developer & Technical Lead",
  subroles: [
    "Enterprise Application Architect",
    "Oracle Database Engineer",
    "PL/SQL Engineer",
    "Solution Designer",
    "DevOps Practitioner",
  ],
  tagline:
    "Architecting Enterprise Applications Powered by Oracle Technology",
  supporting:
    "Senior Oracle APEX Developer and Technical Lead designing secure, scalable business systems used by thousands of enterprise users — from data model to deployment.",
  location: "Nairobi, Kenya · Remote / Hybrid",
  availability: "Open to enterprise architecture & technical lead engagements",
  email: "adrian.cole@enterprise-architect.dev",
  yearsExperience: 11,
  usersServed: "3,500+",
  applicationsDelivered: 40,
  systemsIntegrated: 25,
} as const;

export const heroMetrics = [
  { value: "3,500+", label: "Enterprise users served", sub: "Across mission-critical business systems" },
  { value: "40+", label: "Applications delivered", sub: "Full lifecycle, production-grade" },
  { value: "11", label: "Years on Oracle stack", sub: "APEX, PL/SQL, ORDS, Database" },
  { value: "99.9%", label: "Production uptime", sub: "Owned from build to operate" },
] as const;

export const trustIndicators = [
  "Oracle APEX 22.2 / 24.1",
  "Oracle Database 19c · 23ai",
  "ORDS REST Services",
  "Kubernetes · Docker",
  "CI/CD Pipelines",
  "OAuth 2.0 · LDAP · SSO",
] as const;

export type Capability = {
  icon: string;
  title: string;
  description: string;
  bullets: string[];
};

export const capabilities: Capability[] = [
  {
    icon: "Layout",
    title: "Enterprise Application Architecture",
    description:
      "End-to-end design of business-critical applications — from domain modeling and information architecture to deployment topology and operational ownership.",
    bullets: [
      "Solution design & architectural decision records",
      "Multi-layer application architecture (UI / logic / data)",
      "Non-functional requirements engineering (scale, security, availability)",
      "Full lifecycle ownership: design → build → ship → operate",
    ],
  },
  {
    icon: "Database",
    title: "Oracle Database Engineering",
    description:
      "Designing data platforms, not only tables. Schema design, PL/SQL architecture, performance tuning, and integrity guarantees for systems of record.",
    bullets: [
      "Relational & dimensional data modeling",
      "PL/SQL packages, procedures, functions, triggers",
      "Execution plan analysis & query optimization",
      "Partitioning, indexing strategy, auditing, security",
    ],
  },
  {
    icon: "Code2",
    title: "Oracle APEX Delivery",
    description:
      "Treating APEX as an enterprise application platform — not a low-code toy. Interactive grids, dynamic actions, shared components, and hardened deployment.",
    bullets: [
      "Interactive reports & grids at enterprise scale",
      "Authentication schemes & authorization policies",
      "Session state management & performance optimization",
      "Versioned, repeatable deployment pipelines",
    ],
  },
  {
    icon: "Network",
    title: "Integration Architecture",
    description:
      "Connecting APEX and Oracle systems to the wider enterprise through ORDS REST, OAuth, LDAP, SSO, and reliable data synchronization with legacy platforms.",
    bullets: [
      "ORDS REST API design & governance",
      "OAuth 2.0, JWT, LDAP, SSO integration",
      "Legacy & third-party system integration",
      "Event-driven & batch data synchronization",
    ],
  },
  {
    icon: "Container",
    title: "DevOps & Platform Engineering",
    description:
      "Owning delivery from development to production — containerized environments, CI/CD automation, monitoring, and disciplined environment management.",
    bullets: [
      "Docker & Kubernetes for application platform services",
      "Git-based CI/CD pipelines with gated releases",
      "Infrastructure automation & environment parity",
      "Monitoring, logging, backup & recovery strategy",
    ],
  },
  {
    icon: "ShieldCheck",
    title: "Security & Governance",
    description:
      "Defense-in-depth for enterprise data — least-privilege schemas, row-level security, auditing, and secure credential handling across environments.",
    bullets: [
      "Role-based access control & row-level security",
      "Credential vaulting & secrets management",
      "Auditing, traceability & compliance readiness",
      "Secure SDLC & dependency governance",
    ],
  },
];

export type CaseStudy = {
  id: string;
  title: string;
  domain: string;
  summary: string;
  context: string;
  scale: string;
  role: string[];
  challenge: string;
  challengePoints: string[];
  architecture: {
    description: string;
    layers: { node: string; detail: string }[];
  };
  decisions: {
    problem: string;
    options: { name: string; note: string }[];
    decision: string;
    tradeoff: string;
    result: string;
  }[];
  stack: string[];
  impactBusiness: string[];
  impactTechnical: string[];
  metrics: { value: string; label: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    id: "workforce-operations",
    title: "Enterprise Workforce Operations Platform",
    domain: "Public Sector · HR & Workforce Management",
    summary:
      "A mission-critical APEX platform managing workforce records, approvals, and operational reporting for 3,500+ daily users across distributed departments.",
    context:
      "A large operational agency needed a unified system to replace fragmented spreadsheets and legacy forms. The platform had to support concurrent transactional load, complex approval workflows, and auditable reporting — all under strict access control.",
    scale: "3,500+ daily users · 1.2M+ records · 24/7 operations",
    role: ["Technical Lead", "Architect", "Database Engineer", "APEX Developer"],
    challenge:
      "The existing process relied on disconnected spreadsheets and a brittle legacy form system. Approvals were manual, reporting was reactive, and data integrity could not be guaranteed under concurrent edits.",
    challengePoints: [
      "Manual, paper-driven approval workflows causing weeks of delay",
      "No single source of truth — data scattered across departments",
      "Concurrent edits corrupting records during peak operational windows",
      "No auditable trail for regulatory compliance",
      "Reporting required manual extraction and reconciliation",
    ],
    architecture: {
      description:
        "A layered architecture separating presentation (APEX), business logic (PL/SQL packages), data (Oracle schema with row-level security), and integration (ORDS REST to adjacent systems).",
      layers: [
        { node: "Users (3,500+)", detail: "Browser, SSO-authenticated sessions" },
        { node: "Oracle APEX Application", detail: "Interactive grids, dynamic actions, shared components" },
        { node: "ORDS REST Layer", detail: "APIs for integration & automation" },
        { node: "PL/SQL Business Packages", detail: "Transactional logic, validations, workflow engine" },
        { node: "Oracle Database", detail: "Schema, row-level security, auditing, indexes" },
        { node: "Enterprise Systems", detail: "LDAP/SSO, HR core, notifications, archival" },
      ],
    },
    decisions: [
      {
        problem: "How to guarantee data integrity under concurrent edits across departments",
        options: [
          { name: "Optimistic locking in APEX", note: "Simple but shifts conflict resolution to users" },
          { name: "Pessimistic row locks", note: "Safe but limits concurrency under load" },
          { name: "PL/SQL transactional packages with row-level locking", note: "Controlled, auditable, performant" },
        ],
        decision:
          "Encapsulated all mutations in PL/SQL packages using explicit transactions and row-level locks, exposed to APEX as processes.",
        tradeoff:
          "More engineering discipline required, but gave deterministic behavior and a single auditable mutation path.",
        result:
          "Zero data corruption incidents over 18 months in production under peak concurrent load.",
      },
      {
        problem: "How to enforce department-scoped access without spreading rules across the UI",
        options: [
          { name: "Application-level filters in every report", note: "Error-prone, easy to miss" },
          { name: "Database views per department", note: "Proliferates objects" },
          { name: "Virtual Private Database / row-level security policies", note: "Centralized, enforced at the database" },
        ],
        decision:
          "Implemented row-level security policies on core tables, scoped by session context set at login.",
        tradeoff:
          "Added complexity to schema management, but eliminated an entire class of data-leak bugs.",
        result:
          "Access control enforced consistently regardless of how data is queried — including direct SQL.",
      },
      {
        problem: "How to automate deployment without disrupting a 24/7 system",
        options: [
          { name: "Manual SQL*Plus scripts run by DBAs", note: "Slow, inconsistent, no rollback" },
          { name: "APEX builder export/import", note: "Manual, hard to version" },
          { name: "Versioned build scripts in CI/CD with blue-green APEX builds", note: "Repeatable, auditable" },
        ],
        decision:
          "Built a CI/CD pipeline exporting APEX applications and PL/SQL via SQLcl, with automated smoke tests before release.",
        tradeoff:
          "Required upfront investment in pipeline tooling, but removed release-day risk entirely.",
        result:
          "Release frequency moved from monthly to weekly with zero unplanned downtime.",
      },
    ],
    stack: [
      "Oracle APEX 22.2",
      "Oracle Database 19c",
      "PL/SQL",
      "ORDS",
      "REST APIs",
      "LDAP / SSO",
      "SQLcl",
      "Git CI/CD",
      "Docker (build agents)",
    ],
    impactBusiness: [
      "Reduced approval cycle time from weeks to hours through automated workflows",
      "Provided real-time operational visibility replacing manual report extraction",
      "Eliminated data conflicts that previously required reconciliation effort",
      "Enabled auditable compliance reporting for regulatory reviews",
    ],
    impactTechnical: [
      "Zero data corruption incidents across 18 months of production use",
      "Row-level security enforced at the database, eliminating data-leak surface area",
      "Automated, repeatable deployment pipeline replacing manual DBA scripts",
      "Scalable architecture handling 3,500+ concurrent users on existing infrastructure",
    ],
    metrics: [
      { value: "3,500+", label: "Daily active users" },
      { value: "1.2M+", label: "Records managed" },
      { value: "0", label: "Data corruption incidents" },
      { value: "99.9%", label: "Uptime maintained" },
    ],
  },
  {
    id: "financial-reconciliation",
    title: "Financial Reconciliation & Reporting System",
    domain: "Financial Services · Reconciliation",
    summary:
      "A high-throughput reconciliation platform processing daily financial transactions with automated matching, exception management, and executive dashboards.",
    context:
      "A finance operation needed to reconcile high volumes of daily transactions across multiple source systems, with exceptions routed for review and executives requiring same-day visibility.",
    scale: "120K+ transactions/day · 8 source systems · T+1 reporting",
    role: ["Architect", "Database Engineer", "Integration Owner"],
    challenge:
      "Reconciliation was manual, spreadsheet-based, and could not keep pace with growing transaction volume. Exceptions were missed, and reporting lagged operational reality by days.",
    challengePoints: [
      "Manual matching of 120K+ daily transactions across 8 source systems",
      "Exceptions discovered days late, increasing financial risk",
      "No unified data model across heterogeneous source formats",
      "Executive reporting lagged operations by 2–3 days",
    ],
    architecture: {
      description:
        "A staged data pipeline: ingestion via ORDS REST into staging tables, deterministic matching in PL/SQL packages, exception queues surfaced in APEX, and executive dashboards fed by materialized views.",
      layers: [
        { node: "Source Systems (8)", detail: "Core banking, payments, card, ledger" },
        { node: "ORDS REST Ingestion", detail: "Scheduled & event-driven loads" },
        { node: "Staging & Matching Engine", detail: "PL/SQL packages, deterministic rules" },
        { node: "Exception Queue (APEX)", detail: "Analyst review & disposition" },
        { node: "Materialized Views", detail: "Aggregated executive dashboards" },
        { node: "Oracle Database", detail: "Partitioned by date, indexed for scan performance" },
      ],
    },
    decisions: [
      {
        problem: "How to match 120K+ transactions daily deterministically and fast",
        options: [
          { name: "Row-by-row procedural matching", note: "Correct but too slow at volume" },
          { name: "External ETL tool", note: "Adds licensing & operational overhead" },
          { name: "Set-based PL/SQL matching with indexed join keys", note: "Leverages database engine, auditable" },
        ],
        decision:
          "Designed set-based matching in PL/SQL using hash-partitioned staging tables and indexed join keys, with a rules table driving match precedence.",
        tradeoff:
          "Required careful index strategy, but kept everything inside the database for auditability.",
        result:
          "Full daily reconciliation completed in minutes instead of hours, with a complete match audit trail.",
      },
      {
        problem: "How to give executives same-day visibility without overloading the transactional system",
        options: [
          { name: "Live queries against transactional tables", note: "Contention risk during peak" },
          { name: "Nightly extract to a separate warehouse", note: "Still T+1, not same-day" },
          { name: "Materialized views refreshed on a controlled schedule", note: "Isolates reporting load" },
        ],
        decision:
          "Built materialized views refreshed on a controlled schedule with query rewrite enabled, feeding APEX dashboards.",
        tradeoff:
          "Slight reporting latency by design, but protected transactional performance during peak hours.",
        result:
          "Executive dashboards moved from T+2 to same-day with zero impact on transactional throughput.",
      },
    ],
    stack: [
      "Oracle APEX 22.2",
      "Oracle Database 19c",
      "PL/SQL",
      "ORDS REST",
      "Materialized Views",
      "Partitioning",
      "Docker",
      "Git CI/CD",
    ],
    impactBusiness: [
      "Exceptions surfaced same-day instead of days late, reducing financial exposure",
      "Executive reporting moved from T+2 to same-day visibility",
      "Analyst review time reduced through prioritized exception queues",
      "Reconciliation became a controlled, auditable daily process",
    ],
    impactTechnical: [
      "Daily reconciliation of 120K+ transactions completed in minutes",
      "Set-based matching engine eliminated procedural bottlenecks",
      "Materialized views isolated reporting load from transactional system",
      "Partitioning strategy enabled efficient date-range scans and archival",
    ],
    metrics: [
      { value: "120K+", label: "Transactions / day" },
      { value: "8", label: "Source systems integrated" },
      { value: "T+0", label: "Same-day reporting" },
      { value: "Min", label: "Reconciliation window" },
    ],
  },
  {
    id: "field-operations",
    title: "Distributed Field Operations & Asset Tracking",
    domain: "Utilities · Field Operations",
    summary:
      "A field operations platform tracking assets, work orders, and crew activity across distributed sites, with offline-capable capture and centralized synchronization.",
    context:
      "Field crews needed to capture work order activity from remote sites with unreliable connectivity, while operations centers required real-time visibility into asset status and crew disposition.",
    scale: "60+ sites · 400+ field users · offline-first capture",
    role: ["Technical Lead", "Architect", "Integration Owner", "DevOps Practitioner"],
    challenge:
      "Existing tools assumed constant connectivity, leaving field crews unable to capture work during network outages and creating data sync conflicts when reconnected.",
    challengePoints: [
      "Field crews unable to capture work during connectivity outages",
      "Sync conflicts when multiple sessions modified the same asset",
      "No centralized visibility into asset status across sites",
      "Manual dispatch based on stale information",
    ],
    architecture: {
      description:
        "An offline-first capture model with a synchronization layer: field APEX captures to local state, ORDS REST syncs to central Oracle, and a conflict-resolution engine in PL/SQL reconciles divergent updates.",
      layers: [
        { node: "Field Users (400+)", detail: "APEX capture, offline-tolerant" },
        { node: "ORDS REST Sync API", detail: "Batch push/pull with conflict metadata" },
        { node: "Conflict Resolution Engine", detail: "PL/SQL, last-writer-wins + rules" },
        { node: "Central Oracle Database", detail: "Asset registry, work orders, audit log" },
        { node: "Operations Dashboard (APEX)", detail: "Real-time asset & crew visibility" },
        { node: "Dispatch Integration", detail: "REST to dispatch & scheduling systems" },
      ],
    },
    decisions: [
      {
        problem: "How to handle updates when field sessions diverge during outages",
        options: [
          { name: "Last-writer-wins everywhere", note: "Silent data loss risk" },
          { name: "Full manual conflict review", note: "Doesn't scale to 400 users" },
          { name: "Rules-based resolution with auditable exceptions", note: "Balances automation & control" },
        ],
        decision:
          "Built a PL/SQL conflict-resolution engine applying field-specific rules, escalating only genuine conflicts to an exception queue.",
        tradeoff:
          "Required domain-specific rule design, but automated 95%+ of syncs without data loss.",
        result:
          "Field crews captured work continuously through outages with controlled, auditable reconciliation.",
      },
      {
        problem: "How to provide real-time operations visibility without overwhelming the central system",
        options: [
          { name: "Full table refresh polling", note: "Unscalable at 60 sites" },
          { name: "Push notifications to dashboards", note: "Complex infra" },
          { name: "APEX dashboards on materialized views with scheduled refresh", note: "Pragmatic, controlled load" },
        ],
        decision:
          "Operations dashboards built in APEX on materialized views refreshed on a short, controlled interval.",
        tradeoff:
          "Near-real-time rather than true real-time, but kept infrastructure simple and predictable.",
        result:
          "Operations centers gained centralized visibility with stable, predictable system load.",
      },
    ],
    stack: [
      "Oracle APEX",
      "Oracle Database",
      "PL/SQL",
      "ORDS REST",
      "Docker",
      "Kubernetes (platform services)",
      "Git CI/CD",
      "Monitoring & Logging",
    ],
    impactBusiness: [
      "Field crews maintained productivity through connectivity outages",
      "Operations centers gained centralized, near-real-time asset visibility",
      "Dispatch decisions based on current rather than stale information",
      "Sync conflicts handled automatically with auditable exceptions",
    ],
    impactTechnical: [
      "Offline-first capture model eliminated data loss during outages",
      "Rules-based conflict resolution automated 95%+ of synchronizations",
      "Materialized views provided stable dashboard performance at 60 sites",
      "Containerized platform services simplified deployment across environments",
    ],
    metrics: [
      { value: "60+", label: "Sites connected" },
      { value: "400+", label: "Field users" },
      { value: "95%+", label: "Syncs auto-resolved" },
      { value: "24/7", label: "Operations coverage" },
    ],
  },
];

export const philosophy = {
  headline: "Architecture is the discipline of making decisions you can live with for a decade.",
  principles: [
    {
      icon: "Layers",
      title: "Systems over screens",
      body: "I design the data model, the mutation paths, and the integration contracts first. The UI is a projection of a sound system — never the starting point.",
    },
    {
      icon: "ShieldCheck",
      title: "Integrity is non-negotiable",
      body: "Every mutation has one controlled path, one audit trail, and one source of truth. Concurrency, security, and correctness are designed in, not bolted on.",
    },
    {
      icon: "Gauge",
      title: "Performance is a feature",
      body: "I read execution plans before I write indexes. Set-based thinking and partitioning strategy are decided at design time, not discovered in production.",
    },
    {
      icon: "GitBranch",
      title: "Delivery is engineered",
      body: "If it isn't repeatable, it isn't done. Versioned schemas, automated builds, and gated releases are how enterprise systems stay safe to change.",
    },
    {
      icon: "Users",
      title: "The business owns the system",
      body: "I build for operational users and executives, not for demos. Every feature maps to a real workflow and a measurable outcome.",
    },
    {
      icon: "BookOpen",
      title: "Document the why",
      body: "Architectural Decision Records outlive teams. I record the problem, the options, the trade-off, and the reasoning — so the next engineer inherits context, not mystery.",
    },
  ],
};

export const careerHighlights = [
  {
    year: "2014",
    title: "Oracle PL/SQL Developer",
    org: "Enterprise IT",
    body: "Began building reporting and back-office logic on Oracle Database. Learned to read execution plans and respect the data model.",
  },
  {
    year: "2017",
    title: "Oracle APEX Developer",
    org: "Line-of-Business Applications",
    body: "Delivered departmental APEX applications, graduating to interactive grids, dynamic actions, and shared component architecture.",
  },
  {
    year: "2019",
    title: "Senior APEX Developer & Integration Engineer",
    org: "Enterprise Platforms",
    body: "Owned ORDS REST integration with LDAP/SSO and legacy systems. Introduced versioned deployment for APEX and PL/SQL.",
  },
  {
    year: "2021",
    title: "Technical Lead",
    org: "Mission-Critical Systems",
    body: "Led delivery of the workforce operations platform serving 3,500+ users. Architected row-level security and PL/SQL transactional packages.",
  },
  {
    year: "2023",
    title: "Enterprise Application Architect",
    org: "Cross-Portfolio Engineering",
    body: "Architected reconciliation and field-operations platforms. Introduced Docker & CI/CD for platform services and owned production operations.",
  },
  {
    year: "2025",
    title: "Senior Oracle APEX Developer & Technical Lead",
    org: "Enterprise Architecture",
    body: "Leading architecture, delivery, and operation of business-critical Oracle systems — from data model to Kubernetes-deployed platform services.",
  },
];

export type ExpertiseArea = {
  id: string;
  label: string;
  icon: string;
  tagline: string;
  intro: string;
  capabilities: { title: string; description: string; points: string[] }[];
};

export const apexExpertise: ExpertiseArea = {
  id: "apex",
  label: "Oracle APEX",
  icon: "Layout",
  tagline: "APEX is not a low-code tool. It is an enterprise application platform.",
  intro:
    "I treat Oracle APEX as a full application platform — with the same architectural rigor I would bring to any enterprise framework. Components are shared, logic is centralized in PL/SQL, access is enforced at the database, and deployment is automated.",
  capabilities: [
    {
      title: "Application Architecture",
      description: "Structuring APEX applications for scale and maintainability.",
      points: [
        "Shared components for consistent navigation, lists, and themes",
        "Page-mode and module separation for complex applications",
        "Subscription model for reusable components across applications",
        "Build option groups for environment-specific behavior",
      ],
    },
    {
      title: "Interactive Reports & Grids",
      description: "Enterprise-grade data interaction at scale.",
      points: [
        "Interactive grids with editable cells and controlled validations",
        "Optimized report sources via SQL with bind variables",
        "Saved report variants for operational user workflows",
        "Pagination and row-fetch tuning for large datasets",
      ],
    },
    {
      title: "Dynamic Actions & Client Logic",
      description: "Responsive UX without sacrificing server-side control.",
      points: [
        "Declarative dynamic actions for conditional visibility & validation",
        "AJAX callbacks routed through PL/SQL for security",
        "JavaScript executed only for presentation, never for business rules",
      ],
    },
    {
      title: "Authentication & Authorization",
      description: "Identity and access treated as architecture, not configuration.",
      points: [
        "LDAP, SSO, and OAuth authentication schemes",
        "Authorization schemes scoped to application & page level",
        "Session state protection across all items",
        "Row-level security bridged from session context",
      ],
    },
    {
      title: "Session State Management",
      description: "Predictable state, no hidden surprises.",
      points: [
        "Item protection levels enforced consistently",
        "Bind variables in all SQL — no string concatenation",
        "Session state purged and managed for security",
      ],
    },
    {
      title: "Performance Optimization",
      description: "APEX is only as fast as the SQL beneath it.",
      points: [
        "Report source SQL reviewed against execution plans",
        "Caching strategies for reference data",
        "Lazy loading and pagination for large result sets",
        "Avoiding PL/SQL context switches in hot paths",
      ],
    },
    {
      title: "Deployment & Version Control",
      description: "Repeatable, auditable releases — not builder exports.",
      points: [
        "SQLcl-driven exports versioned in Git",
        "CI/CD pipelines with automated smoke tests",
        "Environment-separated builds with build options",
        "Rollback strategy for every release",
      ],
    },
    {
      title: "REST Data Sources & ORDS",
      description: "APEX as both consumer and provider of services.",
      points: [
        "REST Data Sources for external integration",
        "ORDS modules exposing APEX-backed services",
        "OAuth-secured APIs with consistent contracts",
      ],
    },
  ],
};

export const databaseExpertise: ExpertiseArea = {
  id: "database",
  label: "Database Engineering",
  icon: "Database",
  tagline: "I design data platforms, not only tables.",
  intro:
    "The database is where enterprise systems live or die. I design schemas that encode business rules, PL/SQL packages that centralize mutation logic, and indexing strategies validated against real execution plans — not assumptions.",
  capabilities: [
    {
      title: "Data Modeling",
      description: "Schemas that encode business semantics.",
      points: [
        "Relational modeling for transactional systems of record",
        "Dimensional modeling for analytical workloads",
        "Constraint-driven integrity: foreign keys, checks, not-null",
        "Naming conventions and consistent typing",
      ],
    },
    {
      title: "PL/SQL Architecture",
      description: "Centralized, auditable business logic.",
      points: [
        "Packages grouping related procedures and functions",
        "Specification/body separation for stable APIs",
        "Exception handling with meaningful, logged errors",
        "Autonomous transactions for auditing without rollback side-effects",
      ],
    },
    {
      title: "Stored Procedures, Functions & Triggers",
      description: "Controlled mutation paths.",
      points: [
        "Procedures as the single entry point for entity mutations",
        "Functions for pure, reusable computations",
        "Triggers used sparingly — for auditing and derived columns, not business rules",
      ],
    },
    {
      title: "Indexing & Query Optimization",
      description: "Performance designed in, not tuned in panic.",
      points: [
        "B-tree and bitmap indexes chosen by access pattern",
        "Execution plan analysis with EXPLAIN PLAN and DBMS_XPLAN",
        "Avoiding implicit conversions and non-sargable predicates",
        "Join methods understood and influenced",
      ],
    },
    {
      title: "Partitioning Strategy",
      description: "Scale through structure.",
      points: [
        "Range partitioning for time-series data and archival",
        "List partitioning for categorical segmentation",
        "Partition pruning for efficient scans",
        "Local indexes aligned with partitioning",
      ],
    },
    {
      title: "Security & Auditing",
      description: "Defense at the data layer.",
      points: [
        "Least-privilege schemas and roles",
        "Row-level security (VPD) policies",
        "Fine-grained auditing on sensitive tables",
        "Encrypted columns and credential vaulting",
      ],
    },
    {
      title: "Data Integrity & Concurrency",
      description: "Correctness under load.",
      points: [
        "Explicit transactions with row-level locking",
        "Optimistic concurrency where appropriate",
        "Constraint enforcement as the first line of defense",
        "Idempotent operations for safe retries",
      ],
    },
  ],
};

export const integrationExpertise: ExpertiseArea = {
  id: "integration",
  label: "Integration Architecture",
  icon: "Network",
  tagline: "Enterprise connectivity is a contract, not a connection.",
  intro:
    "No enterprise system stands alone. I design integration as a set of explicit, governed contracts — REST APIs with versioning, secure authentication, and predictable failure modes — so that the system remains safe to evolve.",
  capabilities: [
    {
      title: "ORDS REST Services",
      description: "Oracle as a first-class API provider.",
      points: [
        "ORDS module design with resource templates",
        "REST handlers backed by PL/SQL for security",
        "Versioned API paths for safe evolution",
        "Consistent error contracts and status codes",
      ],
    },
    {
      title: "API Design & Governance",
      description: "Contracts that survive change.",
      points: [
        "Resource-oriented, noun-based routing",
        "Pagination, filtering, and sorting conventions",
        "Idempotency keys for safe retries",
        "Documented schemas with examples",
      ],
    },
    {
      title: "Authentication & Identity",
      description: "Federated, standards-based access.",
      points: [
        "OAuth 2.0 flows for machine and user clients",
        "JWT validation and claims-based authorization",
        "LDAP integration for directory-backed identity",
        "SSO with session bridging into APEX",
      ],
    },
    {
      title: "Legacy & Third-Party Integration",
      description: "Connecting old systems safely.",
      points: [
        "Adapter patterns for heterogeneous protocols",
        "Scheduled batch synchronization with audit",
        "Canonical data models to decouple systems",
        "Anti-corruption layers at integration boundaries",
      ],
    },
    {
      title: "Data Synchronization",
      description: "Consistency across boundaries.",
      points: [
        "Event-driven sync where supported",
        "Change-data-capture patterns for near-real-time",
        "Conflict resolution rules for bidirectional sync",
        "Reconciliation jobs to verify consistency",
      ],
    },
    {
      title: "Resilience & Failure Handling",
      description: "Systems that degrade gracefully.",
      points: [
        "Circuit breakers for external dependencies",
        "Retry with exponential backoff and jitter",
        "Dead-letter queues for failed operations",
        "Idempotent consumers for safe reprocessing",
      ],
    },
  ],
};

export const devopsExpertise: ExpertiseArea = {
  id: "devops",
  label: "DevOps & Platform",
  icon: "Container",
  tagline: "I own delivery from development to production.",
  intro:
    "Enterprise credibility requires engineering the delivery pipeline as carefully as the application. I containerize platform services, automate releases through CI/CD, and operate production with monitoring, logging, and recovery strategy.",
  capabilities: [
    {
      title: "Containers & Orchestration",
      description: "Portable, predictable environments.",
      points: [
        "Docker images for application platform services",
        "Kubernetes manifests with resource limits and probes",
        "Helm charts for repeatable deployments",
        "Environment-separated configuration via ConfigMaps/Secrets",
      ],
    },
    {
      title: "CI/CD Pipelines",
      description: "Every change is built, tested, and gated.",
      points: [
        "Git-based pipelines triggered on merge",
        "SQLcl-driven schema and APEX deployment",
        "Automated smoke tests before release",
        "Manual approval gates for production",
      ],
    },
    {
      title: "Environment Management",
      description: "Parity across the lifecycle.",
      points: [
        "Dev, test, staging, and production parity",
        "Data masking for non-production environments",
        "Reproducible environment provisioning",
        "Controlled, logged schema migrations",
      ],
    },
    {
      title: "Monitoring & Observability",
      description: "You operate what you can see.",
      points: [
        "Application and database metrics dashboards",
        "Centralized logging with structured events",
        "Alerting on SLOs, not just thresholds",
        "Tracing for request flow across services",
      ],
    },
    {
      title: "Backup & Recovery",
      description: "Recovery is designed, not hoped for.",
      points: [
        "RMAN and logical backup strategies",
        "Point-in-time recovery capability",
        "Tested restore procedures",
        "Documented RTO and RPO per system",
      ],
    },
    {
      title: "Infrastructure Automation",
      description: "Infrastructure as code, not click-ops.",
      points: [
        "Declarative configuration under version control",
        "Reproducible provisioning scripts",
        "Secrets managed in vaults, not repos",
        "Drift detection and remediation",
      ],
    },
  ],
};

export type TechCategory = {
  id: string;
  label: string;
  icon: string;
  description: string;
  technologies: { name: string; note: string }[];
};

export const techEcosystem: TechCategory[] = [
  {
    id: "oracle",
    label: "Oracle Ecosystem",
    icon: "Database",
    description: "The core platform for the systems I architect and operate.",
    technologies: [
      { name: "Oracle Database 19c / 23ai", note: "Systems of record, partitioning, RLS" },
      { name: "Oracle APEX 22.2 / 24.1", note: "Enterprise application platform" },
      { name: "ORDS", note: "REST services & API layer" },
      { name: "PL/SQL", note: "Centralized business logic" },
      { name: "SQLcl", note: "Automated, scriptable deployment" },
      { name: "Oracle REST Data Services", note: "API gateway into the database" },
    ],
  },
  {
    id: "application",
    label: "Application Development",
    icon: "Layout",
    description: "Frameworks and patterns for building business applications.",
    technologies: [
      { name: "Oracle APEX", note: "Primary enterprise application platform" },
      { name: "PL/SQL Web Toolkit", note: "Low-level HTTP handling where needed" },
      { name: "JavaScript / TypeScript", note: "Client-side presentation logic" },
      { name: "HTML / CSS", note: "Theming and responsive UI" },
    ],
  },
  {
    id: "backend",
    label: "Backend & APIs",
    icon: "Server",
    description: "Service-layer engineering and API design.",
    technologies: [
      { name: "ORDS REST", note: "Oracle-backed REST APIs" },
      { name: "OAuth 2.0 / JWT", note: "Authentication & authorization" },
      { name: "REST API Design", note: "Resource-oriented, versioned contracts" },
      { name: "Java / Spring Boot", note: "Ancillary platform services" },
    ],
  },
  {
    id: "database",
    label: "Data Engineering",
    icon: "Database",
    description: "Modeling, performance, and integrity at the data layer.",
    technologies: [
      { name: "Oracle SQL", note: "Set-based thinking, analytics" },
      { name: "PL/SQL Packages", note: "Transactional logic & APIs" },
      { name: "Partitioning", note: "Range & list strategies" },
      { name: "Materialized Views", note: "Aggregation & isolation" },
      { name: "Execution Plans", note: "DBMS_XPLAN, optimization" },
    ],
  },
  {
    id: "devops",
    label: "DevOps & Platform",
    icon: "Container",
    description: "Delivery, operations, and infrastructure maturity.",
    technologies: [
      { name: "Docker", note: "Containerized platform services" },
      { name: "Kubernetes", note: "Orchestration & scaling" },
      { name: "Git", note: "Version control & branching strategy" },
      { name: "CI/CD", note: "Automated, gated releases" },
      { name: "Linux", note: "Server administration & scripting" },
      { name: "Monitoring / Logging", note: "Observability & alerting" },
    ],
  },
  {
    id: "security",
    label: "Security & Identity",
    icon: "ShieldCheck",
    description: "Defense-in-depth across layers.",
    technologies: [
      { name: "Row-Level Security", note: "VPD policies at the database" },
      { name: "LDAP / SSO", note: "Federated identity" },
      { name: "OAuth 2.0", note: "Token-based authorization" },
      { name: "Auditing", note: "Fine-grained auditing & traceability" },
      { name: "Secrets Management", note: "Vaulted credentials" },
    ],
  },
  {
    id: "integration",
    label: "Integration",
    icon: "Network",
    description: "Connecting enterprise systems safely.",
    technologies: [
      { name: "REST APIs", note: "ORDS-backed service contracts" },
      { name: "Data Synchronization", note: "Batch & event-driven sync" },
      { name: "Legacy Adapters", note: "Anti-corruption layers" },
      { name: "Message Queues", note: "Asynchronous, resilient processing" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend & UX",
    icon: "MonitorSmartphone",
    description: "Presentation layer and user experience.",
    technologies: [
      { name: "APEX Universal Theme", note: "Responsive, themed UI" },
      { name: "Interactive Grids", note: "Enterprise data interaction" },
      { name: "Dynamic Actions", note: "Declarative client behavior" },
      { name: "Responsive Design", note: "Mobile & desktop parity" },
    ],
  },
];

export type Article = {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  readTime: string;
  date: string;
  highlights: string[];
};

export const articles: Article[] = [
  {
    id: "apex-as-platform",
    title: "Oracle APEX Is an Enterprise Application Platform, Not a Low-Code Tool",
    category: "Oracle APEX",
    excerpt:
      "Why the distinction matters: treating APEX as a platform demands shared components, centralized PL/SQL logic, and automated deployment — the same rigor as any enterprise framework.",
    readTime: "8 min read",
    date: "2025-09-12",
    highlights: [
      "Shared components and subscription models for consistency",
      "Centralized mutation paths through PL/SQL packages",
      "Versioned, CI/CD-driven deployment replacing builder exports",
    ],
  },
  {
    id: "read-the-plan",
    title: "Read the Execution Plan Before You Write the Index",
    category: "Performance",
    excerpt:
      "Indexing by intuition creates more problems than it solves. A disciplined workflow: read the plan, understand the access path, then decide — with examples.",
    readTime: "10 min read",
    date: "2025-08-03",
    highlights: [
      "EXPLAIN PLAN and DBMS_XPLAN as primary tools",
      "Recognizing table scans vs. index access",
      "Set-based thinking vs. row-by-row processing",
    ],
  },
  {
    id: "rls-not-filters",
    title: "Row-Level Security Beats Application Filters Every Time",
    category: "Database Engineering",
    excerpt:
      "Enforcing access control at the database with VPD policies eliminates an entire class of data-leak bugs — regardless of how the data is queried.",
    readTime: "7 min read",
    date: "2025-06-21",
    highlights: [
      "VPD policies enforced at the database engine",
      "Session context bridging from APEX login",
      "Consistent protection across SQL, reports, and APIs",
    ],
  },
  {
    id: "apex-deployment",
    title: "Repeatable APEX Deployment With SQLcl and CI/CD",
    category: "DevOps",
    excerpt:
      "Manual builder exports don't scale. A versioned, automated pipeline exporting APEX and PL/SQL via SQLcl turns release day into a non-event.",
    readTime: "9 min read",
    date: "2025-05-10",
    highlights: [
      "SQLcl exports versioned in Git",
      "Automated smoke tests before release",
      "Blue-green APEX builds with rollback",
    ],
  },
  {
    id: "integration-contracts",
    title: "Design Integration as a Contract, Not a Connection",
    category: "Integration Architecture",
    excerpt:
      "Enterprise systems evolve safely when integration is governed by explicit contracts: versioned APIs, consistent error shapes, and predictable failure modes.",
    readTime: "8 min read",
    date: "2025-03-18",
    highlights: [
      "Resource-oriented, versioned REST contracts",
      "Idempotency for safe retries",
      "Anti-corruption layers at boundaries",
    ],
  },
  {
    id: "set-based-thinking",
    title: "Set-Based Thinking: The PL/SQL Performance Discipline",
    category: "PL/SQL",
    excerpt:
      "Row-by-row procedural logic is the most common cause of PL/SQL performance problems. Thinking in sets transforms slow loops into minutes-long operations.",
    readTime: "11 min read",
    date: "2025-01-27",
    highlights: [
      "Bulk collect and FORALL patterns",
      "SQL-driven matching instead of nested loops",
      "When procedural logic is actually justified",
    ],
  },
];

export const aboutBio = {
  lead: "I design systems that solve complex operational problems.",
  paragraphs: [
    "For over a decade I have architected, built, and operated business-critical applications on the Oracle stack — from the data model to the deployment pipeline. My work serves 3,500+ enterprise users across workforce operations, financial reconciliation, and distributed field systems.",
    "I am not a developer who happens to know Oracle. I am an enterprise application architect who believes the database is the foundation of trustworthy software, that APEX is a serious platform when treated as one, and that delivery discipline is what separates production systems from prototypes.",
    "My approach is layered: the schema encodes the business, PL/SQL centralizes the mutation paths, ORDS exposes governed contracts, APEX projects a sound system to users, and CI/CD keeps the whole thing safe to change. Every layer is designed deliberately, documented honestly, and operated ownership.",
  ],
  methodology: [
    {
      step: "01",
      title: "Understand the operational reality",
      body: "Before any design, I sit with the users who run the process. The architecture must serve the workflow, not the other way around.",
    },
    {
      step: "02",
      title: "Model the data and the integrity",
      body: "The schema and its constraints are the contract. I design the system of record first, with explicit mutation paths and security policies.",
    },
    {
      step: "03",
      title: "Centralize the business logic",
      body: "PL/SQL packages own validation, transactions, and auditing. The UI and APIs are projections of that logic — never the source of truth.",
    },
    {
      step: "04",
      title: "Engineer the delivery",
      body: "Versioned, automated, gated. If a release can't be repeated, it isn't ready. Rollback is designed in, not improvised.",
    },
    {
      step: "05",
      title: "Operate with ownership",
      body: "I run what I build. Monitoring, logging, backup, and recovery are part of the deliverable — not someone else's problem.",
    },
  ],
  leadership: [
    {
      icon: "Users",
      title: "I lead by making decisions explicit",
      body: "Every significant decision is recorded as an ADR: the problem, the options, the trade-off, the reasoning. Teams inherit context, not guesswork.",
    },
    {
      icon: "GraduationCap",
      title: "I raise the level of everyone around me",
      body: "Code reviews, architecture sessions, and pairing focused on principles — not nitpicks. The goal is engineers who think in systems.",
    },
    {
      icon: "Target",
      title: "I keep the business outcome in view",
      body: "Technology serves the operation. I push back on gold-plating and keep delivery tied to measurable business value.",
    },
  ],
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "case-studies", label: "Case Studies" },
  { id: "apex", label: "APEX Expertise" },
  { id: "database", label: "Database" },
  { id: "integration", label: "Integration" },
  { id: "devops", label: "DevOps" },
  { id: "ecosystem", label: "Tech Ecosystem" },
  { id: "articles", label: "Articles" },
] as const;

export type ViewId = (typeof navItems)[number]["id"];
