import {
  Code2,
  Database,
  Gauge,
  Palette,
  Server,
  Zap,
  type LucideIcon,
} from "lucide-react";

export type SkillGroup = {
  title: string;
  icon: LucideIcon;
  skills: readonly string[];
};

export const skillGroups: readonly SkillGroup[] = [
  {
    title: "Core Frontend",
    icon: Code2,
    skills: [
      "React.js",
      "Next.js",
      "React Native",
      "Expo",
      "TypeScript",
      "JavaScript (ES6+)",
    ],
  },
  {
    title: "State Management",
    icon: Database,
    skills: ["Redux Toolkit", "Zustand", "Context API"],
  },
  {
    title: "Data & Real-time",
    icon: Zap,
    skills: ["React Query", "RTK Query", "SWR", "Axios", "Socket.io"],
  },
  {
    title: "Styling & UI",
    icon: Palette,
    skills: [
      "Tailwind CSS",
      "Sass",
      "Bootstrap",
      "CSS3",
      "Responsive & mobile-first",
      "Component-driven architecture",
    ],
  },
  {
    title: "Performance & Tooling",
    icon: Gauge,
    skills: [
      "Performance optimization",
      "Lazy loading & code splitting",
      "SEO for Next.js",
      "i18n",
      "Jest & Enzyme",
      "Git & CI/CD",
    ],
  },
  {
    title: "Backend Knowledge",
    icon: Server,
    skills: ["Node.js", "Express.js", "MongoDB"],
  },
];
