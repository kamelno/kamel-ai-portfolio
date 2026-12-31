"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projectCategories, projects, type ProjectCategory } from "@/content/projects";
import { ArchitectureFlow } from "./ArchitectureFlow";
import { GitHubIcon } from "./BrandIcons";
import { StatusBadge, TechList } from "./ui";

type Filter = "All" | ProjectCategory;

export function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const filters: Filter[] = ["All", ...projectCategories.filter((c) => projects.some((p) => p.category === c))];

  const { featured, other } = useMemo(() => {
    const list = filter === "All" ? projects : projects.filter((p) => p.category === filter);
    return { featured: list.filter((p) => p.featured), other: list.filter((p) => !p.featured) };
  }, [filter]);

  return (
    <section id="projects" aria-labelledby="projects-title" className="border-t border-rule">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 id="projects-title" className="text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
              Projects
            </h2>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-muted">
              Most of these run locally with automated tests, and the code is public on GitHub. Each
              project states what works, what is simulated and what is still in progress.
            </p>
          </div>
          <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`rounded-full border px-3.5 py-1.5 text-[14px] font-medium transition-colors ${
                  filter === f ? "border-ink bg-ink text-paper" : "border-rule text-muted hover:border-ink hover:text-ink"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {featured.length + other.length} projects
        </p>

        {featured.length > 0 && (
          <div className="mt-12 space-y-6">
            {featured.map((p) => (
              <article key={p.slug} className="rounded-2xl border border-rule bg-surface p-6 sm:p-8">
                <div className="grid gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <StatusBadge status={p.status} />
                      <span className="text-[13px] text-muted">{p.category}</span>
                    </div>
                    <h3 className="mt-4 text-2xl font-semibold tracking-tight">
                      <Link href={`/projects/${p.slug}`} className="hover:text-signal">
                        {p.title}
                      </Link>
                    </h3>
                    <p className="mt-3 text-[16px] leading-relaxed">{p.summary}</p>
                    <ul className="mt-4 space-y-1">
                      {p.signals.map((s) => (
                        <li key={s} className="flex gap-2 text-[14.5px] text-muted">
                          <span className="mt-2 h-1 w-3 shrink-0 bg-signal" aria-hidden />
                          {s}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                      {p.detailPage && (
                        <Link
                          href={`/projects/${p.slug}`}
                          className="inline-flex items-center gap-1 rounded-md text-[15px] font-medium text-signal hover:underline"
                        >
                          Read the case study<span className="sr-only">: {p.title}</span>
                        </Link>
                      )}
                      {p.repoUrl && (
                        <a
                          href={p.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-md text-[15px] font-medium text-ink hover:underline"
                        >
                          <GitHubIcon size={15} /> Source code
                          <span className="sr-only">for {p.title} (opens in a new tab)</span>
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="space-y-5 lg:col-span-7">
                    <ArchitectureFlow steps={p.architecture} compact />
                    <TechList items={p.technologies} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {other.length > 0 && (
          <div className="mt-14">
            <h3 className="border-b border-ink pb-2 text-lg font-semibold">More projects</h3>
            <ul>
              {other.map((p) => (
                <li key={p.slug} className="grid gap-3 border-b border-rule py-5 md:grid-cols-12 md:gap-6">
                  <div className="md:col-span-4">
                    <p className="text-[16.5px] font-semibold">{p.title}</p>
                    <div className="mt-2">
                      <StatusBadge status={p.status} />
                    </div>
                  </div>
                  <p className="text-[15px] leading-relaxed text-muted md:col-span-6">{p.summary}</p>
                  <div className="md:col-span-2 md:text-right">
                    {p.repoUrl ? (
                      <a
                        href={p.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-md text-[14.5px] font-medium text-ink hover:underline"
                      >
                        GitHub <ArrowUpRight size={15} aria-hidden />
                        <span className="sr-only">repository for {p.title} (opens in a new tab)</span>
                      </a>
                    ) : (
                      <span className="text-[14px] text-muted">Source not public yet</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
