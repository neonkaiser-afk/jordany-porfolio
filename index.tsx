import { createFileRoute } from "@tanstack/react-router";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import { Skills } from "@/components/sections/Skills";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  useRevealOnScroll();

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Services />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
