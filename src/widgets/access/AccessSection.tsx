import { useContent } from "~/shared/content";
import { Icon, type IconName } from "~/shared/ui/Icon";
import { Section } from "~/shared/ui/Section";

// Content order (pt/en): guest, editor, administrator. Each level adds to the one before it.
const LEVEL_ICONS: IconName[] = ["eye", "pen", "shield"];

// The three levels read as a ladder; the protections that enforce them sit beside it on the ink-blue band.
export function AccessSection() {
  const { access } = useContent();
  return (
    <Section id="access" title={access.title} lead={access.lead} className="bg-page-alt">
      <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
        <ol data-stagger className="grid gap-3 lg:col-span-7">
          {access.levels.map((level, index) => (
            <li key={level.name} className="flex gap-4 rounded-lg border border-line bg-surface p-5 md:gap-5 md:p-6">
              <span className="flex flex-col items-center gap-2">
                <Icon name={LEVEL_ICONS[index] ?? "shield"} className="size-5 text-brand-ink" />
                <span className="font-mono text-xs text-muted">{String(index + 1).padStart(2, "0")}</span>
              </span>
              <span>
                <span className="block font-semibold">{level.name}</span>
                <span className="mt-1 block text-sm text-muted">{level.can}</span>
              </span>
            </li>
          ))}
        </ol>
        <div data-reveal className="band rounded-xl bg-band p-6 text-band-text md:p-8 lg:col-span-5">
          <h3 className="flex items-center gap-3 text-lg font-semibold">
            <Icon name="shield" className="size-5 text-band-accent" />
            {access.securityTitle}
          </h3>
          <ul className="mt-6 grid gap-4">
            {access.security.map((item) => (
              <li key={item} className="flex gap-3 border-t border-band-line pt-4 text-sm text-band-muted first:border-t-0 first:pt-0">
                <Icon name="check" className="mt-0.5 size-4.5 shrink-0 text-band-accent" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
