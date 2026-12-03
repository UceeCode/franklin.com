import { Nav } from "@/components/Nav";
import { PortfolioProvider } from "@/components/PortfolioProvider";
import { Contact, Footer } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { GlamHub } from "@/components/sections/GlamHub";
import { Hero } from "@/components/sections/Hero";
import { Impact } from "@/components/sections/Impact";
import { Skills } from "@/components/sections/Skills";
import { Work } from "@/components/sections/Work";
import { SITE_URL, profile } from "@/data/portfolio";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: SITE_URL,
  email: `mailto:${profile.email}`,
  jobTitle: ["Software Engineer", "AI Engineer"],
  worksFor: { "@type": "Organization", name: "Womb WatchAI" },
  address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
  alumniOf: { "@type": "EducationalOrganization", name: "Aptech Computer Education" },
  sameAs: [profile.linkedin, profile.github],
};

export default function Home() {
  return (
    <PortfolioProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-ice px-4 py-2 font-medium text-navy-deep focus:not-sr-only focus:fixed focus:left-4 focus:top-3"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Impact />
        <Work />
        <GlamHub />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </PortfolioProvider>
  );
}
