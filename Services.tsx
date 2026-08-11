import { SectionHeading } from "@/components/SectionHeading";
import { services } from "@/data/services";

export function Services() {
  return (
    <section id="services" className="relative py-24">
      <div className="absolute inset-x-0 top-20 -z-10 mx-auto h-72 max-w-3xl rounded-full bg-primary/10 blur-[100px]" />

      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          tag="// services"
          title="What I build for clients"
          desc="Freelance web development with a modern, AI-first approach."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <article
              key={service.title}
              style={{ transitionDelay: `${i * 70}ms` }}
              className="reveal group relative overflow-hidden rounded-2xl border border-border glass-card p-6 transition-all duration-500 hover:-translate-y-1 hover:border-primary/50"
            >
              <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 blur-3xl" />
              <div className="relative">
                <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-primary to-secondary text-primary-foreground">
                  <service.icon className="h-5 w-5" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{service.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{service.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
