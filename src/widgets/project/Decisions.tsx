import { Icon, type IconName } from "~/shared/ui/Icon";

// Content order (pt/en): database on Neon, frontend apart from the API, Guest Mode, optional RFID.
const ICONS: IconName[] = ["database", "split", "eye", "contactless"];

export function Decisions({ title, decisions }: { title: string; decisions: { title: string; text: string }[] }) {
  return (
    <div className="mt-20 border-t border-line pt-10 md:mt-28">
      <h3 className="text-lg font-semibold">{title}</h3>
      <div data-stagger className="mt-6 grid gap-4 md:grid-cols-2">
        {decisions.map((decision, index) => (
          <article key={decision.title} className="rounded-lg border border-line p-5 md:p-6">
            <h4 className="flex items-start gap-3 font-semibold">
              <Icon name={ICONS[index] ?? "code"} className="mt-0.5 size-5 shrink-0 text-brand-ink" />
              {decision.title}
            </h4>
            <p className="mt-2 pl-8 text-sm text-muted">{decision.text}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
