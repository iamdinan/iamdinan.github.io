import type { Metadata } from "next";
import { Certifications } from "@/components/sections/certifications";
import { Contact } from "@/components/sections/contact";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";
import { Home } from "@/components/sections/home";
import { Overview } from "@/components/sections/overview";
import { Projects } from "@/components/sections/projects";
import { profile, siteUrl } from "@/lib/content";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Tells search engines who this site is about, and links the GitHub and LinkedIn profiles.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: `${siteUrl}/`,
  jobTitle: "Full-stack Developer",
  address: { "@type": "PostalAddress", addressCountry: "LK" },
  sameAs: [profile.github, profile.linkedin],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {/* Each fills a screen, so they need no gap between them. */}
      <Home />
      <Overview />
      <Projects />
      <Experience />
      <Education />
      <Certifications />
      <Contact />
    </>
  );
}
