import { ArrowUpRight, Mail } from "lucide-react";
import { profile } from "@/content/profile";
import { ContactForm } from "./ContactForm";
import { GitHubIcon, LinkedInIcon, UpworkIcon } from "./BrandIcons";

export function Contact() {
  const links = [
    { href: profile.links.linkedin, label: "LinkedIn", note: "Messages and connection requests", Icon: LinkedInIcon },
    { href: profile.links.upwork, label: "Upwork", note: "Freelance automation projects", Icon: UpworkIcon },
    { href: profile.links.github, label: "GitHub", note: "Source code for every project", Icon: GitHubIcon },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-rule">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="contact-title" className="text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
            Contact
          </h2>
          <p className="mt-4 max-w-md text-[17px] leading-relaxed text-muted">
            Tell me about the role, program or workflow you have in mind. A short description of the
            problem is enough to start.
          </p>

          <ul className="mt-8 border-t border-rule">
            {profile.links.email && (
              <li className="border-b border-rule">
                <a href={`mailto:${profile.links.email}`} className="flex items-center gap-4 py-4 hover:text-signal">
                  <Mail size={20} aria-hidden />
                  <span className="flex-1">
                    <span className="block font-medium">Email</span>
                    <span className="block text-[14.5px] text-muted">{profile.links.email}</span>
                  </span>
                </a>
              </li>
            )}
            {links.map(({ href, label, note, Icon }) => (
              <li key={label} className="border-b border-rule">
                <a href={href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 py-4">
                  <Icon size={20} />
                  <span className="flex-1">
                    <span className="block font-medium group-hover:text-signal">{label}</span>
                    <span className="block text-[14.5px] text-muted">{note}</span>
                  </span>
                  <ArrowUpRight size={18} className="text-muted group-hover:text-signal" aria-hidden />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
