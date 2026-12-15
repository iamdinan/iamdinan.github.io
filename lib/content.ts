import {
  AppWindow,
  PanelsTopLeft,
  RefreshCw,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import {
  siExpress,
  siGit,
  siNeon,
  siNextdotjs,
  siNodedotjs,
  siVercel,
  type SimpleIcon,
} from "simple-icons";

export const profile = {
  name: "Dinan Dilmith",
  tagline:
    "A full-stack developer from Sri Lanka, building websites and web apps that hold up.",
  intro:
    "I build fast, reliable websites and web apps for businesses, from the first conversation through to launch and beyond.",
  github: "https://github.com/iamdinan",
  linkedin: "https://www.linkedin.com/in/dinan-dilmith",
};

// Formspree emails contact form messages to Dinan. The ID is public.
export const contactFormUrl = "https://formspree.io/f/xlgqearo";

export const stats = [
  { value: "30+", label: "Projects" },
  { value: "1+", label: "Years of experience" },
];

type Service = { title: string; description: string; icon: LucideIcon };

export const services: Service[] = [
  {
    title: "Marketing & Content Sites",
    description:
      "Fast, responsive sites that present your business clearly and are easy to find.",
    icon: PanelsTopLeft,
  },
  {
    title: "Custom & Interactive Products",
    description: "Web apps, dashboards and APIs built around how you work.",
    icon: AppWindow,
  },
  {
    title: "Website Redesigns & Migrations",
    description:
      "A modern look and stack for an existing site, with your content carried over.",
    icon: RefreshCw,
  },
  {
    title: "Quality Assurance & Test Automation",
    description:
      "Automated checks on the journeys that matter, so updates don't break what already works.",
    icon: ShieldCheck,
  },
];

type Project = {
  name: string;
  description: string;
  url: string;
  image: string;
};

export const projects: Project[] = [
  {
    name: "ApplyFlow",
    description:
      "Job application tracker with a kanban board, reminders and response-rate insights.",
    url: "https://apply-flow-murex.vercel.app",
    image: "/projects/applyflow.webp",
  },
  {
    name: "PawFinder",
    description: "Community app for posting and finding missing cats and dogs.",
    url: "https://paw-finder-iota.vercel.app",
    image: "/projects/pawfinder.webp",
  },
  {
    name: "Lumina",
    description: "TV series tracker with episode progress and watch stats.",
    url: "https://lumina-tv-tracker.vercel.app",
    image: "/projects/lumina.webp",
  },
  {
    name: "MovIQ",
    description: "Movie guessing game: name the film in up to three clues.",
    url: "https://moviq-gtm.vercel.app",
    image: "/projects/moviq.webp",
  },
  {
    name: "Sonus",
    description: "Music recommendations based on your mood, with audio previews.",
    url: "https://sonus-music-recommender.vercel.app",
    image: "/projects/sonus.webp",
  },
];

export const experience = [
  {
    role: "Trainee Software Engineer",
    company: "D. Samson & Sons",
    description:
      "Primary engineer on a customer feedback platform for DSI showrooms, with analytics dashboards and automated reports. Built with React, Node.js and MySQL.",
    period: "Nov 2024 - May 2025",
  },
];

type Tool = { name: string; use: string; icon: SimpleIcon };

export const stack: Tool[] = [
  { name: "Next.js", use: "React framework", icon: siNextdotjs },
  { name: "Node.js", use: "Server runtime", icon: siNodedotjs },
  { name: "Express", use: "Node.js APIs", icon: siExpress },
  { name: "Neon", use: "Serverless Postgres", icon: siNeon },
  { name: "Git", use: "Version control", icon: siGit },
  { name: "Vercel", use: "Hosting", icon: siVercel },
];
