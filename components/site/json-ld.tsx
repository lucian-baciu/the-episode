import { photos } from "@/content/photos";
import { contact, pagePath, siteUrl, type Locale } from "@/content/site";
import { getT } from "@/lib/i18n";

const amenityKeys = [
  "AMENITY_JACUZZI_TITLE",
  "AMENITY_TERRACE_TITLE",
  "AMENITY_PARKING_TITLE",
  "AMENITY_KITCHEN_TITLE",
] as const;

export function JsonLd({ locale }: { locale: Locale }) {
  const t = getT(locale);
  const data = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "@id": `${siteUrl}/#lodging`,
    name: "The Episode - Jacuzzi Penthouses",
    description: t("META_HOME_DESCRIPTION"),
    url: siteUrl + pagePath(locale),
    image: [photos.hero, photos.jacuzziNight, photos.terraceOverview].map(
      (photo) => siteUrl + photo.src,
    ),
    telephone: contact.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.street,
      postalCode: contact.postalCode,
      addressLocality: contact.city,
      addressCountry: "RO",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: contact.latitude,
      longitude: contact.longitude,
    },
    checkinTime: "15:00",
    checkoutTime: "11:00",
    petsAllowed: false,
    amenityFeature: amenityKeys.map((key) => ({
      "@type": "LocationFeatureSpecification",
      name: t(key),
      value: true,
    })),
    sameAs: [contact.instagram, contact.facebook, contact.tiktok],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
