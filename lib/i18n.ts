import type { Locale } from "@/content/site";
import { translations, type TranslationKey } from "@/content/translations";
import { interpolate, type Vars } from "./interpolate";

/**
 * Translator for one language: `const t = getT("de"); t("HERO_TITLE")`.
 *
 * Use it in Server Components only, otherwise every language is sent to the
 * browser. Client Components get just the texts they need through `pick`.
 */
export const getT = (locale: Locale) => (key: TranslationKey, vars?: Vars) =>
  interpolate(translations[key][locale], vars);

export type Translate = ReturnType<typeof getT>;

export type Labels<K extends TranslationKey> = Record<K, string>;

export const pick = <K extends TranslationKey>(t: Translate, keys: readonly K[]) =>
  Object.fromEntries(keys.map((key) => [key, t(key)])) as Labels<K>;

export const bookingFormKeys = [
  "FORM_TITLE",
  "FORM_CHECK_IN",
  "FORM_CHECK_OUT",
  "FORM_GUESTS",
  "FORM_GUESTS_ONE",
  "FORM_GUESTS_MANY",
  "FORM_ASK",
  "FORM_ASK_TAG",
  "FORM_BOOKING",
  "FORM_NOTE",
  "FORM_ERROR_REQUIRED",
  "FORM_ERROR_PAST",
  "FORM_ERROR_ORDER",
  "FORM_MESSAGE",
] as const satisfies TranslationKey[];

export const galleryKeys = [
  "GALLERY_PAGE_TITLE",
  "GALLERY_NOTE",
  "GALLERY_OPEN",
  "GALLERY_PREVIOUS",
  "GALLERY_NEXT",
  "GALLERY_CLOSE",
  "CTA_ALL_PHOTOS",
] as const satisfies TranslationKey[];
