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
  role: "Software Engineer",
  /** Shows in search results and link previews, so keep it under 155 characters. */
  summary:
    "Final-year software engineering undergraduate from Sri Lanka, interested in back-end development and APIs. See my projects, experience and certifications.",
  about:
    "I'm a final-year software engineering undergraduate from Sri Lanka, drawn to work that holds up. I've built more than 40 projects, from personal scripts to hosted multi-user platforms. I'm most interested in software engineering, back-end development and API integration, though I'm open to non-technical roles too. Away from the keyboard, I'm a cinephile, a melophile and an aesthete.",
  email: "dinan.mirror@gmail.com",
  github: "https://github.com/iamdinan",
  linkedin: "https://www.linkedin.com/in/dinan-dilmith",
  discord: "https://discord.com/users/766992048120135701",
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
    company: "D. Samson & Sons (Pvt) Ltd",
    location: "Colombo 01, Sri Lanka",
    role: "Trainee Software Engineer",
    period: "Nov 2024 – May 2025",
    highlights: [
      "Built and launched a customer feedback platform as primary engineer, using React, Node.js and MySQL, to cover 200+ DSI showrooms across Sri Lanka.",
      "Replaced manual collection and hand-built Excel sheets with one central system, where customers rate a showroom and its employees separately.",
      "Gave managers dashboards and on-demand reports they can filter by rating, branch, district or employee, then download as Excel files.",
      "Let admins update showrooms and employees in bulk: export the data, edit it in a spreadsheet and re-upload it as a CSV. Files with the wrong structure are rejected before they reach the database.",
      "Kept ratings reliable by limiting repeated submissions from the same IP address.",
    ],
  },
];

/** Newest first. */
export const education = [
  {
    school: "Coventry University",
    location: "Coventry, UK",
    courses: [
      {
        title: "BSc (Hons) Computing",
        period: "Apr 2025 – Apr 2027",
        details: "Specializing in software engineering.",
      },
    ],
  },
  {
    school: "National Institute of Business Management (NIBM)",
    location: "Colombo, Sri Lanka",
    courses: [
      {
        title: "Higher Diploma in Software Engineering",
        period: "Graduated 2024",
        details: "Finished with a merit pass.",
      },
      {
        title: "Diploma in Software Engineering",
        period: "Graduated 2023",
        details: "Finished with a merit pass.",
      },
    ],
  },
];

/** Newest first, with English last. `url` is the issuer's page that proves it, and `badge` is the issuer's own image. */
export const certifications = [
  {
    name: "Claude Code 101",
    issuer: "Claude Academy",
    date: "Dec 2026",
    url: "https://academy.claude.com/verify/2e5ce4756e8ddb2e865cbe978e55e854",
    badge: "/certifications/claude-code-101.webp",
  },
  {
    name: "Claude 101",
    issuer: "Claude Academy",
    date: "Dec 2026",
    url: "https://academy.claude.com/verify/247d3baff62e2cf6e59bce6b019dbdf3",
    badge: "/certifications/claude-101.webp",
  },
  {
    name: "API Fundamentals Student Expert",
    issuer: "Postman",
    date: "May 2024",
    url: "https://badges.parchment.com/public/assertions/gGMQvQLTQ3aikkN6CxiTKw",
    badge: "/certifications/postman-student-expert.webp",
  },
  {
    name: "IBM Cloud Essentials",
    issuer: "IBM",
    date: "May 2024",
    url: "https://www.credly.com/badges/0fb00697-644c-4f1d-817c-3d1b587ea08b/public_url",
    badge: "/certifications/ibm-cloud-essentials.webp",
  },
  {
    name: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    date: "May 2024",
    url: "https://www.credly.com/badges/b3ee4967-b5c6-44f9-97f1-2a9551cea0cc/public_url",
    badge: "/certifications/cisco-cybersecurity.webp",
  },
  {
    name: "English, C2 Proficient",
    issuer: "EF SET",
    date: "Aug 2024",
    url: "https://cert.efset.org/dYta7e",
    badge: "/certifications/ef-set.webp",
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
