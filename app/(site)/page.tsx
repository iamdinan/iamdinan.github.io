import type { Metadata } from "next";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Services } from "@/components/sections/services";
import { TechStack } from "@/components/sections/tech-stack";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <div className="flex flex-col gap-28 lg:gap-32">
      <Hero />
      <Services />
      <Projects />
      <Experience />
      <TechStack />
      <Contact />
    </div>
  );
}
