import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Hero } from "@/components/Hero";
import { About, Background, Opportunities, Skills } from "@/components/sections";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";
import { profile } from "@/content/profile";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  address: { "@type": "PostalAddress", addressLocality: "Suez", addressCountry: "EG" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Galala University" },
  knowsAbout: ["AI automation", "AI agents", "LLM integration", "n8n", "FastAPI", "Python"],
  url: profile.siteUrl,
  sameAs: [profile.links.github, profile.links.linkedin, profile.links.upwork],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      <SiteHeader />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Background />
        <Opportunities />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
