import type { Metadata } from "next";
import {
  languageAlternates,
  localeInfo,
  pagePath,
  type Locale,
  type PageKey,
} from "@/content/site";
import { getT } from "./i18n";

const metaKeys = {
  home: ["META_HOME_TITLE", "META_HOME_DESCRIPTION"],
  gallery: ["META_GALLERY_TITLE", "META_GALLERY_DESCRIPTION"],
  location: ["META_LOCATION_TITLE", "META_LOCATION_DESCRIPTION"],
  faq: ["META_FAQ_TITLE", "META_FAQ_DESCRIPTION"],
} as const;

export function pageMetadata(locale: Locale, page?: PageKey): Metadata {
  const t = getT(locale);
  const [titleKey, descriptionKey] = metaKeys[page ?? "home"];
  const title = t(titleKey);
  const description = t(descriptionKey);
  return {
    title,
    description,
    alternates: {
      canonical: pagePath(locale, page),
      languages: languageAlternates(page),
    },
    openGraph: {
      title,
      description,
      url: pagePath(locale, page),
      siteName: "The Episode",
      type: "website",
      locale: localeInfo[locale].og,
      images: [{ url: "/images/og.jpg", width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image" },
  };
}
