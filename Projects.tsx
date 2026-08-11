import { ArrowRight, ExternalLink } from "lucide-react";

import { SectionHeading } from "@/components/SectionHeading";
import { projects, type Project } from "@/data/projects";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const Wrapper = project.href ? "a" : "div";
  const Icon = project.icon;

  return (
    <Wrapper
      href={project.href}
      target={project.href ? "_blank" : undefined}
      rel={project.href ? "noopener noreferrer" : undefined}
      style={{ transitionDelay: `${index * 80}ms` }}
      className="reveal group relative overflow-hidden rounded-3xl border border-border glass-card p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/60"
    >
      <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gradient-to-br from-primary/25 to-secondary/25 opacity-40 blur-3xl transition-opacity duration-500 group-hover:opacity-90" />

      <div className="relative">
        <div className="mb-5 flex items-center justify-between">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-primary-foreground shadow-[0_10px_30px_-12px_oklch(0.62_0.22_300/0.7)] transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-110">
            <Icon className="h-5 w-5" />
          </span>

          <div className="flex items-center gap-2 font-mono text-[10px]">
            {project.status && (
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-primary">
                {project.status}
              </span>
            )}
            {project.href ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-secondary/15 px-2 py-0.5 text-secondary">
                <ExternalLink className="h-3 w-3" /> Live
              </span>
            ) : (
              <span className="rounded-full border border-border bg-card/60 px-2 py-0.5 text-muted-foreground">
                Link coming soon
              </span>
            )}
          </div>
        </div>

        <p className="mb-1 font-mono text-xs text-primary">{project.id}</p>
        <h3 className="mb-2 text-xl font-semibold tracking-tight">{project.title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{project.desc}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-border/60 bg-background/40 px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground"
            >
              {tech}
            </li>
          ))}
        </ul>

        {project.href && (
          <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-primary transition-transform duration-300 group-hover:translate-x-1">
            Visit site <ArrowRight className="h-3.5 w-3.5" />
          </div>
        )}
      </div>
    </Wrapper>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative py-28">
      <div className="absolute inset-x-0 top-10 -z-10 mx-auto h-72 max-w-3xl rounded-full bg-primary/10 blur-[120px]" />

      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          tag="// projects"
          title="Selected work"
          desc="A mix of shipped freelance builds and ongoing AI experiments."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
