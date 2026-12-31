import type { ArchitectureStep } from "@/content/projects";

/**
 * Pipeline diagram for a project. Steps are a real sequence (data flows
 * left to right), so they are numbered. Wraps to a vertical list on small screens.
 */
export function ArchitectureFlow({ steps, compact = false }: { steps: ArchitectureStep[]; compact?: boolean }) {
  if (steps.length === 0) return null;
  return (
    <ol
      aria-label="Architecture, in order of data flow"
      className={`grid gap-2 ${compact ? "sm:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-3"}`}
    >
      {steps.map((s, i) => (
        <li key={s.label} className="relative flex gap-3 rounded-lg border border-rule bg-paper px-3 py-2.5">
          <span className="mt-0.5 font-mono text-[12px] text-signal" aria-hidden>
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className="min-w-0">
            <p className="text-[14.5px] font-semibold leading-tight">{s.label}</p>
            <p className="mt-0.5 text-[13px] leading-snug text-muted">{s.note}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
