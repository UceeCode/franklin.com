/**
 * All editable portfolio content lives in this file.
 * Change text here; the components read from it.
 */

/** Used for metadataBase, sitemap, robots and JSON-LD. Change to your real domain. */
export const SITE_URL = "https://franklinnkwocha.com";

export type Role = "software" | "ai";
export type Category = "Backend" | "AI" | "Full-stack";

export const profile = {
  name: "Franklin Nkwocha",
  location: "Lagos, Nigeria",
  email: "writefranklyn@gmail.com",
  linkedin: "https://www.linkedin.com/in/franklin-n/",
  github: "https://github.com/UceeCode/",
} as const;

export type RoleContent = {
  label: string;
  headline: string;
  description: string;
  resume: string;
  resumeLabel: string;
};

export const roles: Record<Role, RoleContent> = {
  software: {
    label: "Software Engineer",
    headline: "I build reliable backend and cloud systems.",
    description:
      "Software engineer in Lagos, Nigeria. Production services on GCP and Azure: payments, APIs, migrations and AI integrations.",
    resume: "/resumes/Franklin_Nkwocha_Software_Engineer_Resume.pdf",
    resumeLabel: "Software Engineer resume",
  },
  ai: {
    label: "AI Engineer",
    headline: "I build AI systems that keep working in production.",
    description:
      "AI engineer in Lagos, Nigeria. Tool-calling agents, RAG and model failover, backed by production experience at Womb WatchAI.",
    resume: "/resumes/Franklin_Nkwocha_AI_Engineer_Resume.pdf",
    resumeLabel: "AI Engineer resume",
  },
};

/** projectId links the stat to the project it came from. */
export type Stat = { value: number; suffix: string; label: string; projectId: string };

export const impact: { stats: Stat[]; note: string } = {
  stats: [
    { value: 1000, suffix: "+", label: "Women receiving AI health insights at Womb WatchAI.", projectId: "health-platform" },
    { value: 40, suffix: "%", label: "Lower external API costs from the secure API-key and rate-limiting layer.", projectId: "health-platform" },
    { value: 60, suffix: "%", label: "Faster response times from MongoDB indexing and query optimisation at Digitek.", projectId: "logistics" },
    { value: 25, suffix: "+", label: "Daily shipments supported by the logistics backend at Digitek.", projectId: "logistics" },
  ],
  note: "Led a zero-downtime infrastructure migration from Azure to GCP.",
};

export type Project = {
  id: string;
  name: string;
  organisation: string;
  categories: Category[];
  summary: string;
  highlights: string[];
  stack: string[];
  github?: string;
};

/** Listed in the Software Engineer order. The AI view moves AI-led projects first. */
export const projects: Project[] = [
  {
    id: "health-platform",
    name: "AI health platform and GCP migration",
    organisation: "Womb WatchAI",
    categories: ["Backend", "AI"],
    summary:
      "Built and deployed AI microservices giving health insights to 1,000+ women, then led the infrastructure migration from Azure to GCP.",
    highlights: [
      "Python AI microservices on Azure Container Apps.",
      "Led the full migration to GCP to cut cloud costs, with zero downtime.",
      "Built a secure inter-service layer with API-key authentication and rate limiting, reducing external API costs by 40%.",
      "Designated technical lead for the Google Cloud partnership, representing engineering needs directly with Google staff.",
    ],
    stack: ["Python", "Azure Container Apps", "Google Cloud Platform", "Docker"],
  },
  {
    id: "stripe-fulfilment",
    name: "Stripe fulfilment service",
    organisation: "Womb WatchAI",
    categories: ["Backend"],
    summary:
      "Stripe-integrated service that generates unique entity codes, stores them in PostgreSQL and triggers email delivery through Mailgun.",
    highlights: [
      "Idempotent webhook handling prevents duplicate fulfilment on retries.",
      "Deployed on GCP Cloud Run.",
      "Persistence via EF Core.",
    ],
    stack: ["C#", ".NET", "PostgreSQL", "Cloud Run"],
  },
  {
    id: "logistics",
    name: "Logistics platform backend",
    organisation: "Digitek.io",
    categories: ["Backend", "Full-stack"],
    summary: "Scalable logistics backend supporting 25+ daily shipments.",
    highlights: [
      "Real-time WebSocket and push notifications.",
      "Automated billing workflows and RESTful APIs for users and transactions.",
      "JWT/OAuth authentication with role-based access control.",
      "MongoDB indexing and query optimisation reduced response times by 60%.",
      "Unit and end-to-end tests.",
    ],
    stack: ["Node.js", "Express.js", "MongoDB"],
  },
  {
    id: "model-failover",
    name: "AI model failover",
    organisation: "Womb WatchAI",
    categories: ["AI", "Backend"],
    summary: "Custom models deployed on GCP as failover replacements for core AI services.",
    highlights: [
      "EfficientNet-B4 and Mistral-7B deployed on GCP.",
      "Eliminated downtime caused by Gemini API quota limits.",
    ],
    stack: ["Python", "Google Cloud Platform"],
  },
  {
    id: "facial-recognition",
    name: "Facial recognition microservice",
    organisation: "Personal project",
    categories: ["AI", "Backend"],
    summary: "Containerised face recognition service with real-time encoding and comparison.",
    highlights: ["92.9% accuracy.", "Built with Node.js and FaceNet."],
    stack: ["Node.js", "FaceNet", "Docker"],
    github: "https://github.com/UceeCode/facial-recognition-microservice",
  },
  {
    id: "accuracy-agent",
    name: "AI Accuracy Investigation Agent",
    organisation: "Personal project",
    categories: ["AI"],
    summary:
      "Python agent that investigates accounting errors and finds likely causes across employee actions, automated systems and company procedures.",
    highlights: [
      "Multi-step LLM tool-calling workflow with Ollama and Llama 3.2.",
      "Safeguards: evidence-backed decisions, prompt-injection detection, sensitive pay-deduction requests, escalation of uncertain findings to human reviewers.",
      "Auditable reports with attribution results, evidence, confidence levels and alternative error-rate scenarios.",
    ],
    stack: ["Python", "Ollama", "LLM tool calling"],
    github: "https://github.com/UceeCode/meridian-accuracy-agent",
  },
  {
    id: "cycle-prediction",
    name: "Cycle prediction engine",
    organisation: "Womb WatchAI",
    categories: ["AI"],
    summary: "Predicts menstrual cycles and fertility phases from historical data.",
    highlights: ["Built with scikit-learn and Google Gemini AI.", "Achieved 85–95% accuracy."],
    stack: ["Python", "scikit-learn"],
  },
  {
    id: "law-assistant",
    name: "Law AI Assistant",
    organisation: "Personal project",
    categories: ["AI"],
    summary: "RAG-powered assistant for legal queries.",
    highlights: ["Semantic search with vector embeddings."],
    stack: ["LangChain", "Ollama", "FAISS", "RAG"],
    github: "https://github.com/UceeCode/nigerian-laws-ai",
  },
];

/** Project order per view. Software: backend first. AI: AI first. */
export const projectOrder: Record<Role, string[]> = {
  software: [
    "health-platform",
    "stripe-fulfilment",
    "logistics",
    "model-failover",
    "facial-recognition",
    "accuracy-agent",
    "cycle-prediction",
    "law-assistant",
  ],
  ai: [
    "model-failover",
    "accuracy-agent",
    "health-platform",
    "law-assistant",
    "cycle-prediction",
    "facial-recognition",
    "stripe-fulfilment",
    "logistics",
  ],
};

export type SkillGroup = { name: string; skills: string[] };

export const skillGroups: SkillGroup[] = [
  { name: "Languages", skills: ["Python", "JavaScript", "TypeScript", "C#", "PHP", "SQL"] },
  {
    name: "Frameworks",
    skills: ["Node.js", "Express.js", "React", "Next.js", "React Native", "Laravel", "FastAPI", "ASP.NET Core", ".NET"],
  },
  {
    name: "AI/ML",
    skills: ["LLMs", "RAG", "LLM tool calling", "Prompt engineering", "scikit-learn", "LangChain", "Ollama", "FAISS", "FaceNet"],
  },
  { name: "Databases", skills: ["MongoDB", "PostgreSQL", "SQL", "Vector databases"] },
  { name: "Cloud and tools", skills: ["Google Cloud Platform", "Azure Container Apps", "Cloud Run", "Docker"] },
];

export const skillGroupOrder: Record<Role, string[]> = {
  software: ["Languages", "Frameworks", "Databases", "Cloud and tools", "AI/ML"],
  ai: ["AI/ML", "Languages", "Frameworks", "Databases", "Cloud and tools"],
};

export type Job = { company: string; title: string; dates: string; summary: string };

export const experience: Job[] = [
  {
    company: "Womb WatchAI",
    title: "Software Engineer",
    dates: "January 2026 – Present",
    summary: "AI microservices, GCP migration, failover models and payment systems.",
  },
  {
    company: "Digitek.io",
    title: "Software Engineer",
    dates: "February 2025 – January 2026",
    summary:
      "Logistics backend, authentication and RBAC, and company website that generated 20+ consultation requests in its first month.",
  },
  {
    company: "Petrong Software Solutions",
    title: "Software Engineer Intern",
    dates: "November 2024 – January 2025",
    summary: "Full-stack event-venue booking application built with Laravel.",
  },
  {
    company: "SkyeStudio",
    title: "Software Engineer Intern",
    dates: "August 2024 – October 2024",
    summary: "Graphics editor storage optimisation and scheduling API.",
  },
];

export const education = {
  school: "Aptech Computer Education",
  qualification: "Advanced Diploma, Software Engineering",
  dates: "August 2023 – July 2025",
};

export const certifications: { name: string; issuer: string }[] = [
  { name: "Supervised Machine Learning: Regression and Classification", issuer: "Coursera" },
  { name: "Advanced Learning Algorithms", issuer: "Coursera" },
  { name: "Data Structures and Algorithms", issuer: "AlgoExpert" },
];

export const contactMessage =
  "Have an interesting engineering problem or opportunity? I'd be happy to connect.";

/** Skills that appear in at least one project's stack (these become clickable filters). */
export const linkedSkills = new Set(projects.flatMap((p) => p.stack));

/**
 * The hero diagram: an interactive request path through a real system from the project list.
 * Each scenario lists the steps a request passes through, in order. Steps not in the path are dimmed.
 * Every label comes from the project descriptions above.
 */
export type FlowStep = { label: string; detail: string };
export type PathStep = { step: number; status: "pass" | "fail" | "stop"; note?: string };
export type Scenario = { label: string; path: PathStep[]; result: string };
export type Flow = { projectId: string; title: string; steps: FlowStep[]; scenarios: Scenario[] };

export const heroFlows: Record<Role, Flow> = {
  software: {
    projectId: "stripe-fulfilment",
    title: "Stripe fulfilment service",
    steps: [
      { label: "Stripe webhook", detail: "Payment event arrives" },
      { label: "Idempotency check", detail: "Has this event been fulfilled?" },
      { label: "Entity code", detail: "Unique code generated in .NET" },
      { label: "PostgreSQL", detail: "Stored via EF Core" },
      { label: "Mailgun", detail: "Email delivery triggered" },
    ],
    scenarios: [
      {
        label: "New payment",
        path: [
          { step: 0, status: "pass" },
          { step: 1, status: "pass", note: "New event, continue" },
          { step: 2, status: "pass" },
          { step: 3, status: "pass" },
          { step: 4, status: "pass" },
        ],
        result: "Code generated, stored and emailed. Running on GCP Cloud Run.",
      },
      {
        label: "Stripe retries",
        path: [
          { step: 0, status: "pass", note: "Same event sent again" },
          { step: 1, status: "stop", note: "Already fulfilled, skipped" },
        ],
        result: "Idempotent webhook handling prevents duplicate fulfilment on retries.",
      },
    ],
  },
  ai: {
    projectId: "model-failover",
    title: "AI model failover",
    steps: [
      { label: "AI request", detail: "From a core AI service" },
      { label: "Gemini API", detail: "Primary model" },
      { label: "Failover models on GCP", detail: "Mistral-7B and EfficientNet-B4" },
      { label: "Response", detail: "Returned to the service" },
    ],
    scenarios: [
      {
        label: "Quota limit hit",
        path: [
          { step: 0, status: "pass" },
          { step: 1, status: "fail", note: "Quota limit reached" },
          { step: 2, status: "pass", note: "Custom models take over" },
          { step: 3, status: "pass", note: "Service stays up" },
        ],
        result: "Eliminated downtime caused by Gemini API quota limits.",
      },
      {
        label: "Gemini available",
        path: [
          { step: 0, status: "pass" },
          { step: 1, status: "pass" },
          { step: 3, status: "pass" },
        ],
        result: "Failover models stay on standby on GCP.",
      },
    ],
  },
};

/** How many projects use each skill (for the counts on skill chips). */
export const skillProjectCount = (skill: string) => projects.filter((p) => p.stack.includes(skill)).length;

/**
 * GlamHub founder section.
 * Status was checked against the GlamHub codebase and the live site (December 2026):
 * - "live": visible on glamhub.cc
 * - "built": in the codebase, going through final launch testing
 * - "planned": not built yet
 * Update the statuses as features ship.
 */
export type FeatureStatus = "live" | "built" | "planned";
export type GlamFeature = { text: string; status: FeatureStatus };
export type GlamFeatureGroup = { name: string; features: GlamFeature[] };
export type StackLayer = { name: string; items: { name: string; note?: string }[] };

export const glamhub = {
  eyebrow: "FOUNDER / PRODUCT BUILDER",
  heading: "Building GlamHub",
  intro: [
    "GlamHub is a grooming marketplace I'm building to make it easier for people to discover grooming professionals, explore their services and book appointments.",
    "I'm responsible for turning the product idea into a working platform, making the technical decisions and building both the customer-facing experience and the backend infrastructure.",
  ],
  url: "https://glamhub.cc",
  urlLabel: "glamhub.cc",
  status:
    "Live in Lagos. The core loop (sign up, browse, book, pay, review) is built, and I'm working through final launch testing.",
  screenshots: [
    {
      key: "desktop",
      label: "Desktop",
      src: "/glamhub/glamhub-desktop.jpg",
      width: 2160,
      height: 1080,
      alt: "GlamHub home page on desktop: a headline about finding and booking barbers, salons, spas and skin care in Lagos, with phone mockups of the app.",
    },
    {
      key: "mobile",
      label: "Mobile",
      src: "/glamhub/glamhub-mobile.jpg",
      width: 780,
      height: 1000,
      alt: "GlamHub home page on a phone, with the headline and a Get Started Free button.",
    },
  ],
  featureGroups: [
    {
      name: "Customer discovery",
      features: [
        { text: "Browse grooming businesses by service category", status: "live" },
        { text: "Business profiles with services, prices and reviews", status: "live" },
        { text: "Search by Lagos area, and save services for later", status: "built" },
      ],
    },
    {
      name: "Booking experience",
      features: [
        { text: "Step-by-step booking: service, staff, time slot and address", status: "built" },
        { text: "Per-slot booking lock to prevent double booking", status: "built" },
        { text: "Pay by cash or bank transfer, then rate and review", status: "built" },
        { text: "AI assistant that helps customers find and book services", status: "built" },
        { text: "Card payments through Paystack", status: "planned" },
        { text: "Rescheduling (customers cancel and rebook for now)", status: "planned" },
      ],
    },
    {
      name: "Business platform",
      features: [
        { text: "Business onboarding with map-based address picking and admin approval", status: "built" },
        { text: "Dashboard with bookings, services, staff, reviews and charts", status: "built" },
        { text: "Monthly commission billing and invoices", status: "built" },
        { text: "Admin console for approvals, support requests and revenue", status: "built" },
      ],
    },
  ] satisfies GlamFeatureGroup[],
  ownership: [
    "Designed the frontend and backend architecture",
    "Built the REST APIs in Express and TypeScript",
    "Designed the database models and relationships in PostgreSQL",
    "Built area-based discovery and map address picking",
    "Integrated Cloudinary, Resend email, Google sign-in and web push",
    "Added a Redis job queue and cache, and real-time updates over WebSockets",
    "Built responsive customer, business and admin interfaces",
    "Set up automated tests and CI that type-check, lint and test every push",
  ],
  /** How a request moves through the system (shown when the visitor expands the architecture). */
  flow: [
    { from: "Customer, business and admin apps", via: "Next.js on Vercel" },
    { from: "REST API and WebSocket updates", via: "Express on Render" },
    { from: "Data, catalogue cache and auth checks", via: "Supabase PostgreSQL and Redis" },
    { from: "Emails, push and images", via: "BullMQ jobs, Resend, Web Push, Cloudinary" },
  ],
  stack: [
    {
      name: "Frontend",
      items: [
        { name: "Next.js" },
        { name: "React" },
        { name: "TypeScript" },
        { name: "Tailwind CSS" },
        { name: "Framer Motion" },
        { name: "Recharts" },
        { name: "Leaflet", note: "with OpenStreetMap" },
      ],
    },
    {
      name: "Backend",
      items: [
        { name: "Node.js" },
        { name: "Express.js" },
        { name: "TypeScript" },
        { name: "Zod" },
        { name: "BullMQ", note: "job queue" },
        { name: "WebSockets" },
      ],
    },
    {
      name: "Data and infrastructure",
      items: [
        { name: "Supabase PostgreSQL" },
        { name: "Redis", note: "queue and cache" },
        { name: "Vercel", note: "frontend" },
        { name: "Render", note: "backend, Docker" },
      ],
    },
    {
      name: "Integrations",
      items: [
        { name: "Cloudinary" },
        { name: "Resend" },
        { name: "Google sign-in" },
        { name: "Web Push" },
        { name: "Paystack", note: "in code, not switched on" },
      ],
    },
  ] satisfies StackLayer[],
};
