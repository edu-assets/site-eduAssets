import { type MouseEvent, useEffect, useLayoutEffect, useRef, useState } from "react";
import { LanguageSwitch } from "~/features/language-switch/LanguageSwitch";
import { NavCurtain } from "~/features/section-nav/NavCurtain";
import { goToSection, isPlainClick } from "~/features/section-nav/sectionNav";
import { useActiveSection } from "~/features/section-nav/useActiveSection";
import { ThemeToggle } from "~/features/theme-toggle/ThemeToggle";
import { pagePath } from "~/shared/config/pages";
import { APP_URL } from "~/shared/config/site";
import { useContent } from "~/shared/content";
import { useLocale } from "~/shared/i18n/locale";
import { ui } from "~/shared/i18n/ui";
import { lockScroll, unlockScroll } from "~/shared/lib/scrollLock";
import { ButtonLink } from "~/shared/ui/Button";
import { Icon } from "~/shared/ui/Icon";
import { NavIcon } from "~/shared/ui/NavIcon";

const CONTROL = "text-muted hover:bg-soft hover:text-ink";

export function SiteHeader() {
  const locale = useLocale();
  const c = useContent();
  const t = ui[locale];
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const home = pagePath("home", locale);
  const onHome =
    typeof window === "undefined" || window.location.pathname === home;
  const anchor = (id: string) => (onHome ? `#${id}` : `${home}#${id}`);
  const nav = [
    { id: "project", label: c.nav.project },
    { id: "flow", label: c.nav.flow },
    { id: "features", label: c.nav.features },
    { id: "access", label: c.nav.access },
    { id: "docs", label: c.nav.docs },
  ];
  const ids = nav.map((item) => item.id);
  const moving = useRef(false);
  const [active, setActive] = useActiveSection(ids, moving);
  const list = useRef<HTMLUListElement>(null);
  const indicator = useRef<HTMLSpanElement>(null);

  // The 2px brand line under the current item slides from item to item.
  useLayoutEffect(() => {
    const place = () => {
      const link = active ? list.current?.querySelector<HTMLElement>(`a[data-id="${active}"]`) : null;
      const line = indicator.current;
      if (!line) return;
      line.style.opacity = link ? "1" : "0";
      if (link) {
        line.style.transform = `translateX(${link.offsetLeft}px)`;
        line.style.width = `${link.offsetWidth}px`;
      }
    };
    place();
    window.addEventListener("resize", place);
    document.fonts?.ready.then(place);
    return () => window.removeEventListener("resize", place);
  }, [active, locale]);

  const go = (event: MouseEvent, id: string, fromMenu = false) => {
    if (!onHome || !isPlainClick(event)) return;
    event.preventDefault();
    const index = ids.indexOf(id);
    const target = {
      id,
      step: index >= 0 ? String(index + 1).padStart(2, "0") : "00",
      label: index >= 0 ? nav[index]!.label : "eduAssets",
    };
    moving.current = true;
    setActive(index >= 0 ? id : null);
    const run = () =>
      goToSection(target).finally(() => {
        moving.current = false;
      });
    if (fromMenu) {
      setOpen(false);
      requestAnimationFrame(() => requestAnimationFrame(run));
    } else run();
  };

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;
    lockScroll();
    panel.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onWide = () => {
      if (window.matchMedia("(min-width: 1200px)").matches) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onWide);
    return () => {
      unlockScroll();
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onWide);
      menuButton.current?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
      <header
        data-site-header
        data-scrolled={scrolled || open || undefined}
        className="sticky top-0 z-(--z-header) h-(--header-h) border-b border-transparent bg-page transition-colors duration-400 ease-soft data-scrolled:border-line data-scrolled:bg-header data-scrolled:backdrop-blur-md"
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:rounded-md focus:bg-surface focus:px-3 focus:py-2"
        >
          {t.skip}
        </a>
        <div className="mx-auto flex h-full w-full max-w-wide items-center gap-8 px-5 md:px-8">
          <a href={home} aria-label={t.home} className="shrink-0" onClick={(event) => go(event, "top")}>
            <NavIcon />
          </a>
          <nav aria-label={t.mainNav} className="hidden lg:block">
            <ul ref={list} className="relative flex items-center gap-7 text-sm">
              {nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={anchor(item.id)}
                    data-id={item.id}
                    aria-current={active === item.id ? "location" : undefined}
                    data-current={active === item.id || undefined}
                    onClick={(event) => go(event, item.id)}
                    className="text-muted transition-colors duration-400 ease-soft hover:text-ink data-current:text-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <span
                aria-hidden="true"
                ref={indicator}
                className="nav-indicator"
              />
            </ul>
          </nav>
          <div className="ml-auto flex items-center gap-1">
            <span className="mr-2 hidden sm:inline-flex">
              <LanguageSwitch />
            </span>
            <ThemeToggle className={`size-10 ${CONTROL}`} />
            <span className="ml-3 hidden sm:inline-flex">
              <ButtonLink href={APP_URL} size="sm" external>
                {c.hero.primary}
              </ButtonLink>
            </span>
            <button
              ref={menuButton}
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.closeMenu : t.openMenu}
              onClick={() => setOpen((value) => !value)}
              className={`ml-1 inline-flex size-10 items-center justify-center rounded-md lg:hidden ${CONTROL}`}
            >
              <Icon name={open ? "close" : "menu"} className="size-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Outside the header on purpose: the header's backdrop-filter would become the containing block of this
        fixed panel and squeeze it to the header's height. */}
      {open && (
        <div
          ref={panel}
          id="mobile-menu"
          className="band fixed inset-x-0 top-(--header-h) bottom-0 z-(--z-menu) overflow-y-auto bg-band px-5 pt-6 pb-10 text-band-text lg:hidden"
        >
          <nav aria-label={t.mainNav}>
            <ul className="divide-y divide-band-line border-y border-band-line">
              {nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={anchor(item.id)}
                    onClick={(event) => {
                      if (onHome && isPlainClick(event)) go(event, item.id, true);
                      else setOpen(false);
                    }}
                    className="flex items-center justify-between py-4 text-lg font-semibold"
                  >
                    {item.label}
                    <Icon
                      name="chevronRight"
                      className="size-5 text-band-accent"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-8 flex items-center justify-between">
            <LanguageSwitch size="lg" />
            <ThemeToggle className="size-11 border border-band-line text-band-text" />
          </div>
          <ButtonLink
            href={APP_URL}
            external
            trailing="arrowRight"
            className="mt-8 w-full"
          >
            {c.hero.primary}
          </ButtonLink>
        </div>
      )}
      {/* Always rendered: the prerender cannot tell the home page apart (no window), so a condition here would
        not hydrate. The band stays hidden and inert off the home page. */}
      <NavCurtain />
    </>
  );
}
