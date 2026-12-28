import type { LucideIcon } from "lucide-react";
import { Layers, Palette, Scaling, ShieldCheck, Workflow, Cpu } from "lucide-react";

export type Service = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    id: "data",
    title: "Websites & Applications",
    description: "I build websites and applications for clients, from idea to launch.",
    tags: ["HTML", "JavaScript"],
    icon: ShieldCheck,
  },
  {
    id: "python",
    title: "Security Review",
    description: "Checking web apps for common weaknesses.",
    tags: ["Security", "Linux"],
    icon: Layers,
  },
  {
    id: "frontend",
    title: "Machine Learning",
    description: "Data preparation and ML models.",
    tags: ["Python", "ML"],
    icon: Palette,
  },
  {
    id: "backend",
    title: "Linux & Networking",
    description: "Server setup, hardening and networks.",
    tags: ["Linux", "Networking"],
    icon: Scaling,
  },
  {
    id: "tooling",
    title: "Backend",
    description: "APIs and databases with Python or PHP.",
    tags: ["Python", "PHP"],
    icon: Workflow,
  },
  {
    id: "ai-foundations",
    title: "AI Tools",
    description: "Adding AI features to products.",
    tags: ["AI", "Python"],
    icon: Cpu,
  },
];
