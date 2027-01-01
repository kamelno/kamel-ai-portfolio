import { Download, MapPin } from "lucide-react";
import { profile } from "@/content/profile";
import { HeroPortrait } from "./HeroPortrait";
import { GitHubIcon, LinkedInIcon, UpworkIcon } from "./BrandIcons";
import { buttonStyles } from "./ui";

export function Hero() {
  const socials = [
    { href: profile.links.github, label: "GitHub", Icon: GitHubIcon },
    { href: profile.links.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
    { href: profile.links.upwork, label: "Upwork", Icon: UpworkIcon },
  ];

  return (
    <section aria-labelledby="hero-title" className="mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-8 md:pb-24 md:pt-20">
      <div className="grid items-start gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="flex items-center gap-2 text-[15px] text-muted">
            <MapPin size={16} aria-hidden /> {profile.location}
            <span className="mx-1 h-1 w-1 rounded-full bg-rule" aria-hidden />
            Open to remote work
          </p>

          <h1 id="hero-title" className="mt-6 font-semibold leading-[0.95] tracking-[-0.04em]">
            <span className="block sm:whitespace-nowrap text-[clamp(2.4rem,5.8vw,4.6rem)]">Kamel Mohamed</span>
            <span className="block text-[clamp(2.4rem,5.8vw,4.6rem)]">Kamel</span>
          </h1>
          <p className="mt-6 text-xl font-medium tracking-tight sm:text-2xl">{profile.title}</p>

          <p className="mt-6 max-w-[38rem] text-lg leading-relaxed sm:text-[19px]">{profile.headline}</p>
          <p className="mt-4 max-w-[38rem] text-[17px] leading-relaxed text-muted">{profile.intro}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className={buttonStyles.primary}>
              View my projects
            </a>
            <a href="#contact" className={buttonStyles.secondary}>
              Contact me
            </a>
            {profile.cvPath && (
              <a href={profile.cvPath} download className={buttonStyles.ghost}>
                <Download size={17} aria-hidden /> Download CV
              </a>
            )}
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2" aria-label="Profiles">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md py-1 text-[15px] text-muted transition-colors hover:text-ink"
                >
                  <Icon size={17} /> {label}
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {profile.photo && (
          <div className="lg:col-span-5 lg:self-center">
            <HeroPortrait {...profile.photo} />
          </div>
        )}
      </div>
    </section>
  );
}
