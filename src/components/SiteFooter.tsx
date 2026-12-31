import Link from "next/link";
import { profile } from "@/content/profile";
import { Monogram } from "./Monogram";

export function SiteFooter() {
  return (
    <footer className="no-print border-t border-rule">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Monogram className="h-7 w-7" />
          <p className="text-[14.5px] text-muted">
            {profile.name}. {profile.title}, {profile.location}.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[14.5px] text-muted">
            <li>
              <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
                GitHub
              </a>
            </li>
            <li>
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={profile.links.upwork} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
                Upwork
              </a>
            </li>
            <li>
              <Link href="/cv" className="hover:text-ink">
                CV
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
