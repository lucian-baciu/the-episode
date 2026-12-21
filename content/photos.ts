/**
 * All property photos, in gallery order.
 *
 * The two penthouses are deliberately presented as one offer: do not label or
 * group photos by apartment.
 */

import type { TranslationKey } from "./translations";

export type Photo = {
  src: string;
  width: number;
  height: number;
  /** Translation key of the description. */
  alt: TranslationKey;
};

const photo = (
  src: string,
  alt: TranslationKey,
  width = 2400,
  height = 1600,
): Photo => ({ src, width, height, alt });

/**
 * The old site's hero image, now in the jacuzzi section. Already darkened, so
 * it is kept out of the gallery.
 */
export const jacuzziSectionPhoto = photo(
  "/images/hero-section.jpg",
  "PHOTO_HERO",
  2500,
  1666,
);

/**
 * Homepage background, darkened in the page by an adjustable black overlay
 * (`heroShade` in app/[locale]/page.tsx).
 */
export const heroBackground = photo(
  "/images/jacuzzi-steam.jpg",
  "PHOTO_JACUZZI_STEAM",
  1671,
  941,
);

export const photos = {
  hero: photo("/images/jacuzzi-sunset.jpg", "PHOTO_HERO"),
  jacuzziDusk: photo("/images/jacuzzi-dusk.jpg", "PHOTO_JACUZZI_DUSK"),
  jacuzziSteam: photo("/images/jacuzzi-steam.jpg", "PHOTO_JACUZZI_STEAM", 1671, 941),
  jacuzziNight: photo("/images/jacuzzi-night-violet.jpg", "PHOTO_JACUZZI_NIGHT", 2400, 1350),
  loungeSunset: photo("/images/terrace-lounge-sunset.jpg", "PHOTO_LOUNGE_SUNSET"),
  bedroomDark: photo("/images/bedroom-dark.jpg", "PHOTO_BEDROOM_DARK"),
  livingWindow: photo("/images/living-window.jpg", "PHOTO_LIVING_WINDOW"),
  jacuzziEvening: photo("/images/jacuzzi-evening.jpg", "PHOTO_JACUZZI_EVENING"),
  bedroomWine: photo("/images/bedroom-wine.jpg", "PHOTO_BEDROOM_WINE"),
  terraceOverview: photo("/images/terrace-overview.jpg", "PHOTO_TERRACE_OVERVIEW"),
  livingSofa: photo("/images/living-sofa.jpg", "PHOTO_LIVING_SOFA"),
  jacuzziDay: photo("/images/jacuzzi-day.jpg", "PHOTO_JACUZZI_DAY"),
  kitchenWood: photo("/images/kitchen-wood.jpg", "PHOTO_KITCHEN_WOOD"),
  barbecue: photo("/images/terrace-barbecue.jpg", "PHOTO_BARBECUE"),
  livingDesk: photo("/images/living-desk.jpg", "PHOTO_LIVING_DESK"),
  bathroomMarble: photo("/images/bathroom-marble.jpg", "PHOTO_BATHROOM_MARBLE"),
  jacuzziWood: photo("/images/jacuzzi-wood-screen.jpg", "PHOTO_JACUZZI_WOOD"),
  loungers: photo("/images/terrace-loungers.jpg", "PHOTO_LOUNGERS"),
  kitchenLight: photo("/images/kitchen-light.jpg", "PHOTO_KITCHEN_LIGHT"),
  bathroomBasin: photo("/images/bathroom-basin.jpg", "PHOTO_BATHROOM_BASIN"),
  bathroomShower: photo("/images/bathroom-shower.jpg", "PHOTO_BATHROOM_SHOWER"),
  cityView: photo("/images/city-view.jpg", "PHOTO_CITY_VIEW"),
} satisfies Record<string, Photo>;

export const allPhotos: Photo[] = Object.values(photos);

/** First photos shown on the homepage. "See all photos" opens the rest in the carousel. */
export const previewPhotos: Photo[] = [
  photos.jacuzziDusk,
  photos.bedroomDark,
  photos.livingWindow,
  photos.loungeSunset,
  photos.bedroomWine,
  photos.jacuzziEvening,
];

/** Homepage carousel order: the preview photos first, then the others. */
export const carouselPhotos: Photo[] = [
  ...previewPhotos,
  ...allPhotos.filter((photo) => !previewPhotos.includes(photo)),
];
