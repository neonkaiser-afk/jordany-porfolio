import { useEffect } from "react";

/**
 * Fades elements in as they scroll into view.
 *
 * Add `className="reveal"` to anything that should animate; the observer adds
 * `.in-view` once and then stops watching that element. The actual transition
 * lives in styles.css so it can be disabled under prefers-reduced-motion.
 */
export function useRevealOnScroll() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".reveal");
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}
