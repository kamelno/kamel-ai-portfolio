/**
 * Skills are grouped and each one carries a level and the evidence for it.
 * Levels:
 *  - "Built with": used in a public project with tests or running code.
 *  - "Working knowledge": used in coursework or smaller projects.
 *  - "Learning": currently studying; not presented as expertise.
 */
export type SkillLevel = "Built with" | "Working knowledge" | "Learning";

export interface Skill {
  name: string;
  level: SkillLevel;
  evidence: string;
}

export interface SkillGroup {
  title: string;
  skills: Skill[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming",
    skills: [
      { name: "Python", level: "Built with", evidence: "All featured projects; OOP systems on GitHub" },
      { name: "SQL (PostgreSQL, SQLite)", level: "Built with", evidence: "Lead qualifier audit trail, restaurant reservations" },
      { name: "HTML, CSS, JavaScript", level: "Working knowledge", evidence: "Restaurant chat and admin UI" },
      { name: "TypeScript", level: "Working knowledge", evidence: "MathMate AI frontend, this website" },
      { name: "C++", level: "Working knowledge", evidence: "University coursework" },
    ],
  },
  {
    title: "AI and automation",
    skills: [
      { name: "LLM integrations (Claude, OpenAI)", level: "Built with", evidence: "Lead qualifier, restaurant assistant, NEXORA" },
      { name: "Tool calling and AI agents", level: "Built with", evidence: "Restaurant assistant: search_menu, create_reservation" },
      { name: "Prompt engineering and injection guards", level: "Built with", evidence: "14-pattern pre-LLM guard in lead qualifier" },
      { name: "n8n workflows", level: "Built with", evidence: "Importable workflows in lead qualifier and NEXORA" },
      { name: "RAG and retrieval", level: "Working knowledge", evidence: "DormMate AI keyword retrieval, MathMate pgvector design" },
      { name: "XGBoost and LP optimization", level: "Built with", evidence: "Smart energy optimizer" },
      { name: "Make", level: "Learning", evidence: "Studied as an alternative to n8n" },
    ],
  },
  {
    title: "Backend and integration",
    skills: [
      { name: "FastAPI", level: "Built with", evidence: "Lead qualifier, energy optimizer, NEXORA, DormMate" },
      { name: "Flask", level: "Built with", evidence: "Restaurant assistant" },
      { name: "REST API design", level: "Built with", evidence: "Validated endpoints, consistent JSON, rate limiting" },
      { name: "Webhooks", level: "Built with", evidence: "n8n triggers, WhatsApp Cloud API scaffold" },
      { name: "SQLAlchemy and Pydantic", level: "Built with", evidence: "Async ORM and strict schemas in lead qualifier" },
    ],
  },
  {
    title: "Tools and delivery",
    skills: [
      { name: "Git and GitHub", level: "Built with", evidence: "13 public repositories under kamelno" },
      { name: "pytest", level: "Built with", evidence: "103 tests (lead qualifier), 116 tests (restaurant)" },
      { name: "Docker and Compose", level: "Built with", evidence: "Non-root images for lead qualifier and energy optimizer" },
      { name: "GitHub Actions CI", level: "Built with", evidence: "Test pipelines on every push" },
      { name: "Linux", level: "Working knowledge", evidence: "Development and container environments" },
    ],
  },
];
