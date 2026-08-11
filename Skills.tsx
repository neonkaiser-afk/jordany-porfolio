import { SectionHeading } from "@/components/SectionHeading";
import { skills } from "@/data/skills";

export function Skills() {
  return (
    <section id="skills" className="relative py-24">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          tag="// skills"
          title="Tools & technologies"
          desc="The stack I use to build and ship."
        />

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {skills.map((skill, i) => (
            <li
              key={skill.name}
              style={{ transitionDelay: `${i * 60}ms` }}
              className="reveal group flex items-center gap-3 rounded-xl border border-border glass-card p-4 transition-all duration-500 hover:-translate-y-0.5 hover:border-primary/60"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 text-primary transition-transform duration-300 group-hover:scale-110">
                <skill.icon className="h-4 w-4" />
              </span>
              <span className="truncate text-sm font-medium">{skill.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
