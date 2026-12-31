/** Contact form validation and spam checks. Pure functions, unit tested. */

export interface ContactInput {
  name: string;
  email: string;
  topic: string;
  message: string;
  /** Honeypot: hidden field real visitors leave empty. */
  website: string;
  /** Epoch ms when the form was rendered. */
  startedAt: number;
}

export const TOPICS = [
  "Internship or job",
  "Automation project",
  "Training program or research",
  "Something else",
] as const;

export const LIMITS = { name: 80, email: 254, message: 4000, minMessage: 20 } as const;

/** Submissions faster than this after render are treated as bots. */
export const MIN_FILL_MS = 3000;

export type FieldErrors = Partial<Record<"name" | "email" | "topic" | "message", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function str(v: unknown): string {
  return typeof v === "string" ? v.trim() : "";
}

export function parseContact(raw: unknown): ContactInput {
  const o = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  return {
    name: str(o.name),
    email: str(o.email),
    topic: str(o.topic),
    message: str(o.message),
    website: str(o.website),
    startedAt: typeof o.startedAt === "number" ? o.startedAt : Number(o.startedAt) || 0,
  };
}

export function validateContact(input: ContactInput): FieldErrors {
  const errors: FieldErrors = {};
  if (!input.name) errors.name = "Enter your name.";
  else if (input.name.length > LIMITS.name) errors.name = `Keep your name under ${LIMITS.name} characters.`;

  if (!input.email) errors.email = "Enter your email so I can reply.";
  else if (input.email.length > LIMITS.email || !EMAIL_RE.test(input.email))
    errors.email = "Enter an email address like name@example.com.";

  if (!(TOPICS as readonly string[]).includes(input.topic)) errors.topic = "Choose a topic.";

  if (input.message.length < LIMITS.minMessage)
    errors.message = `Add a little more detail (at least ${LIMITS.minMessage} characters).`;
  else if (input.message.length > LIMITS.message)
    errors.message = `Keep the message under ${LIMITS.message} characters.`;

  return errors;
}

/** True when the submission looks automated. */
export function isLikelySpam(input: ContactInput, now = Date.now()): boolean {
  if (input.website) return true;
  if (!input.startedAt || now - input.startedAt < MIN_FILL_MS) return true;
  const links = (input.message.match(/https?:\/\//g) ?? []).length;
  return links > 3;
}

/** Fixed-window in-memory limiter. Per instance; good enough for a portfolio. */
export function createRateLimiter(max: number, windowMs: number) {
  const hits = new Map<string, { count: number; reset: number }>();
  return (key: string, now = Date.now()): boolean => {
    const entry = hits.get(key);
    if (!entry || now > entry.reset) {
      hits.set(key, { count: 1, reset: now + windowMs });
      if (hits.size > 5000) hits.clear();
      return true;
    }
    entry.count += 1;
    return entry.count <= max;
  };
}

export function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}
