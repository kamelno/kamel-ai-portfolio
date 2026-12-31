import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { buttonStyles } from "@/components/ui";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto flex min-h-[60vh] max-w-6xl flex-col justify-center px-5 py-20 sm:px-8">
        <p className="font-mono text-[15px] text-signal">404</p>
        <h1 className="mt-4 text-[clamp(2.25rem,6vw,4rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
          This page isn&apos;t on the route.
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
          The link may be old or mistyped. The projects and contact details are on the home page.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className={buttonStyles.primary}>
            Go to the home page
          </Link>
          <Link href="/#projects" className={buttonStyles.secondary}>
            See projects
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
