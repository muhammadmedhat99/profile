export type Role = {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  highlights: readonly string[];
  tech: readonly string[];
};

export const experience: readonly Role[] = [
  {
    role: "Senior Frontend Developer",
    company: "Wakeb Tech",
    period: "Oct 2024 — Present",
    location: "Cairo, Egypt",
    summary:
      "Building and programming websites for various fields with React and Next.js, from architecture to pixel-perfect delivery.",
    highlights: [
      "Led code refactoring, redesign and re-architecture cycles across multiple projects.",
      "Converted Figma designs into fully responsive, production-ready websites.",
      "Collaborated with different teams across development cycles, working on varied projects, architectures and codebases.",
    ],
    tech: ["React", "Next.js", "TypeScript", "Redux Toolkit", "Tailwind CSS"],
  },
  {
    role: "Frontend Developer",
    company: "Be Group",
    period: "Oct 2023 — Nov 2024",
    location: "Nasr City, Egypt",
    summary:
      "Built and maintained websites for various industries, with a strong focus on code quality and performance.",
    highlights: [
      "Optimized code and assets, increasing performance by up to 60% in some projects.",
      "Refactored, redesigned and re-architected legacy codebases into maintainable systems.",
      "Converted Adobe XD and Figma designs into fully responsive websites.",
    ],
    tech: ["React", "Next.js", "Zustand", "Sass", "REST APIs"],
  },
  {
    role: "Frontend Developer",
    company: "ingaz for web solutions",
    period: "Sep 2021 — Oct 2023",
    location: "Menofia, Egypt",
    summary:
      "Delivered responsive websites and led refactoring cycles across a wide range of client projects.",
    highlights: [
      "Refactored, redesigned and re-architected several existing projects.",
      "Converted XD and Figma designs into fully responsive websites.",
      "Worked with different teams across development cycles, gaining broad exposure to varied architectures.",
    ],
    tech: ["React", "JavaScript", "Sass", "Bootstrap"],
  },
  {
    role: "Junior Frontend Developer",
    company: "Code Studio",
    period: "Feb 2021 — Sep 2021",
    location: "Cairo, Egypt",
    summary:
      "First production role — turned designs into responsive interfaces and built the foundations of my frontend craft.",
    highlights: [
      "Implemented responsive UI from design files for client projects.",
      "Learned production workflows: version control, code review and delivery.",
    ],
    tech: ["JavaScript", "CSS", "Bootstrap", "jQuery"],
  },
];
