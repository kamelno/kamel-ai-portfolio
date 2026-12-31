import { NextResponse } from "next/server";
import { createRateLimiter, escapeHtml, isLikelySpam, parseContact, validateContact } from "@/lib/contact";

/**
 * POST /api/contact
 * Delivers messages through Resend when RESEND_API_KEY and CONTACT_TO_EMAIL are set.
 * Without them it answers 503 so the form can point visitors to LinkedIn instead.
 * Secrets live only in server environment variables (see .env.example).
 */

const allow = createRateLimiter(5, 60 * 60 * 1000); // 5 messages per IP per hour

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > 20_000) {
    return NextResponse.json({ ok: false, error: "Message is too large." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Send the form as JSON." }, { status: 400 });
  }

  const input = parseContact(body);
  const errors = validateContact(input);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, error: "Check the highlighted fields.", fields: errors }, { status: 422 });
  }

  // Bots get a normal-looking success so they don't retry; nothing is sent.
  if (isLikelySpam(input)) {
    return NextResponse.json({ ok: true });
  }

  if (!allow(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many messages from this connection. Try again in an hour." },
      { status: 429 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

  if (!apiKey || !to) {
    return NextResponse.json(
      { ok: false, error: "The contact form isn't connected yet. Message me on LinkedIn instead.", code: "not_configured" },
      { status: 503 },
    );
  }

  const html = `<p><strong>From:</strong> ${escapeHtml(input.name)} &lt;${escapeHtml(input.email)}&gt;</p>
<p><strong>Topic:</strong> ${escapeHtml(input.topic)}</p>
<p style="white-space:pre-wrap">${escapeHtml(input.message)}</p>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: input.email,
        subject: `Portfolio: ${input.topic} from ${input.name}`.slice(0, 150),
        html,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("contact: email provider returned", res.status);
      return NextResponse.json(
        { ok: false, error: "The message couldn't be delivered. Try again, or message me on LinkedIn." },
        { status: 502 },
      );
    }
  } catch (err) {
    console.error("contact: email provider unreachable", (err as Error).name);
    return NextResponse.json(
      { ok: false, error: "The message couldn't be delivered. Try again, or message me on LinkedIn." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
