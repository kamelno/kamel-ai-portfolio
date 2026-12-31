import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Monogram } from "@/components/Monogram";
import { profile } from "@/content/profile";
import { getProject, type Project } from "@/content/projects";

/**
 * Brand asset canvases (LinkedIn, Upwork, GitHub). Not linked from the site and
 * not indexed. `node scripts/capture-media.mjs` screenshots each #canvas to PNG.
 */

export const metadata: Metadata = { title: "Brand asset", robots: { index: false, follow: false } };
export const dynamicParams = false;

const featured = ["ai-lead-qualifier", "restaurant-ai-assistant", "smart-energy-optimizer"];

const assets: Record<string, { w: number; h: number }> = {
  "linkedin-banner": { w: 1584, h: 396 },
  "linkedin-post": { w: 1200, h: 627 },
  "github-social": { w: 1280, h: 640 },
  ...Object.fromEntries(featured.map((s) => [`upwork-${s}`, { w: 1000, h: 750 }])),
  ...Object.fromEntries(featured.map((s) => [`showcase-${s}`, { w: 1080, h: 1080 }])),
};

export function generateStaticParams() {
  return Object.keys(assets).map((asset) => ({ asset }));
}

function Flow({ labels, size = 20, activeLast = true }: { labels: string[]; size?: number; activeLast?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-y-3">
      {labels.map((l, i) => {
        const active = activeLast && i === labels.length - 1;
        return (
          <div key={l} className="flex items-center">
            <span
              className={`rounded-[10px] border-2 px-[0.9em] py-[0.5em] font-semibold ${active ? "border-signal bg-signal text-paper" : "border-ink bg-paper text-ink"}`}
              style={{ fontSize: size }}
            >
              {l}
            </span>
            {i < labels.length - 1 && <span className="mx-2 block h-[2px] w-7 bg-signal" />}
          </div>
        );
      })}
    </div>
  );
}

function Frame({ w, h, children, className = "" }: { w: number; h: number; children: React.ReactNode; className?: string }) {
  return (
    <div id="canvas" style={{ width: w, height: h }} className={`relative overflow-hidden bg-paper text-ink ${className}`}>
      <div className="blueprint absolute inset-0 opacity-50" aria-hidden />
      <div className="relative h-full">{children}</div>
    </div>
  );
}

function ProjectCanvas({ p, w, h, square }: { p: Project; w: number; h: number; square: boolean }) {
  const steps = p.architecture.slice(0, 4).map((s) => s.label);
  return (
    <Frame w={w} h={h}>
      <div className="flex h-full flex-col justify-between" style={{ padding: square ? 72 : 60 }}>
        <div>
          <div className="flex items-center gap-3 text-[22px] text-muted">
            <Monogram className="h-9 w-9" /> {profile.shortName}, {profile.title}
          </div>
          <h1 className="mt-8 font-semibold leading-[1.02] tracking-[-0.03em]" style={{ fontSize: square ? 76 : 54 }}>
            {p.title}
          </h1>
          <p className="mt-5 max-w-[46rem] leading-snug text-muted" style={{ fontSize: square ? 30 : 22 }}>
            {p.summary}
          </p>
        </div>
        {p.screenshot && !square ? (
          <div className="overflow-hidden rounded-xl border-2 border-ink" style={{ height: 262 }}>
            <Image src={p.screenshot.src} alt="" width={p.screenshot.width} height={p.screenshot.height} className="w-full" priority />
          </div>
        ) : (
          <Flow labels={steps} size={square ? 24 : 21} />
        )}
        <div className="flex flex-wrap gap-2">
          {p.technologies.slice(0, square ? 6 : 5).map((t) => (
            <span key={t} className="rounded-lg border-2 border-rule bg-surface px-3 py-1 text-muted" style={{ fontSize: square ? 22 : 19 }}>
              {t}
            </span>
          ))}
          <span className="rounded-lg bg-ok-soft px-3 py-1 font-medium text-ok" style={{ fontSize: square ? 22 : 19 }}>
            {p.signals[0]}
          </span>
        </div>
      </div>
    </Frame>
  );
}

export default async function BrandAsset({ params }: PageProps<"/brand/[asset]">) {
  const { asset } = await params;
  const size = assets[asset];
  if (!size) notFound();
  const { w, h } = size;

  if (asset.startsWith("upwork-") || asset.startsWith("showcase-")) {
    const p = getProject(asset.replace(/^(upwork|showcase)-/, ""));
    if (!p) notFound();
    return <ProjectCanvas p={p} w={w} h={h} square={asset.startsWith("showcase-")} />;
  }

  if (asset === "linkedin-banner") {
    // LinkedIn overlays the profile photo bottom-left, so content sits right.
    return (
      <Frame w={w} h={h}>
        <div className="flex h-full flex-col items-end justify-center gap-7 pr-20 text-right">
          <p className="text-[44px] font-semibold leading-tight tracking-[-0.02em]">
            I build AI automation that routes work
            <br />
            to the right person or tool.
          </p>
          <Flow labels={["Message", "Guard", "LLM classifier", "Score", "Route"]} size={20} />
        </div>
      </Frame>
    );
  }

  // linkedin-post and github-social
  return (
    <Frame w={w} h={h}>
      <div className="flex h-full flex-col justify-between p-[68px]">
        <div>
          <div className="flex items-center gap-3 text-[24px] text-muted">
            <Monogram className="h-10 w-10" /> {profile.location}. Open to remote work
          </div>
          <h1 className="mt-8 text-[84px] font-semibold leading-[0.98] tracking-[-0.04em]">{profile.name}</h1>
          <p className="mt-5 text-[38px] font-medium tracking-tight">{profile.title}</p>
          {asset === "linkedin-post" && (
            <p className="mt-4 text-[26px] text-muted">Portfolio: lead qualification agent, restaurant assistant, energy optimizer</p>
          )}
        </div>
        <Flow labels={["Message", "Guard", "LLM classifier", "Score", "Route"]} size={22} />
      </div>
    </Frame>
  );
}
