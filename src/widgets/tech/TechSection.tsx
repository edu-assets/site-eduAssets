import { useContent } from "~/shared/content";
import { Icon, type IconName } from "~/shared/ui/Icon";
import { Section } from "~/shared/ui/Section";

// Content icons that are not brand marks.
const PLAIN: Record<string, IconName> = { code: "code", contactless: "contactless", cloud: "cloud" };

// The stack as a register: one row per area, its tools in a line with their own brand colors (tech-logos.css,
// the only raw colors outside the tokens). Brand marks come from the Simple Icons sprite in public/.
export function TechSection() {
  const { tech } = useContent();
  return (
    <Section id="tech" title={tech.title} band>
      <dl data-stagger className="mt-10 border-b border-band-line">
        {tech.groups.map((group) => (
          <div key={group.area} className="grid gap-3 border-t border-band-line py-5 md:grid-cols-12 md:items-center md:gap-8">
            <dt className="font-mono text-xs tracking-label text-band-muted uppercase md:col-span-3">{group.area}</dt>
            <dd className="md:col-span-9">
              <ul className="flex flex-wrap gap-x-7 gap-y-3">
                {group.items.map((item) => (
                  <li key={item.name} className="flex items-center gap-2.5 text-sm font-medium">
                    {item.brand ? (
                      <svg className={`tech-stack__logo--${item.brand} size-5 shrink-0`} viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor">
                        <use href={`/tech-icons.svg#${item.brand}`} />
                      </svg>
                    ) : (
                      <Icon name={PLAIN[item.icon ?? ""] ?? "code"} className="size-5 shrink-0 text-band-accent" />
                    )}
                    {item.name}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
