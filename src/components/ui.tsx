import type { ReactNode } from "react";
import type { ProjectStatus } from "@/content/projects";
import type { SkillLevel } from "@/content/skills";

/** Two-column section: heading column on the left, content on the right. */
export function Section({
  id,
  title,
  lead,
  children,
}: {
  id: string;
  title: string;
  lead?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-rule">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <h2 id={`${id}-title`} className="text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
              {title}
            </h2>
            {lead && <p className="mt-4 max-w-sm text-[17px] leading-relaxed text-muted">{lead}</p>}
          </div>
        </div>
        <div className="lg:col-span-8">{children}</div>
      </div>
    </section>
  );
}

const statusStyle: Record<ProjectStatus, string> = {
  "Built and tested locally": "bg-ok-soft text-ok",
  "Working MVP": "bg-signal-soft text-signal",
  "In development": "bg-warn-soft text-warn",
  "Academic project": "bg-surface text-muted ring-1 ring-inset ring-rule",
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[13px] font-medium ${statusStyle[status]}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden />
      {status}
    </span>
  );
}

const levelStyle: Record<SkillLevel, string> = {
  "Built with": "bg-ink text-paper",
  "Working knowledge": "bg-surface text-ink ring-1 ring-inset ring-rule",
  Learning: "text-muted border border-dashed border-muted/60",
};

export function LevelTag({ level }: { level: SkillLevel }) {
  return (
    <span className={`inline-flex shrink-0 rounded-md px-2 py-0.5 text-[12.5px] font-medium ${levelStyle[level]}`}>
      {level}
    </span>
  );
}

export function TechList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
      {items.map((t) => (
        <li key={t} className="rounded-md border border-rule px-2 py-0.5 text-[13px] text-muted">
          {t}
        </li>
      ))}
    </ul>
  );
}

const btnBase =
  "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-[15px] font-medium transition-colors";

export const buttonStyles = {
  primary: `${btnBase} bg-ink text-paper hover:bg-signal`,
  secondary: `${btnBase} border border-rule bg-surface text-ink hover:border-ink`,
  ghost: `${btnBase} text-ink hover:bg-surface`,
};
