import {
  BedDouble,
  Car,
  CookingPot,
  Sunset,
  Waves,
  Wifi,
} from "lucide-react";
import type { Translate } from "@/lib/i18n";

const amenities = [
  ["JACUZZI", Waves],
  ["TERRACE", Sunset],
  ["BED", BedDouble],
  ["PARKING", Car],
  ["KITCHEN", CookingPot],
  ["COMFORT", Wifi],
] as const;

export function Amenities({ t }: { t: Translate }) {
  return (
    <ul className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
      {amenities.map(([id, Icon]) => (
        <li key={id} className="flex gap-4">
          <Icon
            aria-hidden
            className="mt-0.5 size-7 shrink-0 text-primary"
            strokeWidth={1.75}
          />
          <div>
            <h3 className="text-lg font-semibold">
              {t(`AMENITY_${id}_TITLE`)}
            </h3>
            <p className="mt-1 leading-relaxed text-muted-foreground">
              {t(`AMENITY_${id}_TEXT`)}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
