import { Brain, Rocket, Zap } from "lucide-react";

import { SectionHeading } from "@/components/SectionHeading";

const pillars = [
  {
    icon: Brain,
    title: "Always Learning",
    desc: "Continuously studying programming, AI, web development, and software engineering.",
  },
  {
    icon: Zap,
    title: "Builder Mindset",
    desc: "I turn ideas into shipped projects — clean code, modern stacks, real outcomes.",
  },
  {
    icon: Rocket,
    title: "Open to Opportunities",
    desc: "Looking to grow with teams and clients building meaningful products.",
  },
];

export function About() {
  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading tag="// about" title="A developer in constant evolution" />

        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map((pillar, i) => (
            <article
              key={pillar.title}
              style={{ transitionDelay: `${i * 100}ms` }}
              className="reveal group relative rounded-2xl border border-border glass-card p-6 transition-all duration-500 hover:-translate-y-1 hover:border-primary/50"
            >
              <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 text-primary transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                <pillar.icon className="h-5 w-5" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">{pillar.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{pillar.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
