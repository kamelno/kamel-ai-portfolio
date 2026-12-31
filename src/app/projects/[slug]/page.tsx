import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, Info } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ArchitectureFlow } from "@/components/ArchitectureFlow";
import { GitHubIcon } from "@/components/BrandIcons";
import { StatusBadge, TechList, buttonStyles } from "@/components/ui";
import { getProject, projects } from "@/content/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.filter((p) => p.detailPage).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title: p.title, description: p.summary, url: `/projects/${p.slug}`, type: "article" },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project || !project.detailPage) notFound();

  const detailed = projects.filter((p) => p.detailPage);
  const idx = detailed.findIndex((p) => p.slug === project.slug);
  const next = detailed[(idx + 1) % detailed.length];

  return (
    <>
      <SiteHeader />
      <main id="main">
        <article>
          <header className="mx-auto max-w-6xl px-5 pb-12 pt-10 sm:px-8 md:pt-16">
            <Link href="/#projects" className="inline-flex items-center gap-2 rounded-md text-[15px] text-muted hover:text-ink">
              <ArrowLeft size={16} aria-hidden /> All projects
            </Link>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <StatusBadge status={project.status} />
              <span className="text-[14px] text-muted">
                {project.category}, {project.year}
              </span>
            </div>
            <h1 className="mt-5 max-w-4xl text-[clamp(2.25rem,5.5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
              {project.title}
            </h1>
            <p className="mt-6 max-w-3xl text-xl leading-relaxed text-muted">{project.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {project.repoUrl && (
                <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className={buttonStyles.primary}>
                  <GitHubIcon size={17} /> View source on GitHub
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
              {project.demoUrl ? (
                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className={buttonStyles.secondary}>
                  Open live demo <ArrowUpRight size={16} aria-hidden />
                </a>
              ) : (
                <p className="inline-flex items-center gap-2 self-center text-[14.5px] text-muted">
                  <Info size={16} aria-hidden /> No public demo. Runs locally with the steps in the README.
                </p>
              )}
            </div>
          </header>

          <section aria-labelledby="overview" className="border-t border-rule">
            <h2 id="overview" className="sr-only">
              Problem and solution
            </h2>
            <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 md:gap-16">
              <div>
                <h3 className="text-lg font-semibold">The problem</h3>
                <p className="mt-3 text-[17px] leading-[1.7]">{project.problem}</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold">The solution</h3>
                <p className="mt-3 text-[17px] leading-[1.7]">{project.solution}</p>
              </div>
            </div>
          </section>

          <section aria-labelledby="architecture" className="border-t border-rule bg-surface">
            <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
              <h2 id="architecture" className="text-2xl font-semibold tracking-tight">
                Architecture
              </h2>
              <p className="mt-2 text-[16px] text-muted">Steps in the order data moves through the system.</p>
              <div className="mt-8">
                <ArchitectureFlow steps={project.architecture} />
              </div>
              {project.screenshot && (
                <figure className="mt-10 overflow-hidden rounded-xl border border-rule bg-paper">
                  <Image
                    src={project.screenshot.src}
                    alt={project.screenshot.alt}
                    width={project.screenshot.width}
                    height={project.screenshot.height}
                    className="h-auto w-full"
                    sizes="(min-width: 1152px) 1088px, 100vw"
                  />
                  <figcaption className="border-t border-rule px-4 py-3 text-[14px] text-muted">{project.screenshot.alt}</figcaption>
                </figure>
              )}
            </div>
          </section>

          <section aria-labelledby="features" className="border-t border-rule">
            <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:px-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2 id="features" className="text-2xl font-semibold tracking-tight">
                  What it does
                </h2>
                <ul className="mt-6 space-y-3">
                  {project.features.map((f) => (
                    <li key={f} className="flex gap-3 text-[16.5px] leading-relaxed">
                      <Check size={18} className="mt-1 shrink-0 text-ok" aria-hidden />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-10 lg:col-span-5">
                <div>
                  <h2 className="text-lg font-semibold">Built with</h2>
                  <div className="mt-4">
                    <TechList items={project.technologies} />
                  </div>
                </div>
                <div>
                  <h2 className="text-lg font-semibold">Evidence</h2>
                  <ul className="mt-3 space-y-1.5">
                    {project.signals.map((s) => (
                      <li key={s} className="text-[15.5px]">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
                {project.limitations.length > 0 && (
                  <div className="rounded-xl border border-dashed border-rule p-5">
                    <h2 className="text-lg font-semibold">Known limits</h2>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-muted">
                      {project.limitations.map((l) => (
                        <li key={l}>{l}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </section>

          {next && next.slug !== project.slug && (
            <nav aria-label="Next project" className="border-t border-rule">
              <Link href={`/projects/${next.slug}`} className="group mx-auto block max-w-6xl px-5 py-12 sm:px-8">
                <span className="text-[14px] text-muted">Next case study</span>
                <span className="mt-2 block text-2xl font-semibold tracking-tight group-hover:text-signal sm:text-3xl">
                  {next.title}
                </span>
              </Link>
            </nav>
          )}
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
