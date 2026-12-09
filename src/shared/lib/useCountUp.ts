import { useEffect, useState } from "react";
import { useReducedMotion } from "./useReducedMotion";

const ease = (t: number) => 1 - (1 - t) ** 3;

// Counts a display value such as "+1.971" or "1,971+" up from zero, keeping its prefix, suffix and the
// locale's grouping. The prerendered HTML holds the final value, so without JS or with reduced motion
// nothing moves.
export function useCountUp(value: string, locale: string, delay = 0, duration = 1600): string {
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const match = /^(\D*)([\d.,]+)(\D*)$/.exec(value);
    // Hydrating late would show the final number and then restart it from zero: keep it still instead.
    if (reduced || !match || performance.now() > 1500) {
      setShown(value);
      return;
    }
    const [, prefix, digits, suffix] = match;
    const target = Number(digits!.replace(/\D/g, ""));
    const format = new Intl.NumberFormat(locale);
    let frame = 0;
    let start = 0;
    const tick = (now: number) => {
      if (!start) start = now + delay;
      const progress = Math.min(Math.max((now - start) / duration, 0), 1);
      setShown(`${prefix}${format.format(Math.round(target * ease(progress)))}${suffix}`);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, locale, delay, duration, reduced]);

  return shown;
}
