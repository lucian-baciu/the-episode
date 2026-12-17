"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export function MobileMenu({
  openLabel,
  closeLabel,
  links,
}: {
  openLabel: string;
  closeLabel: string;
  links: { href: string; label: string }[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="md:hidden"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? closeLabel : openLabel}
        onClick={() => setOpen(!open)}
        className="-mr-2 grid size-11 place-items-center"
      >
        {open ? <X aria-hidden /> : <Menu aria-hidden />}
      </button>
      <nav
        id="mobile-menu"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) setOpen(false);
        }}
        className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col gap-1 border-t border-white/15 bg-night px-5 py-4 text-lg`}
      >
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="py-2 font-medium">
            {link.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
