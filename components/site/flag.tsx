import type { ReactNode } from "react";
import type { Locale } from "@/content/site";
import { cn } from "@/lib/utils";

const vertical = (a: string, b: string, c: string) => (
  <>
    <path fill={a} d="M0 0h10v20H0z" />
    <path fill={b} d="M10 0h10v20H10z" />
    <path fill={c} d="M20 0h10v20H20z" />
  </>
);

const horizontal = (a: string, b: string, c: string) => (
  <>
    <path fill={a} d="M0 0h30v7H0z" />
    <path fill={b} d="M0 6.67h30v6.67H0z" />
    <path fill={c} d="M0 13.33h30V20H0z" />
  </>
);

const flags: Record<Locale, ReactNode> = {
  ro: vertical("#002b7f", "#fcd116", "#ce1126"),
  en: (
    <>
      <path fill="#012169" d="M0 0h30v20H0z" />
      <path stroke="#fff" strokeWidth="4" d="m0 0 30 20M30 0 0 20" />
      <path stroke="#c8102e" strokeWidth="1.5" d="m0 0 30 20M30 0 0 20" />
      <path stroke="#fff" strokeWidth="6.5" d="M15 0v20M0 10h30" />
      <path stroke="#c8102e" strokeWidth="4" d="M15 0v20M0 10h30" />
    </>
  ),
  hu: horizontal("#ce2939", "#fff", "#477050"),
  de: horizontal("#000", "#d00", "#ffce00"),
  fr: vertical("#002395", "#fff", "#ed2939"),
};

/** Decorative: always show the language name or code next to it. */
export function Flag({
  locale,
  className,
}: {
  locale: Locale;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "relative block h-4 w-6 shrink-0 overflow-hidden rounded-[3px] after:absolute after:inset-0 after:rounded-[3px] after:ring-1 after:ring-black/15 after:ring-inset",
        className,
      )}
    >
      <svg viewBox="0 0 30 20" className="block size-full">
        {flags[locale]}
      </svg>
    </span>
  );
}
