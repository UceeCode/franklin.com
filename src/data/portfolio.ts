/**
 * All editable portfolio content lives in this file.
 * Change text here; the components read from it.
 */

/**
 * Your custom domain, e.g. "https://franklinnkwocha.com". Leave empty to use the Vercel address.
 * Used for metadataBase, sitemap, robots and JSON-LD.
 */
const CUSTOM_DOMAIN = "";

// VERCEL_PROJECT_PRODUCTION_URL is set automatically by Vercel at build time (no setup needed).
export const SITE_URL =
  CUSTOM_DOMAIN ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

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
 * Feature status: "live" is on glamhub.cc, "planned" is not built yet.
 * Walkthrough screens are real GlamHub app screens with sample data (public/glamhub/walkthrough).
 */
export type FeatureStatus = "live" | "planned";
export type GlamFeature = { text: string; status: FeatureStatus };
export type GlamFeatureGroup = { name: string; features: GlamFeature[] };

/** `tall` screens scroll inside the phone while the step plays. */
export type WalkStep = { src: string; height: number; title: string; caption: string; tall?: boolean };
export type WalkChapter = { id: string; name: string; summary: string; steps: WalkStep[] };

export type ArchNodeId = "customer" | "business" | "admin" | "api" | "data" | "jobs" | "integrations";
export type ArchNode = {
  id: ArchNodeId;
  name: string;
  host: string;
  tech: string[];
  built: string[];
};
export type TraceStep = { node: ArchNodeId; text: string };

const shot = (name: string) => `/glamhub/walkthrough/${name}.jpg`;

export const glamhub = {
  eyebrow: "FOUNDER / PRODUCT BUILDER",
  heading: "Building GlamHub",
  intro:
    "GlamHub is a grooming marketplace I'm building to make it easier for people to discover grooming professionals, explore their services and book appointments.",
  url: "https://glamhub.cc",
  urlLabel: "glamhub.cc",

  walkthrough: [
    {
      id: "discover",
      name: "Discover",
      summary: "Find a business and a service",
      steps: [
        { src: shot("home"), height: 2769, tall: true, title: "Home", caption: "Search, categories and top-rated businesses." },
        { src: shot("search"), height: 1298, title: "Search services", caption: "Find a service by name across every business." },
        { src: shot("business"), height: 2769, tall: true, title: "Business page", caption: "Services, prices, staff, reviews and opening hours in one place." },
      ],
    },
    {
      id: "book",
      name: "Book",
      summary: "Service, professional, time",
      steps: [
        { src: shot("book-type"), height: 1298, title: "Shop or home", caption: "Visit the shop, or have the professional come to you." },
        { src: shot("book-staff"), height: 1298, title: "Choose a professional", caption: "Pick a specialist, or let the shop assign anyone." },
        { src: shot("book-time"), height: 1298, title: "Pick a free time", caption: "Only free slots can be chosen, so two people can't book the same one." },
        { src: shot("book-sent"), height: 1298, title: "Request sent", caption: "The slot is held while the business accepts or declines." },
      ],
    },
    {
      id: "pay",
      name: "Pay and review",
      summary: "After the appointment",
      steps: [
        { src: shot("pay-completed"), height: 1298, title: "Service completed", caption: "Once the business marks it done, the customer is asked to pay." },
        { src: shot("pay-method"), height: 1298, title: "Choose how to pay", caption: "Bank transfer or cash." },
        { src: shot("pay-transfer"), height: 1298, title: "Transfer", caption: "Account details, then one tap to confirm the payment was sent." },
        { src: shot("pay-rate"), height: 1298, title: "Rate the visit", caption: "A quick review once the business confirms payment." },
      ],
    },
    {
      id: "ai",
      name: "AI assistant",
      summary: "Book by describing what you want",
      steps: [
        { src: shot("ai-open"), height: 1298, title: "Ask in plain words", caption: "Glamhub Boy Boy opens from any screen." },
        { src: shot("ai-mid"), height: 1298, title: "It searches for you", caption: "It looks up matching services and free times." },
        { src: shot("ai-answer"), height: 1298, title: "Options to book", caption: "It suggests options and sets up the booking for the customer to confirm." },
      ],
    },
    {
      id: "business",
      name: "Run the business",
      summary: "The business dashboard",
      steps: [
        { src: shot("b-dashboard"), height: 2769, tall: true, title: "Dashboard", caption: "Today's bookings, revenue, a 7-day trend and recent reviews." },
        { src: shot("b-bookings"), height: 1298, title: "Bookings", caption: "Accept or decline requests. Declining asks for a reason." },
        { src: shot("b-services"), height: 1298, title: "Services", caption: "Price, duration, and whether it's offered at the shop or at home." },
        { src: shot("b-staff"), height: 1298, title: "Staff", caption: "The team customers can choose from." },
        { src: shot("b-reviews"), height: 1298, title: "Reviews", caption: "What customers are saying." },
      ],
    },
  ] satisfies WalkChapter[],

  featureGroups: [
    {
      name: "Customer discovery",
      features: [
        { text: "Browse grooming businesses by service category", status: "live" },
        { text: "Business profiles with services, prices and reviews", status: "live" },
        { text: "Search by Lagos area, and save services for later", status: "live" },
      ],
    },
    {
      name: "Booking experience",
      features: [
        { text: "Step-by-step booking: service, staff, time slot and address", status: "live" },
        { text: "Per-slot booking lock to prevent double booking", status: "live" },
        { text: "Pay by cash or bank transfer, then rate and review", status: "live" },
        { text: "AI assistant that helps customers find and book services", status: "live" },
        { text: "Card payments through Paystack", status: "planned" },
        { text: "Rescheduling (customers cancel and rebook for now)", status: "planned" },
      ],
    },
    {
      name: "Business platform",
      features: [
        { text: "Business onboarding with map-based address picking and admin approval", status: "live" },
        { text: "Dashboard with bookings, services, staff, reviews and charts", status: "live" },
        { text: "Monthly commission billing and invoices", status: "live" },
        { text: "Admin console for approvals, support requests and revenue", status: "live" },
      ],
    },
  ] satisfies GlamFeatureGroup[],

  /** The architecture explorer. Every connection was checked in the GlamHub code. */
  architecture: {
    nodes: [
      {
        id: "customer",
        name: "Customer app",
        host: "Next.js on Vercel",
        tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
        built: ["Discovery, booking, payment and review flows", "Responsive layouts that install to the home screen", "First-run tours for new customers"],
      },
      {
        id: "business",
        name: "Business dashboard",
        host: "Next.js on Vercel",
        tech: ["Next.js", "Recharts", "Leaflet (with OpenStreetMap)"],
        built: ["Four-step onboarding with map-based address picking", "Bookings, services, staff, reviews and billing screens", "Charts for bookings and revenue"],
      },
      {
        id: "admin",
        name: "Admin console",
        host: "Next.js on Vercel",
        tech: ["Next.js", "Recharts"],
        built: ["Business approvals and account management", "Support inbox, revenue and marketing emails"],
      },
      {
        id: "api",
        name: "Express API",
        host: "Node.js on Render (Docker)",
        tech: ["Node.js", "Express.js", "TypeScript", "Zod", "WebSockets"],
        built: [
          "Designed the frontend and backend architecture",
          "REST APIs with Zod validation on every request",
          "Real-time updates to open screens over WebSockets",
          "Email verification and Google sign-in",
        ],
      },
      {
        id: "data",
        name: "Data",
        host: "Supabase and Redis",
        tech: ["Supabase PostgreSQL", "Redis"],
        built: [
          "Designed the database models and relationships",
          "A unique constraint on staff and time slot that stops double booking",
          "Redis cache for catalogue reads and auth checks",
        ],
      },
      {
        id: "jobs",
        name: "Jobs and notifications",
        host: "BullMQ on Redis",
        tech: ["BullMQ", "Resend", "Web Push"],
        built: ["A job queue for emails and push notifications, with retries", "Priorities so sign-in emails go first and promotions go last"],
      },
      {
        id: "integrations",
        name: "Integrations",
        host: "Third-party APIs",
        tech: ["Cloudinary", "Google sign-in", "LLM API (OpenAI-compatible)", "Paystack (in code, not switched on)"],
        built: ["Image uploads to Cloudinary", "AI assistant with LLM tool calling"],
      },
    ] satisfies ArchNode[],
    trace: [
      { node: "customer", text: "A customer picks a free time and confirms the booking." },
      { node: "api", text: "The API validates the request and checks the session, cached in Redis." },
      { node: "data", text: "PostgreSQL saves it. A unique constraint on staff and time blocks a double booking." },
      { node: "jobs", text: "An email and a push notification are queued and sent, with retries." },
      { node: "business", text: "The business dashboard updates over WebSockets, without a reload." },
    ] satisfies TraceStep[],
    footnote: "Across the stack: automated tests, and CI that type-checks, lints and tests every push.",
  },
};
