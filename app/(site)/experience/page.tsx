import type { Metadata } from "next";
import { Experience } from "@/components/sections/experience";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Work experience of Dinan Dilmith, full-stack developer.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return <Experience isPage />;
}
