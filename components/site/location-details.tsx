import { ArrowUpRight } from "lucide-react";
import { contact, type Locale } from "@/content/site";
import { getT } from "@/lib/i18n";

export function LocationDetails({ locale }: { locale: Locale }) {
  const t = getT(locale);
  const places = [
    [t("PLACE_PARK"), "750 m"],
    [t("PLACE_EXPO"), t("DISTANCE_WALK", { minutes: 15 })],
    [t("PLACE_OLD_TOWN"), "3 km"],
    [t("PLACE_AIRPORT"), "4 km"],
  ];
  return (
    <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
      <div>
        <p className="text-lg leading-relaxed text-muted-foreground">
          {t("LOCATION_TEXT")}
        </p>
        <address className="mt-6 text-lg not-italic">
          {contact.street}, {contact.postalCode} {contact.city}
        </address>
        <a
          href={contact.directionsUrl}
          target="_blank"
          rel="noopener"
          className="text-link mt-2 text-lg"
        >
          {t("CTA_DIRECTIONS")} <ArrowUpRight aria-hidden className="size-5" />
        </a>
      </div>
      <div>
        <dl className="divide-y border-y text-lg">
          {places.map(([name, distance]) => (
            <div key={name} className="flex justify-between gap-6 py-4">
              <dt>{name}</dt>
              <dd className="shrink-0 font-semibold">{distance}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-sm text-muted-foreground">{t("DISTANCE_NOTE")}</p>
      </div>
    </div>
  );
}
