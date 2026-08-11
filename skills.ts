import { Bot, Code2, FileCode, GitBranch, Layout, Palette, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Skill = {
  name: string;
  icon: LucideIcon;
};

export const skills: Skill[] = [
  { name: "HTML", icon: FileCode },
  { name: "CSS", icon: Palette },
  { name: "JavaScript", icon: Code2 },
  { name: "Python", icon: Code2 },
  { name: "Git", icon: GitBranch },
  { name: "AI Tools", icon: Bot },
  { name: "Prompt Engineering", icon: Sparkles },
  { name: "Responsive Design", icon: Layout },
];
