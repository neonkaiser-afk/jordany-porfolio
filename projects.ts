import { Flame, Sparkles, Video, Waves, Wine } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Project = {
  id: string;
  title: string;
  desc: string;
  href?: string;
  icon: LucideIcon;
  stack: string[];
  status?: string;
};

export const projects: Project[] = [
  {
    id: "project_01",
    title: "Neon Nights Lounge",
    desc: "Modern hookah bar & grill site — dynamic menu, live events, reservations, and rotating offers wrapped in a neon nightlife aesthetic.",
    href: "https://lounge-vibe-hub.lovable.app",
    icon: Wine,
    stack: ["React", "TanStack", "Tailwind"],
  },
  {
    id: "project_02",
    title: "ClearCut Video",
    desc: "AI-assisted video editing companion — smart cut suggestions, transcript-driven trims, and a clean timeline for creators.",
    href: "https://clearcut-eraser.lovable.app",
    icon: Video,
    stack: ["AI", "TypeScript", "Web"],
  },
  {
    id: "project_03",
    title: "Open AI Forge",
    desc: "A playground for building, chaining, and testing AI agents — prompt workflows, tool calls, and rapid iteration in one workspace.",
    icon: Flame,
    stack: ["Agents", "LLM", "Automation"],
    status: "In Progress",
  },
  {
    id: "project_04",
    title: "Twin Resonance Core",
    desc: "Cross-device AI companion focused on voice interaction, coding assistance, and personal automation — the beating heart of my AI ecosystem.",
    href: "https://twin-sync-habitat.lovable.app",
    icon: Waves,
    stack: ["Voice", "Automation", "Python"],
    status: "In Progress",
  },
  {
    id: "project_05",
    title: "Kaiser Works — Anime Creator Hub",
    desc: "A personal link-in-bio site for anime content creator Kaiser Kazuto. Dark neon aesthetic, custom CSS marquee, inline-SVG social icons, and a background music player — deployed via GitHub + Netlify.",
    href: "https://kaiser-works.netlify.app",
    icon: Sparkles,
    stack: ["HTML", "CSS", "JavaScript", "Netlify"],
  },
];
