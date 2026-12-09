import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

type Variant = "primary" | "secondary" | "on-band";
type Size = "md" | "sm";

const BASE =
  "group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-semibold " +
  "transition duration-400 ease-soft active:translate-y-px";
const SIZES: Record<Size, string> = { md: "h-11 px-5 text-sm", sm: "h-9 px-4 text-sm" };
const VARIANTS: Record<Variant, string> = {
  primary: "bg-brand text-on-brand hover:bg-brand-hover",
  secondary: "border border-line-strong text-ink hover:border-ink",
  "on-band": "border border-band-line text-band-text hover:border-band-text",
};

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  icon?: IconName;
  trailing?: IconName;
  external?: boolean;
  className?: string;
}

export function ButtonLink({ href, children, variant = "primary", size = "md", icon, trailing, external, className = "" }: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={`${BASE} ${SIZES[size]} ${VARIANTS[variant]} ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {icon && <Icon name={icon} className="size-4.5" />}
      {children}
      {trailing && (
        <Icon name={trailing} className="size-4 transition-transform duration-400 ease-soft group-hover:translate-x-0.5" />
      )}
    </a>
  );
}
