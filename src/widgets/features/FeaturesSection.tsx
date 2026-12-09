import { useId, useRef, useState, type KeyboardEvent } from "react";
import controle from "~/shared/assets/screenshots/controle.webp";
import controleLight from "~/shared/assets/screenshots/controle-light.webp";
import dashboard from "~/shared/assets/screenshots/dashboard.webp";
import dashboardLight from "~/shared/assets/screenshots/dashboard-light.webp";
import emprestimos from "~/shared/assets/screenshots/emprestimos.webp";
import emprestimosLight from "~/shared/assets/screenshots/emprestimos-light.webp";
import { useContent } from "~/shared/content";
import { Icon, type IconName } from "~/shared/ui/Icon";
import { Section } from "~/shared/ui/Section";
import { Window } from "~/shared/ui/Window";

// Screenshots by content key, with their intrinsic size so the frame is reserved before they load. The app is
// captured in dark; the light files are derived from them by scripts/light-screenshots.py, and each theme shows its own.
const SHOTS: Record<string, { dark: string; light: string; width: number; height: number }> = {
  emprestimos: { dark: emprestimos, light: emprestimosLight, width: 1344, height: 629 },
  dashboard: { dark: dashboard, light: dashboardLight, width: 1107, height: 644 },
  controle: { dark: controle, light: controleLight, width: 1352, height: 690 },
};

// Content order (pt/en): Guest Mode, backend permissions, consistent stock, optional RFID, export, two languages.
const CAPABILITY_ICONS: IconName[] = ["eye", "shield", "box", "contactless", "download", "globe"];

// One panel at a time, shown wide enough to read: tabs switch between the three panels, and the capabilities
// that cut across them close the section.
export function FeaturesSection() {
  const { features, differentials } = useContent();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  const onKeyDown = (event: KeyboardEvent) => {
    const last = features.rows.length - 1;
    const next = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const index = next > last ? 0 : next < 0 ? last : next;
    setActive(index);
    tabs.current[index]?.focus();
  };

  return (
    <Section id="features" title={features.title}>
      <div data-reveal role="tablist" aria-label={features.title} onKeyDown={onKeyDown} className="mt-10 flex gap-1 overflow-x-auto border-b border-line">
        {features.rows.map((row, index) => (
          <button
            key={row.title}
            ref={(element) => {
              tabs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-selected={active === index}
            aria-controls={`${id}-panel-${index}`}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            className="-mb-px shrink-0 border-b-2 border-transparent px-4 py-3 text-sm font-semibold whitespace-nowrap text-muted transition-colors duration-400 ease-soft hover:text-ink aria-selected:border-brand aria-selected:text-ink"
          >
            {row.title}
          </button>
        ))}
      </div>

      {features.rows.map((row, index) => {
        const shot = SHOTS[row.shot.key];
        return (
          <div
            key={row.title}
            role="tabpanel"
            id={`${id}-panel-${index}`}
            aria-labelledby={`${id}-tab-${index}`}
            hidden={active !== index}
            className="pt-8"
          >
            <div className="grid gap-6 md:grid-cols-2 md:gap-12">
              <p className="text-md text-muted">{row.text}</p>
              <ul className="grid gap-2.5 text-sm">
                {row.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <Icon name="check" className="mt-0.5 size-4.5 shrink-0 text-brand-ink" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            {shot && (
              <Window address="app.eduassets.tech" caption={row.shot.caption} className="mt-8">
                <img src={shot.light} width={shot.width} height={shot.height} alt={row.shot.alt} loading="lazy" decoding="async" className="block h-auto w-full dark:hidden" />
                <img src={shot.dark} width={shot.width} height={shot.height} alt={row.shot.alt} loading="lazy" decoding="async" className="hidden h-auto w-full dark:block" />
              </Window>
            )}
          </div>
        );
      })}

      <div className="mt-20 border-t border-line pt-10 md:mt-28">
        <h3 className="text-lg font-semibold">{differentials.title}</h3>
        <p className="mt-3 max-w-measure text-md text-muted">{differentials.lead}</p>
        <ul data-stagger className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {differentials.items.map((item, index) => (
            <li key={item.title}>
              <p className="flex items-center gap-3 font-semibold">
                <Icon name={CAPABILITY_ICONS[index] ?? "check"} className="size-5 shrink-0 text-brand-ink" />
                {item.title}
              </p>
              <p className="mt-2 pl-8 text-sm text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
