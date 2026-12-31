/**
 * Project catalogue. Each entry is drawn from the project's own README and source.
 * `status` must stay honest: nothing here is described as deployed for a client.
 * Set `detailPage: true` to generate a page at /projects/<slug>.
 */

export type ProjectCategory = "AI agents" | "Automation" | "ML and optimization" | "Foundations";

export type ProjectStatus =
  | "Built and tested locally"
  | "Working MVP"
  | "In development"
  | "Academic project";

export interface ArchitectureStep {
  label: string;
  note: string;
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  status: ProjectStatus;
  year: string;
  problem: string;
  solution: string;
  technologies: string[];
  architecture: ArchitectureStep[];
  features: string[];
  /** Short factual signals, each traceable to the repository. */
  signals: string[];
  limitations: string[];
  repoUrl?: string;
  /** Only set when a public demo has been verified to respond. */
  demoUrl?: string;
  /** Image under /public; only real captures of the running project. */
  screenshot?: { src: string; alt: string; width: number; height: number };
  featured: boolean;
  detailPage: boolean;
}

export const projects: Project[] = [
  {
    slug: "ai-lead-qualifier",
    title: "AI Lead Qualification Agent",
    summary:
      "Classifies, scores and routes real-estate buyer leads from WhatsApp, web forms and email, including messages in Egyptian Arabic.",
    category: "AI agents",
    status: "Built and tested locally",
    year: "2026",
    problem:
      "Small real-estate agencies in Egypt receive inquiries on WhatsApp, website forms and email at the same time. One person reads and sorts them a few times a day, so a buyer who is ready to act can wait hours and contact a competitor instead.",
    solution:
      "An n8n workflow normalizes every incoming message and sends it to a FastAPI service. A pre-LLM guard blocks prompt-injection attempts, Claude classifies the lead as hot, warm, cold or junk and extracts budget, area and urgency, and a rule-based layer turns that into a 0 to 100 score. Hot leads go to Slack for a human handoff; every decision is written to a PostgreSQL audit trail.",
    technologies: ["Python", "FastAPI", "Claude API", "n8n", "PostgreSQL", "SQLAlchemy", "Pydantic", "Docker", "GitHub Actions"],
    architecture: [
      { label: "Channels", note: "WhatsApp, web form, email" },
      { label: "n8n", note: "Normalize to one schema" },
      { label: "Injection guard", note: "14 patterns, before any LLM call" },
      { label: "Claude classifier", note: "Category, intent, extracted fields" },
      { label: "Scoring", note: "Business rules, 0 to 100" },
      { label: "Routing", note: "Slack handoff, Arabic reply, follow-up" },
    ],
    features: [
      "Multi-channel ingestion through one API endpoint",
      "Egyptian Arabic understanding with structured JSON output",
      "Hot, warm, cold and junk classification with a 0 to 100 score",
      "Prompt-injection guard that runs before the model sees the text",
      "Conversation history across turns and generated Arabic auto-replies",
      "Per-event audit trail and API-key protected, rate-limited endpoints",
    ],
    signals: ["103 automated tests", "CI on every push", "Docker Compose setup"],
    limitations: [
      "Not deployed for a real agency; no production impact has been measured.",
      "LLM calls are mocked in tests; live-model accuracy on the 40-lead evaluation set is not yet measured.",
      "Duplicate detection, property matching, calendar booking and CRM write-back are partial.",
    ],
    repoUrl: "https://github.com/kamelno/kamelno-lead-qualifier-agent",
    featured: true,
    detailPage: true,
  },
  {
    slug: "restaurant-ai-assistant",
    title: "Restaurant AI Customer Service Assistant",
    summary:
      "A Flask assistant that answers menu and policy questions, recommends real dishes and collects reservation requests for staff approval.",
    category: "AI agents",
    status: "Built and tested locally",
    year: "2026",
    problem:
      "Restaurants answer the same questions about hours, delivery, dietary options and bookings all day, often by phone. Generic chatbots invent dishes or promise tables the restaurant cannot confirm.",
    solution:
      "The system prompt is built from one restaurant data file, and the model can only act through two server-side tools: search_menu and create_reservation. Reservations are validated against hours, slot size, party size and capacity, then saved as pending until staff confirm them in an admin dashboard. Without an API key the app runs a labelled rule-based demo mode, and if the OpenAI call fails it falls back to the same engine.",
    technologies: ["Python", "Flask", "OpenAI API", "Tool calling", "SQLAlchemy", "SQLite", "Flask-Limiter", "HTML", "CSS", "JavaScript", "pytest"],
    architecture: [
      { label: "Chat UI", note: "Vanilla JS, suggested questions" },
      { label: "POST /api/chat", note: "Validation and rate limit" },
      { label: "Orchestrator", note: "AI, demo or fallback mode" },
      { label: "OpenAI", note: "Tools: search_menu, create_reservation" },
      { label: "Services", note: "Menu filters, reservation rules" },
      { label: "Admin dashboard", note: "Staff confirm or cancel" },
    ],
    features: [
      "Recommendations filtered by budget, diet and category, limited to items on the menu",
      "Reservation slot-filling through conversation, stored as pending, never auto-confirmed",
      "Admin dashboard with status counts, filters, search and one-click status changes",
      "Automatic fallback to the rule-based engine when the AI call errors or times out",
      "CSRF tokens, constant-time key comparison, CSP headers and per-IP rate limits",
      "Logs record reservation IDs only, never names, phone numbers or chat text",
    ],
    signals: ["116 automated tests", "Runs with no API key in demo mode", "Fictional sample restaurant"],
    limitations: [
      "The live OpenAI path is tested with a fake client only.",
      "Demo mode understands English keyword patterns only.",
      "Customers cannot change their own booking; no email or SMS notifications.",
    ],
    repoUrl: "https://github.com/kamelno/Restaurant-AI-Customer-Service-Chatbot",
    screenshot: {
      src: "/projects/restaurant-assistant-demo.png",
      alt: "The assistant running locally in demo mode, answering an opening-hours question and recommending a vegetarian main from the sample menu.",
      width: 1280,
      height: 820,
    },
    featured: true,
    detailPage: true,
  },
  {
    slug: "smart-energy-optimizer",
    title: "Smart Renewable Energy Optimizer",
    summary:
      "Forecasts the next 24 hours of solar and wind output with XGBoost, then schedules battery charging with a linear program to cut the electricity bill.",
    category: "ML and optimization",
    status: "Built and tested locally",
    year: "2026",
    problem:
      "Factories with on-site solar, wind and storage pay peak tariffs in the evening while daytime surplus goes unused. Generation changes with the weather, so a fixed battery schedule wastes money.",
    solution:
      "An XGBoost model forecasts day-ahead generation from weather features. A HiGHS linear program then chooses charge, discharge and grid import for each hour, subject to power balance, state-of-charge limits, efficiency and an end-of-day constraint. The plan is replayed on actual generation, so reported savings include forecast error. Everything is served through FastAPI.",
    technologies: ["Python", "XGBoost", "SciPy (HiGHS)", "pandas", "NumPy", "FastAPI", "Pydantic", "Docker", "GitHub Actions", "pytest"],
    architecture: [
      { label: "Weather", note: "Simulator or Open-Meteo" },
      { label: "Imputation", note: "Fill short sensor gaps" },
      { label: "XGBoost", note: "24h solar and wind forecast" },
      { label: "LP optimizer", note: "Minimize tariff x grid import" },
      { label: "Replay", note: "Execute plan on actual output" },
      { label: "FastAPI", note: "/forecast, /optimize, /backtest" },
    ],
    features: [
      "Strict chronological train and test split with no shuffling",
      "Baselines: persistence forecast, no battery, grid only and a perfect-foresight oracle",
      "Battery dispatch LP with SOC bounds, round-trip efficiency and terminal SOC",
      "30-day rolling backtest on a simulated 1.2 MW solar, 0.8 MW wind, 2 MWh battery plant",
      "Validated API inputs (invalid values return HTTP 422)",
    ],
    signals: [
      "R² 0.939 vs 0.378 for persistence, on simulated data",
      "Captures 95.1% of perfect-foresight savings in the simulated backtest",
      "Non-root Docker image",
    ],
    limitations: [
      "All results come from a simulated plant and synthetic weather.",
      "The Open-Meteo real-data pipeline is implemented but not yet validated.",
    ],
    repoUrl: "https://github.com/kamelno/smart-energy-optimizer",
    featured: true,
    detailPage: true,
  },
  {
    slug: "nexora-whatsapp-ai",
    title: "NEXORA WhatsApp Support and Order Bot",
    summary:
      "An MVP starter for a WhatsApp business assistant: FastAPI backend, provider-agnostic AI adapter, order and booking records, n8n events and an admin dashboard.",
    category: "Automation",
    status: "Working MVP",
    year: "2026",
    problem:
      "Small businesses take orders and bookings through WhatsApp by hand, and the details end up scattered across chats.",
    solution:
      "A FastAPI service with a pluggable AI provider (mock, OpenAI or Anthropic) turns messages into order and booking records, stores them in SQLite, and emits events to an n8n workflow that can append them to Google Sheets. A scaffold for the official WhatsApp Cloud API webhook is included.",
    technologies: ["Python", "FastAPI", "OpenAI API", "Claude API", "n8n", "SQLite", "Docker"],
    architecture: [
      { label: "WhatsApp webhook", note: "Cloud API scaffold" },
      { label: "AI adapter", note: "Mock, OpenAI or Anthropic" },
      { label: "Records", note: "Orders and bookings in SQLite" },
      { label: "n8n", note: "Event workflow to Google Sheets" },
      { label: "Dashboard", note: "Demo chat and records" },
    ],
    features: [
      "Deterministic mock provider for demos without API keys",
      "Arabic order and booking intents in the demo",
      "Password-protected dashboard",
    ],
    signals: ["Docker Compose with n8n", "Automated API tests"],
    limitations: [
      "MVP foundation, not a multi-tenant product.",
      "The local demo does not send real WhatsApp messages.",
    ],
    repoUrl: "https://github.com/kamelno/NEXORA-WhatsApp-AI",
    featured: false,
    detailPage: false,
  },
  {
    slug: "dormmate-ai",
    title: "DormMate AI",
    summary:
      "A student-housing assistant that answers dorm questions from a knowledge base and opens maintenance tickets residents can look up later.",
    category: "AI agents",
    status: "Working MVP",
    year: "2026",
    problem: "Residents ask the same housing questions repeatedly, and maintenance requests get lost in messages.",
    solution:
      "A FastAPI app grounds answers in a JSON knowledge base with keyword retrieval, optionally passes them through OpenAI, keeps chat history in SQLite and creates maintenance tickets protected by an access code.",
    technologies: ["Python", "FastAPI", "OpenAI API", "SQLite", "Retrieval"],
    architecture: [
      { label: "Chat UI", note: "Responsive browser client" },
      { label: "Retrieval", note: "Keyword match on knowledge base" },
      { label: "LLM", note: "Optional, demo mode without key" },
      { label: "Tickets", note: "Created and looked up by code" },
    ],
    features: ["Grounded FAQ answers", "Maintenance ticket creation and lookup", "Deterministic demo mode"],
    signals: ["API tests included"],
    limitations: ["Sample knowledge entries; no staff notifications or authentication yet."],
    repoUrl: "https://github.com/kamelno/DormMate-AI",
    featured: false,
    detailPage: false,
  },
  {
    slug: "mathmate-ai",
    title: "MathMate AI",
    summary:
      "A bilingual (English and Arabic) math tutor design that retrieves a professor's own worked solutions to answer new questions in the same style.",
    category: "AI agents",
    status: "In development",
    year: "2026",
    problem: "Generic AI tutors solve problems with methods and notation that differ from what a course expects.",
    solution:
      "Lecture sheets and model answers are embedded in Supabase pgvector. An Edge Function retrieves the closest worked examples and asks Gemini to solve the new question with the same method. API keys stay in server-side secrets.",
    technologies: ["TypeScript", "React", "Vite", "Tailwind CSS", "Supabase", "pgvector", "Gemini API", "KaTeX"],
    architecture: [
      { label: "Upload", note: "Text, PDF or scanned image" },
      { label: "pgvector", note: "Course material embeddings" },
      { label: "Edge Function", note: "Retrieve and prompt" },
      { label: "Answer", note: "KaTeX, LTR and RTL" },
    ],
    features: ["English LTR and Arabic RTL interface", "Server-side secret isolation"],
    signals: ["Frontend and database migrations in repository"],
    limitations: ["Not publicly deployed yet."],
    repoUrl: "https://github.com/kamelno/mathmate-ai",
    featured: false,
    detailPage: false,
  },
  {
    slug: "ai-path-finder",
    title: "AI Intelligent Path Finder",
    summary:
      "An interactive Streamlit grid that compares BFS, DFS, UCS, Greedy and A* search on mazes you draw, with animation and timing.",
    category: "Foundations",
    status: "Academic project",
    year: "2026",
    problem: "Search algorithms are easier to understand when you can watch them expand nodes on the same maze.",
    solution:
      "All five algorithms share one priority-queue search with different priority functions. The app animates visited cells and the final path, and times each algorithm as the median of 30 runs without animation.",
    technologies: ["Python", "Streamlit", "pandas"],
    architecture: [
      { label: "Grid editor", note: "Walls, start, goal" },
      { label: "Shared search", note: "Priority-queue best-first" },
      { label: "Algorithms", note: "BFS, DFS, UCS, Greedy, A*" },
      { label: "Comparison", note: "Path length, nodes, median time" },
    ],
    features: ["Draw obstacles and move start and goal", "Side-by-side algorithm comparison table"],
    signals: ["Team university project"],
    limitations: ["Source is not published on GitHub yet."],
    featured: false,
    detailPage: false,
  },
  {
    slug: "python-oop-systems",
    title: "Python OOP Systems",
    summary:
      "Four small management systems (tasks, library, banking, students) written to practice class design, validation and error handling.",
    category: "Foundations",
    status: "Academic project",
    year: "2026",
    problem: "Practice modeling real entities and rules with classes before moving to web services.",
    solution:
      "Each system models its domain with two or three classes and enforces rules such as preventing overdrafts or tracking book quantities automatically.",
    technologies: ["Python", "OOP"],
    architecture: [],
    features: ["Task filtering and statistics", "Borrowing with quantity tracking", "Transfers with overdraft protection"],
    signals: ["Four public repositories"],
    limitations: [],
    repoUrl: "https://github.com/kamelno?tab=repositories",
    featured: false,
    detailPage: false,
  },
];

export const projectCategories: ProjectCategory[] = ["AI agents", "Automation", "ML and optimization", "Foundations"];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
