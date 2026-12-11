import { type RefObject, useEffect, useState } from "react";

// The section being read: the last of `ids` whose top has passed 35% of the viewport. Paused while a header link
// is moving the page, so the indicator goes straight to the pressed item instead of visiting every one between.
export function useActiveSection(ids: readonly string[], paused: RefObject<boolean>) {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join(",");

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      if (paused.current) return;
      const line = window.innerHeight * 0.35;
      let current: string | null = null;
      for (const id of key.split(",")) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [key, paused]);

  return [active, setActive] as const;
}
