import type { ReactNode } from "react";

interface WindowProps {
  children: ReactNode;
  caption?: string;
  /** Address shown in the title bar; leave it out for photographs that are not the app itself. */
  address?: string;
  className?: string;
}

// The site's media frame: a desktop window with a title bar, the media and an optional caption strip. Every
// photograph, video and screenshot uses it, so evidence always reads the same way.
export function Window({ children, caption, address, className = "" }: WindowProps) {
  return (
    <figure className={`overflow-hidden rounded-lg border border-line bg-surface shadow-lg ${className}`}>
      <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-line bg-chrome px-3 py-2.5">
        <span className="size-2.5 rounded-full bg-dot-close" />
        <span className="size-2.5 rounded-full bg-dot-min" />
        <span className="size-2.5 rounded-full bg-dot-max" />
        {address && <span className="ml-3 truncate rounded-sm bg-surface px-2.5 py-0.5 font-mono text-xs text-muted">{address}</span>}
      </div>
      {children}
      {caption && <figcaption className="border-t border-line bg-chrome px-4 py-3 text-sm text-muted">{caption}</figcaption>}
    </figure>
  );
}
