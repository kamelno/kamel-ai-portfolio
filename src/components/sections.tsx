import Image from "next/image";
import { ArrowUpRight, BadgeCheck, GraduationCap, Users } from "lucide-react";
import { opportunities, profile } from "@/content/profile";
import { skillGroups, type SkillLevel } from "@/content/skills";
import { activities, certifications, education } from "@/content/credentials";
import { LevelTag, Section } from "./ui";

export function About() {
  return (
    <Section id="about" title="About" lead="How I work, and what I'm looking for next.">
      <div className="grid gap-10 md:grid-cols-8">
        <div className="prose-body max-w-[40rem] text-[17.5px] leading-[1.7] md:col-span-5">
          {profile.about.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        <div className="border-t border-rule pt-6 md:col-span-3 md:border-l md:border-t-0 md:pl-6 md:pt-0">
          {profile.photo && (
            <Image
              src={profile.photo.src}
              alt={profile.photo.alt}
              width={profile.photo.width}
              height={profile.photo.height}
              sizes="(min-width: 768px) 220px, 176px"
              className="mb-7 h-auto w-44 rounded-2xl border border-rule bg-surface md:w-full md:max-w-[220px]"
            />
          )}
          <dl className="space-y-5">
            {profile.facts.map((f) => (
              <div key={f.term}>
                <dt className="text-[14px] text-muted">{f.term}</dt>
                <dd className="mt-1 text-[15.5px] leading-snug">{f.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}

const levelHelp: Record<SkillLevel, string> = {
  "Built with": "Used in a public project with running code or tests",
  "Working knowledge": "Used in coursework or smaller projects",
  Learning: "Currently studying",
};

export function Skills() {
  return (
    <Section
      id="skills"
      title="Skills"
      lead="Each skill lists where it shows up in my work, so you can check it."
    >
      <dl className="mb-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6">
        {(Object.keys(levelHelp) as SkillLevel[]).map((l) => (
          <div key={l} className="flex items-center gap-2.5">
            <dt>
              <LevelTag level={l} />
            </dt>
            <dd className="text-[14px] text-muted">{levelHelp[l]}</dd>
          </div>
        ))}
      </dl>

      <div className="grid gap-x-10 gap-y-12 md:grid-cols-2">
        {skillGroups.map((g) => (
          <div key={g.title}>
            <h3 className="border-b border-ink pb-2 text-lg font-semibold">{g.title}</h3>
            <ul>
              {g.skills.map((s) => (
                <li key={s.name} className="border-b border-rule py-3">
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-[15.5px] font-medium">{s.name}</span>
                    <LevelTag level={s.level} />
                  </div>
                  <p className="mt-1 text-[13.5px] leading-snug text-muted">{s.evidence}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Background() {
  return (
    <Section id="background" title="Education and certificates" lead="Academic background, verified certificates and team work.">
      <div className="space-y-12">
        {education.map((e) => (
          <article key={e.institution} className="flex gap-4">
            <GraduationCap className="mt-1 shrink-0 text-signal" size={22} aria-hidden />
            <div>
              <h3 className="text-xl font-semibold">{e.institution}</h3>
              <p className="mt-1 text-[16px]">
                {e.degree}, {e.faculty}
              </p>
              <p className="mt-1 text-[15px] text-muted">
                {e.period}. Currently in {e.status.toLowerCase()}.
              </p>
              <p className="mt-4 text-[14px] text-muted">Relevant coursework</p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {e.coursework.map((c) => (
                  <li key={c} className="rounded-md border border-rule px-2 py-0.5 text-[13.5px]">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}

        <div>
          <h3 className="border-b border-ink pb-2 text-lg font-semibold">Certificates</h3>
          <ul>
            {certifications.map((c) => (
              <li key={c.name} className="flex flex-col gap-3 border-b border-rule py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex gap-3">
                  <BadgeCheck className="mt-0.5 shrink-0 text-ok" size={20} aria-hidden />
                  <div>
                    <p className="text-[16px] font-medium">{c.name}</p>
                    <p className="text-[14.5px] text-muted">
                      {c.issuer}
                      {c.platform ? ` via ${c.platform}` : ""}, {c.date}
                    </p>
                  </div>
                </div>
                {c.verifyUrl && (
                  <a
                    href={c.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 self-start rounded-md text-[14.5px] font-medium text-signal hover:underline sm:self-auto"
                  >
                    Verify on {c.platform ?? "issuer site"} <ArrowUpRight size={15} aria-hidden />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="border-b border-ink pb-2 text-lg font-semibold">Leadership and activities</h3>
          <ul>
            {activities.map((a) => (
              <li key={a.title} className="flex gap-3 border-b border-rule py-4">
                <Users className="mt-0.5 shrink-0 text-muted" size={20} aria-hidden />
                <div>
                  <p className="text-[16px] font-medium">{a.title}</p>
                  <p className="text-[14.5px] text-muted">{a.context}</p>
                  <p className="mt-2 max-w-[40rem] text-[15px] leading-relaxed">{a.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

export function Opportunities() {
  return (
    <Section
      id="opportunities"
      title="Open to"
      lead="Remote first. I work on Cairo time (UTC+2), which overlaps with European and Gulf working hours."
    >
      <ul className="grid gap-px overflow-hidden rounded-xl border border-rule bg-rule sm:grid-cols-2">
        {opportunities.map((o) => (
          <li key={o.title} className="bg-surface p-6">
            <h3 className="text-[17px] font-semibold">{o.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{o.detail}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
