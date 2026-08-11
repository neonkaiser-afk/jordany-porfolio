import { Brain, Globe, Layout, Rocket, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Service = {
  title: string;
  desc: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    title: "Business Websites",
    desc: "Professional sites that turn visitors into customers.",
    icon: Globe,
  },
  {
    title: "Landing Pages",
    desc: "High-conversion pages built for your next campaign.",
    icon: Rocket,
  },
  {
    title: "AI-Powered Websites",
    desc: "Chatbots, automation, and intelligent features baked in.",
    icon: Brain,
  },
  {
    title: "Website Redesign",
    desc: "Modernize your existing site with sleek, faster UX.",
    icon: Wrench,
  },
  {
    title: "Portfolio Websites",
    desc: "Stand-out portfolios for creators and professionals.",
    icon: Layout,
  },
];
