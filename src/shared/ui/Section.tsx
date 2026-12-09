import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  title: string;
  lead?: string;
  band?: boolean;
  children: ReactNode;
  className?: string;
}

// One container for every section: title, lead and content share the same left edge.
export function Section({ id, title, lead, band = false, children, className = "" }: SectionProps) {
  const tone = band ? "band bg-band text-band-text" : "";
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`${tone} py-20 md:py-28 ${className}`}>
      <div className="mx-auto w-full max-w-wide px-5 md:px-8">
        <header data-reveal className="max-w-2xl">
          <h2 id={`${id}-title`} className="text-xl font-semibold tracking-tight">
            {title}
          </h2>
          {lead && <p className={`mt-4 text-md ${band ? "text-band-muted" : "text-muted"}`}>{lead}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
