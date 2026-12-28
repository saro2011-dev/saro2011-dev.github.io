export type Project = {
  id: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  outcome: string;
  stack: string[];
  href: string;
  accent: "blue" | "amber" | "slate";
};

export const projects: Project[] = [
  {
    id: "react-ui",
    title: "World Atlas",
    category: "Interface",
    year: "2023",
    summary: "An interactive atlas of the world.",
    outcome: "GitHub: saro2011-dev",
    stack: ["Web"],
    href: "#gallery",
    accent: "blue",
  },
  {
    id: "laravel-api",
    title: "Education Institute",
    category: "Platform",
    year: "2023",
    summary: "Education management software.",
    outcome: "GitHub: saro2011-dev",
    stack: ["Software"],
    href: "#gallery",
    accent: "amber",
  },
  {
    id: "wordpress-site",
    title: "RouteX",
    category: "Product",
    year: "2022",
    summary: "A digital projects and solutions initiative.",
    outcome: "GitHub: saro2011-dev",
    stack: ["Web"],
    href: "#gallery",
    accent: "slate",
  },
  {
    id: "php-mysql",
    title: "Portfolio Website",
    category: "Platform",
    year: "2022",
    summary: "This site, adapted from a friend’s design.",
    outcome: "GitHub: saro2011-dev",
    stack: ["React", "Tailwind CSS"],
    href: "#gallery",
    accent: "blue",
  },
  {
    id: "api-integration",
    title: "Security Lab",
    category: "Product",
    year: "2023",
    summary: "Coming soon.",
    outcome: "In progress",
    stack: ["Linux"],
    href: "#gallery",
    accent: "amber",
  },
  {
    id: "python-start",
    title: "ML Project",
    category: "Infra",
    year: "2024",
    summary: "Coming soon.",
    outcome: "In progress",
    stack: ["Python"],
    href: "#gallery",
    accent: "slate",
  },
];

export const projectFilters = ["All", "Platform", "Product", "Infra", "Interface"] as const;
