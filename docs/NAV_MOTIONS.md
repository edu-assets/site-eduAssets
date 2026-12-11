# Header-link motions kept for later

The header links move the page with the **curtain** (`src/features/section-nav/sectionNav.ts`): the ink band drops
from the header with the section's step and name, the page jumps under it, and the band lifts. Two other motions were
built and compared in a preview on 2026-12-11 and not chosen. They are kept here, complete, so either can come back
as a drop-in for `curtain()`. Both reuse the helpers already in `sectionNav.ts` (`root`, `wait`, `jump`, `destination`)
and keep the same rules: instant jump under `prefers-reduced-motion`, `#id` in the address, focus on the heading.

## 1. Scene change (View Transition)

The current view lifts away (0.22 s), then the section rises in place (0.5 s) and its title follows a beat later.
Header, consent bar and anything else fixed get their own `view-transition-name` so they hold still. Browsers
without `document.startViewTransition` fall back to the glide below. Total about 0.9 s.

```ts
// Reveal blocks already in view at once (no fade-up), so the View Transition snapshot shows them settled.
function showInView(): void {
  for (const block of document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-shown]), [data-stagger]:not([data-shown])")) {
    const box = block.getBoundingClientRect();
    if (box.top < window.innerHeight && box.bottom > 0) block.setAttribute("data-shown", "");
  }
}

async function scene(id: string, top: number): Promise<void> {
  if (typeof document.startViewTransition !== "function") return arrive(top);
  const title = document.getElementById(id)?.querySelector<HTMLElement>(":scope > div > header");
  root().setAttribute("data-nav-motion", "scene");
  const transition = document.startViewTransition(() => {
    root().setAttribute("data-nav-instant", "");
    jump(top);
    showInView();
    if (title) title.style.viewTransitionName = "nav-title";
  });
  try {
    await transition.finished;
  } finally {
    root().removeAttribute("data-nav-motion");
    root().removeAttribute("data-nav-instant");
    if (title) title.style.viewTransitionName = "";
  }
}
```

```css
@layer components {
  html[data-nav-motion] [data-site-header] { view-transition-name: site-header; }
  html[data-nav-motion] [aria-labelledby="consent-title"] { view-transition-name: consent-bar; }

  html[data-nav-instant] [data-reveal],
  html[data-nav-instant] [data-stagger] > * {
    transition: none;
  }
}

html[data-nav-motion="scene"]::view-transition-old(root) {
  animation: nav-scene-out 0.22s cubic-bezier(0.4, 0, 1, 1) both;
}

/* The new view starts once the old one is gone: one scene at a time, never a double exposure. */
html[data-nav-motion="scene"]::view-transition-new(root) {
  animation: nav-scene-in 0.5s var(--ease-soft) 0.2s both;
}

html[data-nav-motion="scene"]::view-transition-new(nav-title) {
  animation: nav-title-in 0.6s var(--ease-soft) 0.3s both;
}

@keyframes nav-scene-out { to { opacity: 0; transform: translateY(-2.5%); } }
@keyframes nav-scene-in { from { opacity: 0; transform: translateY(3%); } }
@keyframes nav-title-in { from { opacity: 0; transform: translateY(1.25rem); } }
```

## 2. Short arrival (dip, jump, glide)

The content dips out (0.11 s), the page jumps to 60% of a screen before the section and glides the last stretch in
0.7 s on the site's ease-soft curve, whatever the distance. A wheel, touch or key from the visitor stops the glide
where it is.

```ts
// Scroll to `to` over `ms` with the site's ease-soft curve (close to an ease-out quint).
function glide(to: number, ms: number): Promise<void> {
  return new Promise((resolve) => {
    const from = window.scrollY;
    const distance = to - from;
    const start = performance.now();
    let stopped = false;
    const stop = () => {
      stopped = true;
    };
    const events = ["wheel", "touchstart", "keydown"] as const;
    events.forEach((name) => window.addEventListener(name, stop, { passive: true, once: true }));
    const done = () => {
      events.forEach((name) => window.removeEventListener(name, stop));
      resolve();
    };
    const step = (now: number) => {
      if (stopped) return done();
      const progress = Math.min(1, (now - start) / ms);
      jump(from + distance * (1 - (1 - progress) ** 5));
      if (progress < 1) requestAnimationFrame(step);
      else done();
    };
    requestAnimationFrame(step);
  });
}

async function arrive(top: number): Promise<void> {
  const distance = top - window.scrollY;
  const reach = window.innerHeight * 0.6;
  if (Math.abs(distance) > reach) {
    root().setAttribute("data-nav-dip", "");
    await wait(110);
    jump(top - Math.sign(distance) * reach);
    root().removeAttribute("data-nav-dip");
  }
  await glide(top, 700);
}
```

```css
@layer components {
  #main {
    transition: opacity 0.28s var(--ease-soft);
  }

  html[data-nav-dip] #main {
    opacity: 0;
    transition: opacity 0.11s cubic-bezier(0.4, 0, 1, 1);
  }
}
```

Note for both: screenshots taken while a script scrolls the page can show the sticky header a few pixels off; sampling
`getBoundingClientRect().top` of the header every frame showed 0 throughout, so that is a capture artifact.
