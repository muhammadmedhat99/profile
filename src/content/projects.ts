export type ProjectId =
  | "rpa"
  | "slides"
  | "lms"
  | "commerce"
  | "hr"
  | "travware"
  | "chapterg";

export type Project = {
  id: ProjectId;
  title: string;
  /** Short name for the switcher tabs. */
  label: string;
  /** Short cinematic one-liner shown under the title. */
  tagline: string;
  description: string;
  role?: string;
  tech: readonly string[];
  /** Per-project hue — drives stage glow, gradients and demo accents. */
  accent: string;
};

// TODO: refine copy/tech per project — drafted from your briefs + CV
export const projects: readonly Project[] = [
  {
    id: "rpa",
    title: "AI-Powered RPA Platform",
    label: "RPA Platform",
    tagline: "Intelligent automation, end to end.",
    description:
      "A full Robotic Process Automation suite where AI requests flow through visual n8n-style workflows — OCR document scanning, business-rule decisions, database operations and live dashboards, all tracked in real time over WebSockets. Role-based access and full Arabic/English i18n.",
    role: "Core Frontend Developer",
    tech: ["React", "Next.js", "TypeScript", "Redux Toolkit", "Socket.io", "i18n"],
    accent: "#2ee6d6",
  },
  {
    id: "slides",
    title: "AI Presentation Generator",
    label: "PPGEN",
    tagline: "From prompt to deck in seconds.",
    description:
      "An AI platform that turns a single prompt into a complete presentation — outline, slides, charts and imagery — inside a real-time editor with drag-and-drop composition and inline AI suggestions that restyle the deck as you work.",
    tech: ["React", "Next.js", "TypeScript", "Zustand", "REST APIs"],
    accent: "#a78bfa",
  },
  {
    id: "lms",
    title: "Learning Management System",
    label: "Ingaz LMS",
    tagline: "Education built for engagement.",
    description:
      "A learning platform serving active student cohorts — courses with video lessons, quizzes and certificates, live progress tracking, calendars and analytics dashboards that keep instructors on top of every class.",
    tech: ["React", "Next.js", "React Query", "TypeScript", "i18n"],
    accent: "#7aa2f7",
  },
  {
    id: "commerce",
    title: "Multi-Vendor E-Commerce Platform",
    label: "Multi Vendor E-Commerce",
    tagline: "A marketplace that never sleeps.",
    description:
      "A multi-vendor marketplace with vendor dashboards, live product catalogs, order fulfillment pipelines from checkout to delivery, revenue analytics and real-time inventory — built to communicate scale and stay fast under load.",
    tech: ["Next.js", "TypeScript", "Redux Toolkit", "REST APIs"],
    accent: "#fbbf24",
  },
  {
    id: "hr",
    title: "HR Solution Platform",
    label: "Kafi HR",
    tagline: "The operating system for people teams.",
    description:
      "An enterprise HR suite covering the full employee lifecycle — recruitment pipelines, attendance and leave management, payroll processing and performance analytics, wrapped in a dashboard built for daily operations.",
    tech: ["React", "TypeScript", "React Query", "Socket.io"],
    accent: "#34d399",
  },
  {
    id: "travware",
    title: "TravWare — Travel Booking Platform",
    label: "TravWare",
    tagline: "Flights, hotels and trips — one search away.",
    description:
      "An Expedia-style travel platform covering the full booking journey — multi-tab search across flights, hotels and packages, live results with smart filters, interactive route maps, secure checkout and booking management, built to stay fast under heavy search traffic.",
    tech: ["Next.js", "TypeScript", "React Query", "Redux Toolkit", "i18n"],
    accent: "#fb7185",
  },
  {
    id: "chapterg",
    title: "Chapter-G — Multi-Market E-Commerce",
    label: "Chapter-G",
    tagline: "One brand, three markets.",
    description:
      "A yoga & sportswear e-commerce brand selling across Australia, the UAE and Saudi Arabia — localized storefronts with per-market currencies, Arabic/RTL support and regional catalogs, plus the operations dashboard that runs all three markets from one place.",
    role: "Frontend — website & dashboard",
    tech: ["Next.js", "TypeScript", "Redux Toolkit", "React Query", "i18n"],
    accent: "#f472b6",
  },
];
