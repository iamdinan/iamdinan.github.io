import type { Metadata } from "next";
import { TechStack } from "@/components/sections/tech-stack";

export const metadata: Metadata = {
  title: "Tech stack",
  description:
    "The tools Dinan Dilmith builds with, including Next.js, Node.js, Express and Neon.",
  alternates: { canonical: "/stack" },
};

export default function StackPage() {
  return <TechStack isPage />;
}
