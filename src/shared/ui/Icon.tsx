import { faGithub, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-regular-svg-icons";

// Stroke icons drawn on a 24px grid; only the glyphs the site uses (no icon font).
const STROKE = {
  arrowRight: "M5 12h14M13 6l6 6-6 6",
  external: "M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6 6 18",
  chevronRight: "M9 6l6 6-6 6",
  moon: "M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z",
  sun: "M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM20 20l-4-4",
  copy: "M9 9h10v11H9zM5 15V4h10",
} as const;

const FILL = {
  play: "M8 5v14l11-7z",
  pause: "M7 5h4v14H7zM13 5h4v14h-4z",
} as const;

const BRAND = { github: faGithub, linkedin: faLinkedinIn, email: faEnvelope } as const;

export type IconName = keyof typeof STROKE | keyof typeof FILL | keyof typeof BRAND;

export function Icon({ name, className = "size-5" }: { name: IconName; className?: string }) {
  if (name in BRAND) {
    const [width, height, , , path] = BRAND[name as keyof typeof BRAND].icon;
    return (
      <svg className={className} viewBox={`0 0 ${width} ${height}`} aria-hidden="true" focusable="false" fill="currentColor">
        <path d={String(path)} />
      </svg>
    );
  }
  const filled = name in FILL;
  const d = filled ? FILL[name as keyof typeof FILL] : STROKE[name as keyof typeof STROKE];
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      fill={filled ? "currentColor" : "none"}
      stroke={filled ? "none" : "currentColor"}
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={d} />
    </svg>
  );
}
