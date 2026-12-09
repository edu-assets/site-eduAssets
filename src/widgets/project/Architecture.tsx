import { Icon, type IconName } from "~/shared/ui/Icon";

interface Item {
  title: string;
  text: string;
}

// The "what was built" list drawn as the running system: browser → API → database, access control inside the
// API, the optional RFID reader feeding it, and delivery underneath. Content order (pt/en): frontend, API,
// database, access, RFID, delivery.
const ICONS: IconName[] = ["code", "server", "database", "shield", "contactless", "cloud"];

function Node({ item, icon, variant = "core" }: { item: Item; icon: IconName; variant?: "core" | "inner" | "optional" }) {
  const look = {
    core: "border-line bg-surface",
    inner: "border-soft-line bg-soft",
    optional: "border-dashed border-line-strong bg-surface",
  }[variant];
  return (
    <div className={`rounded-lg border p-4 ${look}`}>
      <p className="flex items-center gap-2 font-mono text-xs font-medium tracking-label text-brand-ink uppercase">
        <Icon name={icon} className="size-4.5 shrink-0" />
        {item.title}
      </p>
      <p className="mt-2 text-sm">{item.text}</p>
    </div>
  );
}

const Arrow = ({ className = "" }: { className?: string }) => (
  <span aria-hidden="true" className={`hidden items-center justify-center text-line-strong md:flex ${className}`}>
    <Icon name="arrowRight" className="size-4" />
  </span>
);

export function Architecture({ title, scope, className = "" }: { title: string; scope: Item[]; className?: string }) {
  const [frontend, api, database, access, rfid, delivery] = scope;
  if (!frontend || !api || !database || !access || !rfid || !delivery) return null;
  return (
    <div className={className}>
      <h4 className="font-mono text-xs font-medium tracking-label text-muted uppercase">{title}</h4>
      <div data-stagger className="arch-grid mt-5 gap-y-3">
        <div className="md:col-start-1 md:row-start-1"><Node item={frontend} icon={ICONS[0]!} /></div>
        <Arrow className="md:col-start-2 md:row-start-1" />
        <div className="md:col-start-3 md:row-start-1"><Node item={api} icon={ICONS[1]!} /></div>
        <Arrow className="md:col-start-4 md:row-start-1" />
        <div className="md:col-start-5 md:row-start-1"><Node item={database} icon={ICONS[2]!} /></div>
        <span aria-hidden="true" className="hidden justify-center md:col-start-3 md:row-start-2 md:flex">
          <span className="h-full w-px bg-line-strong" />
        </span>
        <div className="md:col-start-1 md:row-start-3"><Node item={rfid} icon={ICONS[4]!} variant="optional" /></div>
        <Arrow className="md:col-start-2 md:row-start-3" />
        <div className="md:col-start-3 md:row-start-3"><Node item={access} icon={ICONS[3]!} variant="inner" /></div>
      </div>
      <p data-reveal className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-dashed border-line-strong pt-4 text-sm">
        <span className="flex items-center gap-2 font-mono text-xs font-medium tracking-label text-brand-ink uppercase">
          <Icon name={ICONS[5]!} className="size-4.5" />
          {delivery.title}
        </span>
        <span className="text-muted">{delivery.text}</span>
      </p>
    </div>
  );
}
