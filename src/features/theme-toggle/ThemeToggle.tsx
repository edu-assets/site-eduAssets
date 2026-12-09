import { useEffect } from "react";
import { useLocale } from "~/shared/i18n/locale";
import { ui } from "~/shared/i18n/ui";
import { Icon } from "~/shared/ui/Icon";

const KEY = "eduassets-theme";
type Theme = "light" | "dark";

const current = (): Theme => (document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light");

function saved(): Theme | null {
  try {
    const value = localStorage.getItem(KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function apply(theme: Theme): void {
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  root.dispatchEvent(new Event("themechange"));
}

// The pre-paint script (public/theme-init.js) sets data-theme before React; this button only flips it. Both icons
// are rendered and CSS shows the right one, so the prerendered HTML is correct for either theme.
export function ThemeToggle({ className = "" }: { className?: string }) {
  const t = ui[useLocale()];

  useEffect(() => {
    // Without an explicit choice, follow the operating system live.
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const follow = (event: MediaQueryListEvent) => {
      if (!saved()) apply(event.matches ? "dark" : "light");
    };
    media.addEventListener("change", follow);
    return () => media.removeEventListener("change", follow);
  }, []);

  const toggle = () => {
    const next: Theme = current() === "dark" ? "light" : "dark";
    apply(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* storage blocked: the choice lasts for this page view */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className={`inline-flex size-10 items-center justify-center rounded-md transition-colors duration-400 ease-soft ${className}`}
      title={`${t.toDark} / ${t.toLight}`}
    >
      <span className="sr-only theme-icon-moon">{t.toDark}</span>
      <span className="sr-only theme-icon-sun">{t.toLight}</span>
      <Icon name="moon" className="theme-icon-moon size-5" />
      <Icon name="sun" className="theme-icon-sun size-5" />
    </button>
  );
}
