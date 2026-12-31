import {
  siCloudflare,
  siDocker,
  siExpress,
  siFirebase,
  siGit,
  siMongodb,
  siNeon,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
  siTailwindcss,
  siVercel,
  siVitest,
  type SimpleIcon,
} from "simple-icons";

export const siteUrl = "https://iamdinan.github.io";

export const profile = {
  name: "Dinan Dilmith",
  about:
    "I'm a final-year software engineering undergraduate from Sri Lanka, drawn to work that holds up. I've built more than 40 projects, from personal scripts to hosted multi-user platforms. I'm most interested in software engineering, back-end development and API integration, though I'm open to non-technical roles too. Away from the keyboard, I'm a cinephile, a melophile and an aesthete.",
  email: "dinan.mirror@gmail.com",
  github: "https://github.com/iamdinan",
  linkedin: "https://www.linkedin.com/in/dinan-dilmith",
};

// Formspree emails contact form messages to Dinan. The ID is public.
export const contactFormUrl = "https://formspree.io/f/xlgqearo";

/** The overview section's paragraphs. Text between ** shows in bold. */
export const overview = [
  "Most of what I know, I taught myself by building things and putting them in front of real people. I like seeing a project through, from the first conversation about what's needed to the day it goes live.",
  "I usually work with **React**, **Next.js** and **Tailwind CSS** on the front end, and **Node.js**, **Express** or **Python** behind it, with **PostgreSQL**, **MySQL** or **MongoDB** holding the data. I care about the parts nobody sees: clean APIs, secure logins, careful validation and proper tests. **Docker**, **Google Cloud**, **Vercel** and **Cloudflare** take it from there.",
  "I've also done this in a team, as the primary engineer on a customer feedback platform during my internship at **D. Samson & Sons (Pvt) Ltd**.",
];

type Project = {
  name: string;
  description: string;
  url: string;
  image: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    name: "PawFinder",
    description: "Community app for posting and finding missing cats and dogs.",
    url: "https://paw-finder-iota.vercel.app",
    image: "/projects/pawfinder.webp",
    tags: ["Next.js", "PostgreSQL", "Better Auth", "Brevo"],
  },
  {
    name: "ApplyFlow",
    description:
      "Job application tracker with a kanban board, reminders and response-rate insights.",
    url: "https://apply-flow-murex.vercel.app",
    image: "/projects/applyflow.webp",
    tags: ["Next.js", "PostgreSQL", "Mantine", "Google Auth"],
  },
  {
    name: "Lumina",
    description: "TV series tracker with episode progress and watch stats.",
    url: "https://lumina-tv-tracker.vercel.app",
    image: "/projects/lumina.webp",
    tags: ["React", "Express", "PostgreSQL", "TMDB API"],
  },
  {
    name: "Sonus",
    description: "Music recommendations based on your mood, with audio previews.",
    url: "https://sonus-music-recommender.vercel.app",
    image: "/projects/sonus.webp",
    tags: ["React", "Framer Motion", "Vite", "iTunes API"],
  },
  {
    name: "Pit to Grid",
    description: "3D Formula 1 garage where you can style a McLaren MP4/5, then drive or race it.",
    url: "https://pit-2-grid.vercel.app",
    image: "/projects/pit2grid.webp",
    tags: ["React", "Three.js", "React Three Fiber"],
  },
  {
    name: "MovIQ",
    description: "Movie guessing game that gives you up to three clues.",
    url: "https://moviq-gtm.vercel.app",
    image: "/projects/moviq.webp",
    tags: ["React", "FastAPI", "TMDB API"],
  },
  {
    name: "MerryMinder",
    description: "Christmas countdown set in a playful scene where everything reacts to you.",
    url: "https://merryminder.pages.dev",
    image: "/projects/merryminder.webp",
    tags: ["HTML", "CSS", "JavaScript"],
  },
];

/** Projects without a site to visit. `url` is the code on GitHub. */
export const moreProjects: Omit<Project, "image">[] = [
  {
    name: "Tuk Tracker API",
    description:
      "Prototype API for tracking three-wheelers in Sri Lanka, designed with police use in mind.",
    url: "https://github.com/iamdinan/Tuk-Tracker-API",
    tags: ["Express", "MongoDB", "JWT"],
  },
  {
    name: "SLSEA API",
    description:
      "API for monitoring solar power generation across Sri Lanka, down to each installation.",
    url: "https://github.com/iamdinan/SLSEA-API",
    tags: ["Express", "MongoDB", "Swagger"],
  },
  {
    name: "Census Income Prediction",
    description:
      "Machine learning pipeline that uses census data to predict who earns over $50K.",
    url: "https://github.com/iamdinan/Census-Income-Prediction",
    tags: ["PySpark", "Spark ML", "Jupyter"],
  },
  {
    name: "Spam Email Detection",
    description:
      "API that tells spam from real email, using a model trained with Naive Bayes.",
    url: "https://github.com/iamdinan/Spam-Email-Detection",
    tags: ["scikit-learn", "Flask", "Express"],
  },
  {
    name: "Trakt Ratings Remover",
    description:
      "Script that clears every rating from a Trakt account, after saving a backup.",
    url: "https://github.com/iamdinan/Trakt-rating-remover",
    tags: ["Python", "Trakt API"],
  },
  {
    name: "Cedric",
    description:
      "Windows voice assistant that opens apps, sites and files, with speech processed offline.",
    url: "https://github.com/iamdinan/CEDRIC",
    tags: ["Python", "Vosk"],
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

/** Scrolls along the bottom of the home section. */
export const mainStack: SimpleIcon[] = [
  // Front end
  siReact,
  siNextdotjs,
  siTailwindcss,
  // Back end
  siNodedotjs,
  siExpress,
  siPython,
  // Data
  siPostgresql,
  siNeon,
  siMongodb,
  siFirebase,
  // Tooling and hosting
  siGit,
  siDocker,
  siCloudflare,
  siVercel,
  // Testing
  siVitest,
];
