import type { Metadata } from "next";
import { Certifications } from "@/components/sections/certifications";
import { Contact } from "@/components/sections/contact";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";
import { Home } from "@/components/sections/home";
import { Overview } from "@/components/sections/overview";
import { Projects } from "@/components/sections/projects";
import {
  certifications,
  education,
  mainStack,
  profile,
  siteUrl,
} from "@/lib/content";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const homeUrl = `${siteUrl}/`;

const toSchool = ({ school }: (typeof education)[number]) => ({
  "@type": "CollegeOrUniversity",
  name: school,
});
const hasGraduated = ({ courses }: (typeof education)[number]) =>
  courses.every(({ period }) => period.startsWith("Graduated"));

// Tells search engines the site's name and who it's about. Built from the
// page's own content, so the two stay in step.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${homeUrl}#website`,
      name: profile.name,
      url: homeUrl,
      inLanguage: "en",
    },
    {
      "@type": "ProfilePage",
      "@id": `${homeUrl}#page`,
      url: homeUrl,
      isPartOf: { "@id": `${homeUrl}#website` },
      mainEntity: { "@id": `${homeUrl}#person` },
    },
    {
      "@type": "Person",
      "@id": `${homeUrl}#person`,
      name: profile.name,
      url: homeUrl,
      image: `${siteUrl}/overview/dinan.webp`,
      jobTitle: profile.role,
      description: profile.about,
      address: { "@type": "PostalAddress", addressCountry: "LK" },
      sameAs: [profile.github, profile.linkedin],
      affiliation: education
        .filter((entry) => !hasGraduated(entry))
        .map(toSchool),
      alumniOf: education.filter(hasGraduated).map(toSchool),
      knowsAbout: [
        "Software engineering",
        "Back-end development",
        "API integration",
        ...mainStack.map(({ title }) => title),
      ],
      hasCredential: certifications.map(({ name, issuer, url }) => ({
        "@type": "EducationalOccupationalCredential",
        name,
        url,
        recognizedBy: { "@type": "Organization", name: issuer },
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {/* Each brings its own spacing, so they need no gap between them. */}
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
