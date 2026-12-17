import { pageKeys, pagePath, type Locale } from "@/content/site";
import { getT } from "@/lib/i18n";

const navKeys = {
  gallery: "NAV_GALLERY",
  location: "NAV_LOCATION",
  faq: "NAV_FAQ",
} as const;

export function navLinks(locale: Locale) {
  const t = getT(locale);
  return pageKeys.map((key) => ({
    href: pagePath(locale, key),
    label: t(navKeys[key]),
  }));
}
