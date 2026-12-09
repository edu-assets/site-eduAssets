import { useEffect } from "react";

const SELECTOR = "[data-reveal], [data-stagger]";

// One observer for the whole page: every [data-reveal] block (and every child of a [data-stagger] list) fades up
// the first time it enters the viewport. CSS does the motion (transform and opacity only) and skips it entirely
// under prefers-reduced-motion; this only flips data-shown.
export function useReveal(): void {
  useEffect(() => {
    const root = document.documentElement;
    const targets = document.querySelectorAll<HTMLElement>(SELECTOR);
    const show = (element: Element) => element.setAttribute("data-shown", "");
    if (!("IntersectionObserver" in window)) {
      targets.forEach(show);
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            show(entry.target);
            observer.unobserve(entry.target);
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
      );
      targets.forEach((target) => observer.observe(target));
      root.setAttribute("data-reveal-ready", "");
      return () => observer.disconnect();
    }
    root.setAttribute("data-reveal-ready", "");
  }, []);
}
