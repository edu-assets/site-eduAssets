// Moves the page to a section of the home page when a header link is pressed, instead of the browser's long smooth
// scroll through every section in between: the ink band drops from the header with the section's step and name, the
// page jumps under it, and the band lifts on the section with its title just below the header. Under
// prefers-reduced-motion it is an instant jump. The address gets the #id and the section's heading takes focus, so
// Back and screen readers behave as with a plain anchor. Two other motions were compared and are kept in
// docs/NAV_MOTIONS.md.

export interface NavTarget {
  /** Section id, or "top" for the top of the page. */
  id: string;
  /** Shown on the curtain: "03" and the section's name. */
  step: string;
  label: string;
}

/** Space between the bottom of the header and the section's title when the page lands. */
const TITLE_GAP = 32;

const root = () => document.documentElement;
const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Where the page lands: the title sits TITLE_GAP below the header, past the section's empty top padding. Measured
// from the section box and its padding, not from the title, whose reveal transform would offset the reading.
function destination(id: string): number | null {
  if (id === "top") return 0;
  const section = document.getElementById(id);
  if (!section) return null;
  const header = document.querySelector<HTMLElement>("[data-site-header]")?.offsetHeight ?? 0;
  const padding = Number.parseFloat(getComputedStyle(section).paddingTop) || 0;
  const top = section.getBoundingClientRect().top + window.scrollY + padding - header - TITLE_GAP;
  return Math.max(0, Math.min(top, root().scrollHeight - window.innerHeight));
}

function jump(top: number): void {
  window.scrollTo({ top, behavior: "instant" });
}

function settle(id: string): void {
  if (id === "top") {
    if (window.location.hash) history.pushState(null, "", window.location.pathname + window.location.search);
    return;
  }
  if (window.location.hash !== `#${id}`) history.pushState(null, "", `#${id}`);
  const heading = document.getElementById(`${id}-title`);
  if (heading) {
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }
}

async function curtain(target: NavTarget): Promise<void> {
  const band = document.getElementById("nav-curtain");
  if (!band) {
    const top = destination(target.id);
    if (top !== null) jump(top);
    return;
  }
  band.querySelector("[data-curtain-step]")!.textContent = target.step;
  band.querySelector("[data-curtain-title]")!.textContent = target.label;
  band.dataset.state = "";
  void band.offsetWidth;
  band.dataset.state = "in";
  await wait(300 + 260);
  // Under the band: hold every reveal hidden so the section's own entrance plays as the band lifts.
  root().setAttribute("data-nav-hold", "");
  const top = destination(target.id);
  if (top !== null) jump(top);
  await wait(60);
  band.dataset.state = "out";
  root().removeAttribute("data-nav-hold");
  await wait(420);
  band.dataset.state = "";
}

let busy = false;

/** Goes to the section; resolves when the motion has finished. A press during a motion is ignored. */
export async function goToSection(target: NavTarget): Promise<void> {
  const top = destination(target.id);
  if (top === null || busy) return;
  busy = true;
  try {
    if (reduced()) jump(top);
    else await curtain(target);
    settle(target.id);
  } finally {
    busy = false;
  }
}

/** A plain left click without modifier keys: the only press the motion takes over. */
export function isPlainClick(event: { button: number; metaKey: boolean; ctrlKey: boolean; shiftKey: boolean; altKey: boolean }): boolean {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}
