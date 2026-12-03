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
