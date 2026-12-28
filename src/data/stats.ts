import type { LucideIcon } from "lucide-react";
import { Briefcase, FolderGit2, Code2, Star, Globe2, Timer } from "lucide-react";

export type Stat = {
  value: string;
  label: string;
  icon: LucideIcon;
};

export const stats: Stat[] = [
  { value: "3", label: "Years of Experience", icon: Timer },
  { value: "2", label: "Focus Fields", icon: FolderGit2 },
  { value: "6", label: "Project Slots", icon: Code2 },
  { value: "3", label: "Networking, Linux, CEH", icon: Star },
  { value: "ML", label: "Machine Learning", icon: Briefcase },
  { value: "Web", label: "Solid Background", icon: Globe2 },
];
