/**
 * Single source of truth for personal details.
 * Edit this file to update name, title, links, bio and availability.
 * Every claim here was checked against the owner's CV and public GitHub (Dec 2026).
 */

export const profile = {
  name: "Kamel Mohamed Kamel",
  shortName: "Kamel Mohamed",
  title: "AI Automation Engineer",
  location: "Suez, Egypt",
  timezone: "Cairo (UTC+2)",
  languages: ["Arabic (native)", "English (professional)"],

  headline:
    "I build automation systems that read messages, make a decision with an LLM, and hand the result to the right person or tool.",

  intro:
    "AI Engineering student at Galala University. I design and test small, complete systems: a FastAPI service, an n8n workflow, an LLM call with a guard in front of it, and tests that prove each piece does what it says.",

  about: [
    "I'm a second-year Artificial Intelligence Engineering student at Galala University in Egypt. Most of my time outside lectures goes into building automation systems end to end: a real-estate lead qualifier that reads Egyptian Arabic, a restaurant assistant that takes reservation requests through tool calling, and a forecasting and battery-dispatch optimizer for industrial energy.",
    "I start from the business problem, not the model. Who sends the message, who has to act on it, and what goes wrong when it waits? Then I build the smallest system that answers that, with input validation, a fallback when the AI call fails, and an automated test suite. Each README says what is implemented, what is simulated and what is still in progress.",
    "I'm looking for remote internships, automation projects and international programs where I can work with engineers who ship real systems, and keep getting better at it.",
  ],

  // Facts shown beside the About text. Keep them verifiable.
  facts: [
    { term: "Studying", detail: "B.Eng. Artificial Intelligence, Galala University (2024 to present)" },
    { term: "Based in", detail: "Suez, Egypt. Works remotely across time zones" },
    { term: "Focus", detail: "AI agents, workflow automation, LLM integrations, Python APIs" },
    { term: "Languages", detail: "Arabic (native), English (professional)" },
  ],

  links: {
    github: "https://github.com/kamelno",
    linkedin: "https://www.linkedin.com/in/kamel-mohamed-2a50a13a3",
    upwork: "https://www.upwork.com/freelancers/~0116d922fc16d0c6a3",
    /**
     * Public contact email. Left empty on purpose until the owner confirms
     * which address should be published. When set, it appears in the
     * contact section and the footer.
     */
    email: "",
  },

  /** Path under /public. Set to null to hide the Download CV button. */
  cvPath: "/cv/Kamel-Mohamed-CV.pdf" as string | null,

  /** Real photo under /public, shown in the About section. Set to null to hide it. */
  photo: {
    src: "/kamel-mohamed.jpg",
    alt: "Kamel Mohamed Kamel smiling, wearing a burgundy hoodie, in front of a stone wall",
    width: 360,
    height: 445,
  } as { src: string; alt: string; width: number; height: number } | null,

  /** Canonical origin. Set NEXT_PUBLIC_SITE_URL in production; Vercel's production URL is the fallback. */
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
} as const;

export const opportunities = [
  {
    title: "Remote internships",
    detail: "AI engineering, automation or backend teams that review code and ship to users.",
  },
  {
    title: "AI automation projects",
    detail: "Lead routing, customer-service assistants, n8n workflows and API integrations for small businesses.",
  },
  {
    title: "International training programs",
    detail: "Summer schools, fellowships and bootcamps in applied AI.",
  },
  {
    title: "Research opportunities",
    detail: "Applied ML for energy and operations, and evaluation of LLM systems.",
  },
] as const;
