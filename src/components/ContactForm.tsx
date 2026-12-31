"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { LIMITS, TOPICS, type FieldErrors, validateContact, parseContact } from "@/lib/contact";
import { profile } from "@/content/profile";
import { buttonStyles } from "./ui";

type State =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "error"; message: string; notConfigured?: boolean };

const field =
  "mt-1.5 block w-full rounded-lg border bg-paper px-3.5 py-2.5 text-[16px] text-ink placeholder:text-muted/70 transition-colors focus:border-signal focus:outline-none focus:ring-2 focus:ring-signal/25";

export function ContactForm() {
  const [state, setState] = useState<State>({ kind: "idle" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const payload = { ...data, startedAt: startedAt.current };

    const clientErrors = validateContact(parseContact(payload));
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length) {
      const first = Object.keys(clientErrors)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fields?: FieldErrors; code?: string };
      if (res.ok && json.ok) {
        setState({ kind: "sent" });
        form.reset();
        return;
      }
      if (json.fields) setErrors(json.fields);
      setState({
        kind: "error",
        message: json.error ?? "The message couldn't be sent. Try again in a moment.",
        notConfigured: json.code === "not_configured",
      });
    } catch {
      setState({ kind: "error", message: "No connection to the server. Check your network and try again." });
    }
  }

  if (state.kind === "sent") {
    return (
      <div role="status" className="rounded-2xl border border-rule bg-surface p-8">
        <CheckCircle2 className="text-ok" size={28} aria-hidden />
        <h3 className="mt-4 text-xl font-semibold">Message sent</h3>
        <p className="mt-2 text-[16px] leading-relaxed text-muted">
          Thanks for writing. I&apos;ll reply to the email address you gave.
        </p>
        <button type="button" onClick={() => setState({ kind: "idle" })} className={`${buttonStyles.secondary} mt-6`}>
          Write another message
        </button>
      </div>
    );
  }

  const err = (k: keyof FieldErrors) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1.5 text-[14px] text-red-700 dark:text-red-300">
        {errors[k]}
      </p>
    ) : null;
  const border = (k: keyof FieldErrors) => (errors[k] ? "border-red-600 dark:border-red-400" : "border-rule");
  const describedBy = (k: keyof FieldErrors) => (errors[k] ? `${k}-error` : undefined);

  return (
    <form noValidate onSubmit={onSubmit} className="rounded-2xl border border-rule bg-surface p-6 sm:p-8" aria-label="Contact form">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-[15px] font-medium">
            Name
          </label>
          <input id="name" name="name" autoComplete="name" maxLength={LIMITS.name} className={`${field} ${border("name")}`} aria-invalid={!!errors.name} aria-describedby={describedBy("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="email" className="text-[15px] font-medium">
            Email
          </label>
          <input id="email" name="email" type="email" autoComplete="email" maxLength={LIMITS.email} className={`${field} ${border("email")}`} aria-invalid={!!errors.email} aria-describedby={describedBy("email")} />
          {err("email")}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="topic" className="text-[15px] font-medium">
          Topic
        </label>
        <select id="topic" name="topic" defaultValue="" className={`${field} ${border("topic")}`} aria-invalid={!!errors.topic} aria-describedby={describedBy("topic")}>
          <option value="" disabled>
            Choose one
          </option>
          {TOPICS.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        {err("topic")}
      </div>

      <div className="mt-5">
        <label htmlFor="message" className="text-[15px] font-medium">
          Message
        </label>
        <textarea id="message" name="message" rows={5} maxLength={LIMITS.message} className={`${field} ${border("message")} resize-y`} aria-invalid={!!errors.message} aria-describedby={describedBy("message")} />
        {err("message")}
      </div>

      {/* Honeypot: hidden from people and assistive tech */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {state.kind === "error" && (
        <div role="alert" className="mt-5 rounded-lg border border-red-600/40 bg-red-50 px-4 py-3 text-[15px] text-red-800 dark:bg-red-950/40 dark:text-red-200">
          {state.message}
          {state.notConfigured && (
            <>
              {" "}
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="font-medium underline">
                Open LinkedIn
              </a>
            </>
          )}
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button type="submit" disabled={state.kind === "sending"} className={`${buttonStyles.primary} disabled:opacity-60`}>
          {state.kind === "sending" ? (
            <>
              <Loader2 size={17} className="animate-spin" aria-hidden /> Sending
            </>
          ) : (
            "Send message"
          )}
        </button>
        <p className="text-[13.5px] text-muted">Your details are used only to reply to you.</p>
      </div>
    </form>
  );
}
