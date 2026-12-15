import type { Metadata } from "next";
import { Projects } from "@/components/sections/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Live web apps built by Dinan Dilmith, including ApplyFlow, PawFinder and Lumina.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return <Projects isPage />;
}
