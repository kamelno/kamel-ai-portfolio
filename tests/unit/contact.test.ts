import { describe, expect, it } from "vitest";
import { createRateLimiter, escapeHtml, isLikelySpam, MIN_FILL_MS, parseContact, validateContact } from "@/lib/contact";

const valid = {
  name: "Recruiter Test",
  email: "recruiter@example.com",
  topic: "Internship or job",
  message: "We have a remote internship in workflow automation.",
  website: "",
  startedAt: 0,
};

describe("validateContact", () => {
  it("accepts a complete message", () => {
    expect(validateContact(valid)).toEqual({});
  });

  it("flags every missing field", () => {
    const errors = validateContact(parseContact({}));
    expect(Object.keys(errors).sort()).toEqual(["email", "message", "name", "topic"]);
  });

  it("rejects malformed email and unknown topic", () => {
    const errors = validateContact({ ...valid, email: "not-an-email", topic: "Spam" });
    expect(errors.email).toBeDefined();
    expect(errors.topic).toBeDefined();
  });

  it("enforces message length bounds", () => {
    expect(validateContact({ ...valid, message: "too short" }).message).toBeDefined();
    expect(validateContact({ ...valid, message: "x".repeat(4001) }).message).toBeDefined();
  });

  it("trims and coerces untrusted input", () => {
    const parsed = parseContact({ name: "  Ana  ", email: 5, startedAt: "123" });
    expect(parsed.name).toBe("Ana");
    expect(parsed.email).toBe("");
    expect(parsed.startedAt).toBe(123);
  });
});

describe("isLikelySpam", () => {
  const now = 1_000_000;
  it("passes a human-paced submission", () => {
    expect(isLikelySpam({ ...valid, startedAt: now - MIN_FILL_MS - 1 }, now)).toBe(false);
  });
  it("catches the honeypot", () => {
    expect(isLikelySpam({ ...valid, website: "http://x", startedAt: now - 10_000 }, now)).toBe(true);
  });
  it("catches instant submissions and missing timestamps", () => {
    expect(isLikelySpam({ ...valid, startedAt: now - 500 }, now)).toBe(true);
    expect(isLikelySpam({ ...valid, startedAt: 0 }, now)).toBe(true);
  });
  it("catches link-stuffed messages", () => {
    const message = "see https://a https://b https://c https://d now";
    expect(isLikelySpam({ ...valid, message, startedAt: now - 10_000 }, now)).toBe(true);
  });
});

describe("createRateLimiter", () => {
  it("allows up to the limit per window, then resets", () => {
    const allow = createRateLimiter(2, 1000);
    expect(allow("ip", 0)).toBe(true);
    expect(allow("ip", 10)).toBe(true);
    expect(allow("ip", 20)).toBe(false);
    expect(allow("other", 20)).toBe(true);
    expect(allow("ip", 1500)).toBe(true);
  });
});

describe("escapeHtml", () => {
  it("neutralizes markup in email bodies", () => {
    expect(escapeHtml(`<script>alert("x")</script>&'`)).toBe("&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;&amp;&#39;");
  });
});
