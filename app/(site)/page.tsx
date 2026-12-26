import type { Metadata } from "next";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Services } from "@/components/sections/services";
import { TechStack } from "@/components/sections/tech-stack";
import { profile, siteUrl } from "@/lib/content";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Tells search engines who this site is about, and links the GitHub and LinkedIn profiles.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: `${siteUrl}/`,
  image: `${siteUrl}/profile.webp`,
  jobTitle: "Full-stack Developer",
  address: { "@type": "PostalAddress", addressCountry: "LK" },
  sameAs: [profile.github, profile.linkedin],
};

export default function HomePage() {
  return (
    <div className="flex flex-col gap-20 sm:gap-28 lg:gap-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <Services />
      <Projects />
      <Experience />
      <TechStack />
      <Contact />
    </div>
  );
}
