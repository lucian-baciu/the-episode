"use client";

import { Menu } from "@base-ui/react/menu";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check, ChevronDown } from "lucide-react";
import {
  localeCookie,
  localeInfo,
  locales,
  pageFromSlug,
  pagePath,
  type Locale,
} from "@/content/site";
import { track } from "@/lib/analytics";
import { Flag } from "./flag";

/** Remembers the choice for a year, so "/" opens in it next time. */
function rememberLocale(locale: Locale) {
  document.cookie = `${localeCookie}=${locale}; path=/; max-age=31536000; samesite=lax`;
  track("language_change", { language: locale });
}

/** Opens the same page in another language. */
export function LanguageSwitch({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  const slug = usePathname().split("/")[2];
  const page = slug ? pageFromSlug(locale, slug) : undefined;

  return (
    <Menu.Root modal={false}>
      <Menu.Trigger
        aria-label={`${label}: ${localeInfo[locale].name}`}
        className="group flex h-11 cursor-pointer items-center gap-2 rounded-lg px-2.5 font-medium hover:bg-white/10 data-popup-open:bg-white/10"
      >
        <Flag locale={locale} />
        {locale.toUpperCase()}
        <ChevronDown
          aria-hidden
          className="size-4 transition-transform group-data-popup-open:rotate-180 motion-reduce:transition-none"
        />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner align="end" sideOffset={8} className="z-50">
          <Menu.Popup className="min-w-48 rounded-xl bg-white p-1.5 text-foreground shadow-xl outline-none">
            {locales.map((option) => {
              const current = option === locale;
              return (
                <Menu.LinkItem
                  key={option}
                  closeOnClick
                  render={
                    <Link
                      href={pagePath(option, page)}
                      hrefLang={option}
                      lang={option}
                      onClick={() => rememberLocale(option)}
                    />
                  }
                  aria-current={current ? "true" : undefined}
                  className="flex min-h-11 items-center gap-3 rounded-lg px-3 text-base outline-none aria-[current]:font-semibold data-highlighted:bg-muted"
                >
                  <Flag locale={option} />
                  {localeInfo[option].name}
                  {current && (
                    <Check aria-hidden className="ml-auto size-5 text-primary" />
                  )}
                </Menu.LinkItem>
              );
            })}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
