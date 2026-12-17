export const locales = ["ro", "en", "hu", "de", "fr"] as const;
export type Locale = (typeof locales)[number];

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** Per language: its own name, date/number format, Open Graph and Booking.com codes. */
export const localeInfo: Record<
  Locale,
  { name: string; format: string; og: string; booking: string }
> = {
  ro: { name: "Română", format: "ro-RO", og: "ro_RO", booking: "ro" },
  en: { name: "English", format: "en-GB", og: "en_GB", booking: "en-gb" },
  hu: { name: "Magyar", format: "hu-HU", og: "hu_HU", booking: "hu" },
  de: { name: "Deutsch", format: "de-DE", og: "de_DE", booking: "de" },
  fr: { name: "Français", format: "fr-FR", og: "fr_FR", booking: "fr" },
};

export const siteUrl = "https://www.the-episode.ro";

/** Sub-pages and their slug in each language. */
export const pages = {
  gallery: {
    ro: "galerie",
    en: "gallery",
    hu: "galeria",
    de: "galerie",
    fr: "galerie",
  },
  location: {
    ro: "locatie",
    en: "location",
    hu: "helyszin",
    de: "lage",
    fr: "emplacement",
  },
  faq: {
    ro: "intrebari-frecvente",
    en: "faq",
    hu: "gyakori-kerdesek",
    de: "haeufige-fragen",
    fr: "questions-frequentes",
  },
} as const satisfies Record<string, Record<Locale, string>>;
export type PageKey = keyof typeof pages;
export const pageKeys = Object.keys(pages) as PageKey[];

export const pagePath = (locale: Locale, page?: PageKey) =>
  page ? `/${locale}/${pages[page][locale]}` : `/${locale}`;

export const pageFromSlug = (locale: Locale, slug: string) =>
  pageKeys.find((key) => pages[key][locale] === slug);

/** The same page in every language, for hreflang. `base` makes URLs absolute. */
export const languageAlternates = (page?: PageKey, base = "") => ({
  ...Object.fromEntries(
    locales.map((locale) => [locale, base + pagePath(locale, page)]),
  ),
  "x-default": base + pagePath("ro", page),
});

export const contact = {
  phone: "+40770660983",
  phoneDisplay: "+40 770 660 983",
  street: "Strada Teodor Mihali 31-35",
  postalCode: "400591",
  city: "Cluj-Napoca",
  latitude: 46.7767707,
  longitude: 23.6211462,
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Strada+Teodor+Mihali+31-35%2C+Cluj-Napoca",
  instagram: "https://www.instagram.com/the.episode.cluj/",
  facebook: "https://www.facebook.com/theepisodepecluj",
  tiktok: "https://www.tiktok.com/@the.episode.cluj",
};

export const whatsappUrl = (message: string) =>
  `https://wa.me/${contact.phone.slice(1)}?text=${encodeURIComponent(message)}`;

export function bookingUrl(
  locale: Locale,
  stay?: { checkIn: string; checkOut: string; guests: number },
) {
  const url = new URL(
    `https://www.booking.com/hotel/ro/the-episode-jacuzzi-penthouse.${localeInfo[locale].booking}.html`,
  );
  if (stay) {
    url.searchParams.set("checkin", stay.checkIn);
    url.searchParams.set("checkout", stay.checkOut);
    url.searchParams.set("group_adults", String(stay.guests));
    url.searchParams.set("no_rooms", "1");
  }
  return url.toString();
}

/**
 * Scores copied by hand from the public Booking.com page.
 * Update every value together with `verifiedOn`, which is shown on the site.
 */
export const bookingRating = {
  verifiedOn: "2026-12-17",
  score: 9.6,
  count: 239,
  categories: {
    staff: 9.8,
    facilities: 9.7,
    comfort: 9.7,
    cleanliness: 9.6,
    value: 9.5,
    location: 9.5,
  },
};

export const formatScore = (locale: Locale, score: number) =>
  score.toLocaleString(localeInfo[locale].format, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });

export const formatDate = (locale: Locale, date: Date, timeZone?: string) =>
  date.toLocaleDateString(localeInfo[locale].format, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone,
  });
