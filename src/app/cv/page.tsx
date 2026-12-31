import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { skillGroups } from "@/content/skills";
import { activities, certifications, education } from "@/content/credentials";
import { buttonStyles } from "@/components/ui";

export const metadata: Metadata = {
  title: "CV",
  description: `CV of ${profile.name}, ${profile.title}.`,
  alternates: { canonical: "/cv" },
};

/**
 * Printable CV generated from the same content files as the site.
 * `npm run cv` prints this page to public/cv/Kamel-Mohamed-CV.pdf.
 * Phone number is intentionally omitted from the public CV.
 */
export default function CvPage() {
  const cvProjects = projects.filter((p) => p.featured || p.slug === "nexora-whatsapp-ai");
  const built = skillGroups.flatMap((g) => g.skills.filter((s) => s.level === "Built with").map((s) => s.name));
  const working = skillGroups.flatMap((g) => g.skills.filter((s) => s.level === "Working knowledge").map((s) => s.name));

  return (
    <main id="main" className="mx-auto max-w-[52rem] px-6 py-10 print:max-w-none print:p-0">
      <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-3">
        <Link href="/" className="inline-flex items-center gap-2 text-[15px] text-muted hover:text-ink">
          <ArrowLeft size={16} aria-hidden /> Back to portfolio
        </Link>
        {profile.cvPath && (
          <a href={profile.cvPath} download className={buttonStyles.primary}>
            <Download size={16} aria-hidden /> Download PDF
          </a>
        )}
      </div>

      <article className="cv rounded-xl border border-rule bg-surface p-8 text-[13.5px] leading-[1.5] print:rounded-none print:border-0 print:bg-white print:p-0">
        <header className="border-b-2 border-ink pb-4">
          <h1 className="text-[28px] font-semibold tracking-[-0.02em]">{profile.name}</h1>
          <p className="mt-0.5 text-[16px] font-medium">
            {profile.title}. AI Engineering student, Galala University
          </p>
          <p className="mt-2 text-muted">
            {profile.location}
            {profile.links.email ? ` | ${profile.links.email}` : ""} | github.com/kamelno | linkedin.com/in/kamel-mohamed-2a50a13a3
          </p>
        </header>

        <CvBlock title="Profile">
          <p>
            Second-year Artificial Intelligence Engineering student building AI automation systems end to end: FastAPI
            and Flask services, n8n workflows, LLM classification and tool calling with Claude and OpenAI, and automated
            test suites. Every project documents what is implemented, simulated or in progress.
          </p>
        </CvBlock>

        <CvBlock title="Projects">
          <div className="space-y-3">
            {cvProjects.map((p) => (
              <div key={p.slug} className="break-inside-avoid">
                <p className="font-semibold">
                  {p.title} <span className="font-normal text-muted">| {p.status} | {p.repoUrl?.replace("https://", "")}</span>
                </p>
                <p>{p.summary}</p>
                <p className="text-muted">{p.technologies.slice(0, 7).join(", ")}. {p.signals[0]}.</p>
              </div>
            ))}
          </div>
        </CvBlock>

        <CvBlock title="Education">
          {education.map((e) => (
            <div key={e.institution}>
              <p className="font-semibold">
                {e.degree}, {e.institution} <span className="font-normal text-muted">| {e.period}</span>
              </p>
              <p>Coursework: {e.coursework.join(", ")}</p>
            </div>
          ))}
        </CvBlock>

        <CvBlock title="Skills">
          <p>
            <span className="font-semibold">Used in projects: </span>
            {built.join(", ")}
          </p>
          <p className="mt-1">
            <span className="font-semibold">Working knowledge: </span>
            {working.join(", ")}
          </p>
          <p className="mt-1">
            <span className="font-semibold">Languages: </span>
            {profile.languages.join(", ")}
          </p>
        </CvBlock>

        <CvBlock title="Certificates">
          {certifications.map((c) => (
            <p key={c.name}>
              {c.name}, {c.issuer}
              {c.platform ? ` (${c.platform})` : ""}, {c.date}
              {c.verifyUrl ? `. Verify: ${c.verifyUrl.replace("https://www.", "")}` : ""}
            </p>
          ))}
        </CvBlock>

        <CvBlock title="Leadership and activities">
          {activities.map((a) => (
            <p key={a.title}>
              <span className="font-semibold">{a.title}</span>, {a.context}. {a.detail}
            </p>
          ))}
        </CvBlock>
      </article>
    </main>
  );
}

function CvBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-5 break-inside-avoid">
      <h2 className="mb-1.5 border-b border-rule pb-1 text-[14px] font-semibold text-signal print:text-black">{title}</h2>
      {children}
    </section>
  );
}
