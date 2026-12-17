import type { MetadataRoute } from "next";
import {
  languageAlternates,
  locales,
  pageKeys,
  pagePath,
  siteUrl,
} from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [undefined, ...pageKeys].flatMap((page) =>
    locales.map((locale) => ({
      url: siteUrl + pagePath(locale, page),
      alternates: { languages: languageAlternates(page, siteUrl) },
    })),
  );
}
