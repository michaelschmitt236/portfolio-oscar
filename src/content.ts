/**
 * All portfolio copy lives here so components only handle layout.
 *
 * Accuracy rule: every claim below comes from the résumé, from the public
 * product sites, or from skills, roles, and results John has supplied directly.
 * Platform figures (customer counts and the like) are attributed to the
 * product, never to John; `contribution` and `outcome` are John's own work.
 * Anything not supplied is left `undefined` and omitted — never invented.
 */
import ChainImg from "@/assets/projects/chain.webp";
import OverjoyImg from "@/assets/projects/overjoy.webp";
import LaunchPalImg from "@/assets/projects/launchpal.webp";
import CradlImg from "@/assets/projects/cradl.webp";
import ElmahImg from "@/assets/projects/elmah.webp";
import TalliaImg from "@/assets/projects/tallia.webp";
import QuepidImg from "@/assets/projects/quepid.webp";
import PromptLayerImg from "@/assets/projects/promptlayer.webp";
import SqlWatchImg from "@/assets/projects/sqlwatch.webp";

export const profile = {
  firstName: "John",
  lastName: "Chohon",
  initials: "JC",
  title: "Lead AI & Infrastructure Engineer",
  specialization: "Document extraction & Azure",
  statement:
    "Software engineering lead with 9 years of experience building and operating applications. I shipped a Python extraction service on Microsoft Azure that cut median review time from 14 to 8 minutes per report, and I build C# services that recover interrupted jobs.",
  summary:
    "Software engineering lead with 9 years of experience building and operating applications. Shipped a Python extraction service on Microsoft Azure that cut median review time from 14 to 8 minutes per report. Builds C# services that recover interrupted jobs and leads engineers through design reviews, releases, and incidents.",
  location: "Colorado Springs, Colorado, United States",
  email: "johnchohon.1996@gmail.com",
  phone: "+1 (786) 496-3307",
  phoneHref: "tel:+17864963307",
  /** Not on the résumé. */
  availability: undefined as string | undefined,
};

/** External profiles. `undefined` = not supplied yet (flagged in dev). */
export const links = {
  resume: "/resume",
  github: "https://github.com/johnchohon",
  linkedin: "https://www.linkedin.com/in/john-chohon-296763b5",
};

export const heroStats = [
  { value: "8 min", label: "Median review time per report, down from 14", source: "Corteva" },
  { value: "34/40", label: "Answers citing the governing clause and revision", source: "Kiewit" },
  { value: "5 min", label: "Refresh after reindexing amended sections, down from 18", source: "Kiewit" },
  { value: "1.3s", label: "95th-percentile queue load time, down from 4.2s", source: "OTTR / CareDx" },
];

export type Annotation = { x: number; y: number; note: string };

export type Project = {
  title: string;
  category: string;
  link: string;
  image: string;
  /** The problem the product solves, in one line. */
  problem: string;
  /** What the product does, in one sentence. */
  summary?: string;
  /** Your personal contribution (renders when supplied). */
  contribution?: string;
  /** A result you can share (renders when supplied). */
  outcome?: string;
  /** Numbered notes pinned on the screenshot (percent coordinates). */
  annotations?: Annotation[];
};

export const featuredProjects: Project[] = [
  {
    title: "Cradl AI",
    category: "Invoice extraction · Review",
    link: "https://cradl.ai/invoice-ocr-ai",
    image: CradlImg,
    problem: "A flagged field should not make a reviewer recheck the entire invoice.",
    summary:
      "The invoice sits beside its extracted fields and line items, so a reviewer can see where a flagged value came from, why it needs attention, and correct it before export to a webhook.",
    annotations: [
      { x: 62, y: 72, note: "Line items on the source invoice." },
      { x: 82, y: 40, note: "Extracted fields beside the document." },
    ],
  },
  {
    title: "elmah.io",
    category: ".NET · Azure monitoring",
    link: "https://elmah.io/azure-error-logging/",
    image: ElmahImg,
    problem: "Errors from ASP.NET Core apps, WebJobs, and Azure Functions need a path back to the release that introduced them.",
    summary: "elmah.io tracks those errors, connects them to Azure Pipelines releases, and supports follow-up in Azure Boards.",
    annotations: [
      { x: 52, y: 27, note: "Errors tied to an Azure Pipelines release." },
      { x: 78, y: 27, note: "Follow-up in Azure Boards." },
    ],
  },
  {
    title: "Chain",
    category: "Freight · Driver texting",
    link: "https://www.trychain.com/",
    image: ChainImg,
    problem: "Brokers need updates and paperwork from drivers on every active load, without asking drivers to install an app.",
    summary:
      "Chain texts drivers about their load and logs each reply to the TMS. Drivers answer in the thread and send proof of delivery as a photo, and anything Chain's AI can't resolve reaches the load's team by email, Slack, or Teams. Chain reports serving more than 100 freight brokerages and 3PLs.",
    annotations: [
      { x: 61, y: 42, note: "Chain texts the driver the pickup number." },
      { x: 67.5, y: 53.5, note: "The driver replies by text, and the check-in is written to the TMS." },
    ],
  },
  {
    title: "Overjoy",
    category: "Wholesale sales · Reorders",
    link: "https://www.overjoy.ai/",
    image: OverjoyImg,
    problem: "A wholesale team needs to see which retailers are due to reorder and who to follow up with next.",
    summary:
      "Overjoy's wholesale CRM shows what each retailer ordered, spots who is due for a restock, and follows up with a link to reorder.",
    annotations: [
      { x: 78, y: 80.5, note: "What each retailer ordered, and who is due for a restock." },
      { x: 21, y: 48.5, note: "AI agents draft follow-ups and personal reorder reminders." },
    ],
  },
  {
    title: "Tallia",
    category: "Tax research · Citations",
    link: "https://tallia.ai/research",
    image: TalliaImg,
    problem: "A tax answer is hard to check when the supporting passage is not next to the claim.",
    summary:
      "Tallia answers from legislation, tax authority guidance, and case law. Hovering a numbered citation shows the source title and the supporting passage beside the answer.",
    annotations: [{ x: 74, y: 48, note: "Numbered citations through the analysis." }],
  },
  {
    title: "LaunchPal",
    category: "Food & beverage · Prospecting",
    link: "https://www.launchpal.io/",
    image: LaunchPalImg,
    problem: "A food or drink brand's outreach is wasted on stores that would never stock the product.",
    summary:
      "LaunchPal finds cafés, grocers, and gyms that fit a food or drink brand, writes to each buyer, and brings every reply into one inbox. Follow-ups to a store stop as soon as it replies.",
    annotations: [
      { x: 31, y: 25, note: "Replies from every sending mailbox land in one inbox." },
      { x: 82, y: 68.5, note: "Each reply is matched to its store, even when a buyer answers from another address." },
    ],
  },
  {
    title: "Quepid",
    category: "Search relevance",
    link: "https://quepidapp.com/",
    image: QuepidImg,
    problem: "Search gets better only when experts and engineers score the same queries.",
    summary:
      "Domain experts rate how well documents answer test queries, and those ratings are tracked as engineers tune the engine so a regression shows up.",
    annotations: [
      { x: 57, y: 33, note: "A score for each test query." },
      { x: 74, y: 60, note: "Documents rated for that query." },
    ],
  },
  {
    title: "PromptLayer",
    category: "Model evaluation",
    link: "https://www.promptlayer.com/evaluations/",
    image: PromptLayerImg,
    problem: "A prompt or model change needs a decision on real cases, not a single score.",
    summary:
      "Historical requests run through the candidates side by side. The same response can show a code check, a human grade, and a model-generated score, and the runs can sit in CI/CD.",
    annotations: [
      { x: 42, y: 86, note: "The output under test." },
      { x: 80, y: 88, note: "A score on this response." },
    ],
  },
  {
    title: "SQLWATCH Cloud",
    category: "Azure SQL · Diagnostics",
    link: "https://sqlwatch.cloud/features/",
    image: SqlWatchImg,
    problem: "Expensive queries, waits, and blocking chains are hard to see from outside Azure SQL.",
    summary:
      "SQLWATCH shows those queries, wait statistics, and blocking chains. Opening a blocking session shows its query text, wait time, and the sessions it holds up.",
    annotations: [
      { x: 74, y: 53, note: "Blocking, jobs, and errors on the instance." },
      { x: 72, y: 48, note: "CPU on the instance." },
    ],
  },
];

export const moreProjects: Project[] = [];

/* ------------------------------------------------------------------ */
/* Case study — built only from the Corteva Agriscience résumé entry.  */
/* ------------------------------------------------------------------ */

export type DiagramNode =
  | "report"
  | "extract"
  | "api"
  | "workers"
  | "review"
  | "quality"
  | "dash"
  | "infra";

export type CaseStep = {
  id: string;
  label: string;
  /** Diagram nodes highlighted while this step is being read. */
  focus: DiagramNode[];
  body?: string;
  list?: string[];
  decisions?: { title: string; tradeoff: string }[];
  stats?: { value: string; label: string }[];
  headline?: string;
};

export const caseStudy = {
  eyebrow: "Case study · Corteva Agriscience · 2023 – 2026",
  title: "Extracting plot IDs and yields from field trial reports",
  /** Phrase inside `title` drawn in the accent italic. */
  titleAccent: "field trial reports",
  lede: "A Python extraction service on Microsoft Azure, with a C# API and workers that resume interrupted imports. Median staff review time fell from 14 to 8 minutes per report.",
  stack: [
    "Python",
    "C#",
    "ASP.NET Core",
    ".NET",
    "Azure Service Bus",
    "React",
    "TypeScript",
    "App Service",
    "Azure Pipelines",
    "Application Insights",
  ],
  steps: [
    {
      id: "problem",
      label: "Problem",
      focus: ["report", "review"],
      body: "Staff reviewed field trial reports for plot IDs and yields. In the six weeks before the extraction service launched, median review time was 14 minutes per report.",
    },
    {
      id: "constraints",
      label: "Constraints",
      focus: ["extract", "workers", "quality"],
      list: [
        "Handwritten plot IDs were misread.",
        "Yield units were inconsistent from report to report.",
        "An interrupted import had to resume without writing the result twice.",
      ],
    },
    {
      id: "decisions",
      label: "Key decisions",
      focus: ["extract", "api", "workers", "review", "infra"],
      decisions: [
        {
          title: "Python service for plot IDs and yields",
          tradeoff:
            "The service extracts plot IDs and yields from the report. Median review time in the six weeks after launch was compared with the six weeks before.",
        },
        {
          title: "C# API and .NET workers on Azure Service Bus",
          tradeoff:
            "Job keys and checkpoints so an interrupted import can resume. In a recovery test, all 30 resumed without duplicate results.",
        },
        {
          title: "Correct the value beside its source page",
          tradeoff:
            "A React and TypeScript screen to submit a report, follow its progress, and edit an extracted value next to the page it came from. Original and corrected values are both saved.",
        },
        {
          title: "Azure Pipelines and managed identities",
          tradeoff:
            "App Service deploys are automated and worker permissions stay scoped. The release dashboard shows latency, failure rate, and Azure cost per completed report.",
        },
      ],
    },
    {
      id: "evaluation",
      label: "Evaluation",
      focus: ["extract", "quality", "review"],
      body: "Accuracy criteria were set with agronomists. Reviewers’ corrections became release tests for misread handwritten plot IDs and inconsistent yield units.",
      stats: [
        { value: "8 min", label: "median review time per report, down from 14" },
        { value: "25", label: "production reports audited each week" },
        { value: "30", label: "interrupted imports resumed without duplicates" },
      ],
    },
    {
      id: "outcome",
      label: "Outcome",
      focus: ["dash", "workers", "infra"],
      headline: "8 min",
      body: "Median staff review time per report in the six weeks after launch, down from 14 minutes in the six weeks before. When a growing worker pool exhausted database connections, Application Insights traces isolated the bottleneck. Capping concurrency cleared 180 queued reports in 45 minutes.",
    },
    {
      id: "lessons",
      label: "Lessons",
      focus: ["report", "extract", "api", "workers", "review", "quality", "dash", "infra"],
      list: [
        "Median review time moved from 14 minutes to 8, measured across the six weeks before launch and the six weeks after.",
        "Reviewers’ corrections became release tests for misread handwritten plot IDs and inconsistent yield units.",
        "Job keys and checkpoints let all 30 interrupted imports in the recovery test resume without duplicate results.",
        "Application Insights traces isolated the database-connection bottleneck. Capping concurrency cleared 180 queued reports in 45 minutes.",
      ],
    },
  ] as CaseStep[],
};

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

export const experiences = [
  {
    company: "Kiewit",
    role: "Lead AI Software Engineer",
    location: "Remote from Colorado Springs, Colorado, United States · Part-time",
    period: "Oct 2026 – Present",
    start: "2026",
    oneLine: "A Python search pilot for estimators reviewing bid specifications, with citation checks and incremental indexing.",
    metrics: ["34 of 40 cited the governing clause", "18 min to 5 min refresh"],
    tech: ["Python", "Incremental indexing"],
    highlights: [
      "Built a Python search pilot for estimators reviewing bid specifications. On 40 questions from past bids, the tool cited the governing clause and revision in 34 cases, up from 27 with keyword search.",
      "Worked with project engineers to score answer accuracy separately from citation accuracy. Added a test for superseded clauses after reviewers found answers that quoted the right wording from an obsolete revision.",
      "Led architecture reviews and mentored two engineers implementing incremental indexing. On a pilot bid package, reindexing only the amended sections cut refresh time from 18 minutes to 5.",
    ],
  },
  {
    company: "Corteva Agriscience",
    role: "Senior Software Engineer",
    location: "Remote from Colorado Springs, Colorado, United States",
    period: "Apr 2023 – Oct 2026",
    start: "2023",
    oneLine: "A Python extraction service for field-trial reports, with a C# API and Azure workers that resume interrupted imports.",
    metrics: ["14 to 8 min median review", "30 interrupted imports resumed", "180 reports cleared in 45 min"],
    tech: ["Python", "C#", "ASP.NET Core", ".NET", "Azure Service Bus", "React", "TypeScript", "App Service", "Azure Pipelines", "Application Insights"],
    highlights: [
      "Shipped a Python service that extracted plot IDs and yields from field trial reports. Median staff review time fell from 14 to 8 minutes per report in the six weeks after launch compared with the prior six weeks.",
      "Set accuracy criteria with agronomists and audited 25 production reports each week. Used reviewers’ corrections to build release tests for misread handwritten plot IDs and inconsistent yield units.",
      "Designed a C# API in ASP.NET Core and .NET workers backed by Azure Service Bus. Added job keys and checkpoints so all 30 interrupted imports in a recovery test resumed without duplicate results.",
      "Built a React and TypeScript interface where staff could submit a report, follow its progress, and correct an extracted value beside its source page. Saved the original and corrected values for quality review.",
      "Automated App Service deployments with Azure Pipelines and scoped worker permissions with managed identities. Gave the release team a dashboard showing latency, failure rate, and Azure cost per completed report.",
      "Coordinated the response when a growing worker pool exhausted database connections. Used Application Insights traces to isolate the bottleneck, capped concurrency, and cleared 180 queued reports in 45 minutes.",
    ],
  },
  {
    company: "OTTR / CareDx, Inc.",
    role: "Senior Software Developer | Previously Software Developer 2",
    location: "Omaha, Nebraska, United States",
    period: "Nov 2018 – Apr 2023",
    start: "2018",
    oneLine: "C# services that match lab results to transplant records, with a staged Azure SQL migration and faster coordinator queues.",
    metrics: ["4.2s to 1.3s load time", "12 cases turned into regression tests"],
    tech: ["C#", "Azure SQL Database", "SQL"],
    highlights: [
      "Developed C# services that matched incoming lab results to transplant records. Routed ambiguous matches to a coordinator with the original message attached so they could resolve the discrepancy.",
      "Designed the Azure SQL Database schema for import batches, messages, and review decisions. Staged the migration across two releases so incoming results could be processed while the new tables were populated.",
      "Traced slow coordinator work queues to a SQL scan of closed cases. Indexed center, status, and received date, reducing 95th-percentile load time from 4.2 to 1.3 seconds across comparable weeks before and after release.",
      "Partnered with QA to turn 12 duplicate-message and out-of-order delivery cases into automated regression tests. Used them in code reviews to show how replaying a message could overwrite a newer result.",
    ],
  },
  {
    company: "Securities America, Inc.",
    role: "Developer",
    location: "La Vista, Nebraska, United States",
    period: "Jan 2018 – Jan 2019",
    start: "2018",
    oneLine: "C# checks for missing signatures and inconsistent account fields, plus a SQL Server reconciliation of nightly account updates.",
    metrics: ["26 to 12 returns in a 200-request review"],
    tech: ["C#", "SQL Server"],
    highlights: [
      "Added C# checks for missing signatures and inconsistent account fields in an advisor portal. In a review of 200 requests before and 200 after release, returns for those errors fell from 26 to 12.",
      "Wrote SQL Server queries that compared nightly account updates with source records and listed only unmatched entries. Trained the support analyst to run the reconciliation during a three-month part-time handoff.",
    ],
  },
  {
    company: "Statistics & Control, Inc.",
    role: "Software Engineer",
    location: "West Des Moines, Iowa, United States",
    period: "Aug 2017 – Jan 2018",
    start: "2017",
    oneLine: "A C# telemetry view for sensor readings, and a Python utility that replays recorded feeds.",
    metrics: ["30 min to 10 min median setup"],
    tech: ["C#", "Python"],
    highlights: [
      "Built a C# telemetry view that displayed timestamps and units alongside readings, helping field engineers distinguish a stopped sensor feed from a machine running at a steady value.",
      "Wrote a Python utility to replay recorded sensor feeds. Across six archived fault cases, it cut median setup time to reproduce a display issue from 30 minutes to 10.",
    ],
  },
];

export const education = {
  degree: "Computer Engineering coursework (degree incomplete)",
  school: "University of Nebraska–Lincoln",
  location: undefined as string | undefined,
  /** Start year, shown as the timeline marker. */
  year: "2014",
  period: "2014–2018",
  note: "Computer Science Learning Community member.",
};

export const professionalDevelopment: { name: string; provider: string; period: string }[] = [];

export const skillCategories = [
  {
    category: "AI engineering",
    skills: ["Python", "Document extraction", "Semantic search", "Retrieval-augmented question answering"],
  },
  {
    category: "Application development",
    skills: [
      "C#",
      ".NET",
      "ASP.NET Core",
      "TypeScript",
      "React",
      "Celery background jobs",
      "Webhooks and status callbacks",
      "Twilio SMS and Voice (A2P 10DLC)",
    ],
  },
  {
    category: "Databases",
    skills: ["SQL", "PostgreSQL", "Azure SQL Database", "SQL Server", "Schema migrations", "Query tuning"],
  },
  {
    category: "Azure infrastructure",
    skills: ["Azure Service Bus", "App Service", "Azure Pipelines", "Application Insights", "Managed identities"],
  },
];

/** Titles and descriptions are unique per URL. Home copy matches index.html. */
export const pageMeta = {
  home: {
    title: "John Chohon: Lead AI and Infrastructure Engineer",
    description:
      "John Chohon, lead AI and infrastructure engineer in Colorado Springs. Python document extraction on Azure, C# services that recover interrupted jobs, and engineering leadership.",
  },
  resume: {
    title: "John Chohon: Résumé",
    description:
      "Résumé of John Chohon, lead AI and infrastructure engineer in Colorado Springs. Roles, results, and skills from nine years of Python extraction, C#, and Azure work.",
  },
  notFound: {
    title: "Page not found: John Chohon",
    description: "This address is not a page on John Chohon's portfolio of AI and infrastructure work.",
  },
};

export const navItems = [
  { label: "Projects", id: "work" },
  { label: "Case study", id: "case-study" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
];
