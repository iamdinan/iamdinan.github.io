import {
  AppWindow,
  PanelsTopLeft,
  RefreshCw,
  Rocket,
  type LucideIcon,
} from "lucide-react";
import {
  siExpress,
  siGit,
  siHostinger,
  siNeon,
  siNextdotjs,
  siNodedotjs,
  siPython,
  siTailwindcss,
  type SimpleIcon,
} from "simple-icons";

export const siteUrl = "https://iamdinan.github.io";

export const profile = {
  name: "Dinan Dilmith",
  tagline:
    "A full-stack developer from Sri Lanka, building websites and web apps that hold up.",
  intro:
    "I design and develop fast, dependable websites and web applications for businesses, providing support from the initial consultation through launch and beyond. Whether you require a search-friendly website, a custom dashboard tailored to your workflow or a modern redesign of an existing site, I handle development, hosting and updates, so you can focus on your business.",
  email: "dinan.mirror@gmail.com",
  github: "https://github.com/iamdinan",
  linkedin: "https://www.linkedin.com/in/dinan-dilmith",
};

// Formspree emails contact form messages to Dinan. The ID is public.
export const contactFormUrl = "https://formspree.io/f/xlgqearo";

export const stats = [
  { value: "40+", label: "Projects" },
  { value: "10+", label: "Certificates" },
  { value: "1+", label: "Years of experience" },
];

type Service = { title: string; description: string; icon: LucideIcon };

export const services: Service[] = [
  {
    title: "Marketing & Content Sites",
    description:
      "Fast websites that present your business clearly, look great on every device and help customers find you online.",
    icon: PanelsTopLeft,
  },
  {
    title: "Custom & Interactive Products",
    description:
      "Web apps, dashboards and APIs tailored to your workflow, so your team can manage everyday tasks with less effort.",
    icon: AppWindow,
  },
  {
    title: "Redesigns & Migrations",
    description:
      "A modern design and technology stack for your existing website, with your content carefully carried over to the new version.",
    icon: RefreshCw,
  },
  {
    title: "Deployment & Automation",
    description:
      "Reliable hosting, safe updates and practical automations that keep your site running smoothly and reduce repetitive work.",
    icon: Rocket,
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
    name: "PawFinder",
    description: "Community app for posting and finding missing cats and dogs.",
    url: "https://paw-finder-iota.vercel.app",
    image: "/projects/pawfinder.svg",
  },
  {
    name: "ApplyFlow",
    description:
      "Job application tracker with a kanban board, reminders and response-rate insights.",
    url: "https://apply-flow-murex.vercel.app",
    image: "/projects/applyflow.svg",
  },
  {
    name: "Lumina",
    description: "TV series tracker with episode progress and watch stats.",
    url: "https://lumina-tv-tracker.vercel.app",
    image: "/projects/lumina.svg",
  },
  {
    name: "Sonus",
    description: "Music recommendations based on your mood, with audio previews.",
    url: "https://sonus-music-recommender.vercel.app",
    image: "/projects/sonus.svg",
  },
];

export const experience = [
  {
    role: "Trainee Software Engineer",
    company: "D. Samson & Sons",
    description:
      "Primary engineer on a full-stack customer feedback platform for DSI showrooms, built with React, Node.js and MySQL. I worked with the engineering team through the full development lifecycle, from gathering requirements to testing and deployment.",
    highlights: [
      "Developed and deployed the platform that showrooms use to collect customer feedback.",
      "Built analytics dashboards for monitoring showroom and employee performance.",
      "Automated report generation to support data-driven decisions.",
      "Built CSV data uploads with validation to keep records accurate and consistent.",
      "Added IP-based rate limiting to control excessive feedback submissions.",
    ],
    period: "Nov 2024 - May 2025",
  },
];

type Tool = { name: string; use: string; icon: SimpleIcon };

export const stack: Tool[] = [
  { name: "Next.js", use: "React framework", icon: siNextdotjs },
  { name: "Tailwind CSS", use: "Styling", icon: siTailwindcss },
  { name: "Node.js", use: "Server runtime", icon: siNodedotjs },
  { name: "Express", use: "Node.js APIs", icon: siExpress },
  { name: "Python", use: "Scripting and automation", icon: siPython },
  { name: "Neon", use: "Serverless Postgres", icon: siNeon },
  { name: "Git", use: "Version control", icon: siGit },
  { name: "Hostinger", use: "Hosting", icon: siHostinger },
];
