import { ArrowRight, Cpu } from "lucide-react";

import heroImg from "@/assets/hero-tech.jpg";
import { profile } from "@/data/profile";

const stats = [
  { value: "5+", label: "Active projects" },
  { value: "AI-first", label: "Workflow" },
  { value: "24h", label: "Reply time" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-28 sm:pt-40 sm:pb-36">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute left-1/2 top-0 -z-10 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-secondary/25 blur-[130px]" />
      <div className="absolute right-[10%] top-1/3 -z-10 h-64 w-64 rounded-full bg-primary/20 blur-[120px]" />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="animate-fade-up">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 font-mono text-xs text-muted-foreground backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Available for freelance projects
          </div>

          <h1 className="text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-[5.25rem]">
            I build{" "}
            <span className="text-gradient animate-gradient-pan bg-[linear-gradient(120deg,oklch(0.72_0.18_245),oklch(0.62_0.22_300),oklch(0.7_0.2_280),oklch(0.72_0.18_245))] bg-clip-text text-transparent">
              intelligent
            </span>
            <br />
            web experiences.
          </h1>

          <p className="mt-5 font-mono text-sm text-primary sm:text-base">
            {profile.name} <span className="text-muted-foreground">·</span> {profile.role}
          </p>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            I design and ship modern websites, landing pages, and AI-powered tools — blending clean
            code with a futuristic, anime-inspired aesthetic. Currently forging a personal AI
            ecosystem and taking on select freelance builds.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[0_10px_40px_-10px_oklch(0.62_0.22_300/0.7)] transition-all duration-300 hover:scale-105 hover:shadow-[0_14px_50px_-8px_oklch(0.62_0.22_300/0.85)]"
            >
              View my work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-6 py-3 text-sm font-semibold backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60 hover:bg-card"
            >
              Get in touch
            </a>
          </div>

          <dl className="mt-10 flex items-center gap-6 text-xs text-muted-foreground">
            {stats.map((stat, i) => (
              <div key={stat.label} className="flex items-center gap-6">
                {i > 0 && <div className="h-8 w-px bg-border" aria-hidden="true" />}
                <div>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-mono text-xl font-semibold text-foreground">{stat.value}</dd>
                  <dd>{stat.label}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative animate-fade-up [animation-delay:200ms]">
          <div className="absolute -inset-4 animate-pulse-glow rounded-3xl bg-gradient-to-br from-primary/30 to-secondary/30 blur-2xl" />
          <div className="relative animate-float overflow-hidden rounded-3xl border border-border glass-card">
            <img
              src={heroImg}
              alt="Abstract circuit-board artwork in blue and purple"
              width={1280}
              height={1280}
              className="aspect-square w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/10 to-transparent" />

            <div className="absolute left-4 right-4 top-4 flex items-center justify-between rounded-xl border border-border bg-background/60 px-3 py-2 font-mono text-[10px] backdrop-blur">
              <span className="text-muted-foreground">~/jordany/portfolio</span>
              <span className="flex gap-1">
                <span className="h-2 w-2 rounded-full bg-destructive/70" />
                <span className="h-2 w-2 rounded-full bg-primary/70" />
                <span className="h-2 w-2 rounded-full bg-secondary/70" />
              </span>
            </div>

            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl border border-border bg-background/70 px-4 py-3 backdrop-blur">
              <div className="flex items-center gap-2 font-mono text-xs">
                <Cpu className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">status:</span>
                <span className="text-foreground">building_the_future</span>
              </div>
              <span className="h-2 w-2 animate-pulse rounded-full bg-secondary" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
