import { pagePath, type Locale } from "@/content/site";
import { getT } from "@/lib/i18n";

export function navLinks(locale: Locale) {
  const t = getT(locale);
  return [
    // Photos and questions are homepage sections, the location its own page.
    { href: `${pagePath(locale)}#galerie`, label: t("NAV_GALLERY") },
    { href: pagePath(locale, "location"), label: t("NAV_LOCATION") },
    { href: `${pagePath(locale)}#intrebari`, label: t("NAV_FAQ") },
  ];
}
