import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cx } from "@/lib/cx";

type Variant = "primary" | "secondary" | "ghost";
type Tone = "dark" | "light";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-[0.95rem] font-medium leading-none transition-[background-color,color,border-color,transform] duration-200 active:translate-y-px";

const styles: Record<Tone, Record<Variant, string>> = {
  // On navy backgrounds
  dark: {
    primary: "bg-ice text-navy-deep hover:bg-white",
    secondary: "border border-ice/35 text-white hover:border-ice hover:bg-white/5",
    ghost: "text-ice hover:text-white underline-offset-4 hover:underline",
  },
  // On light backgrounds
  light: {
    primary: "bg-navy text-white hover:bg-navy-deep",
    secondary: "border border-navy/25 text-navy hover:border-navy hover:bg-white",
    ghost: "text-navy underline-offset-4 hover:underline",
  },
};

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  tone?: Tone;
  icon?: ReactNode;
};

export function ButtonLink({ variant = "primary", tone = "light", icon, className, children, ...rest }: Props) {
  return (
    <a className={cx(base, styles[tone][variant], className)} {...rest}>
      {icon}
      {children}
    </a>
  );
}
