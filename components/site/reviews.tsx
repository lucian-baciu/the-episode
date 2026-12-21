import { ArrowUpRight } from "lucide-react";
import {
  bookingRating,
  bookingUrl,
  formatDate,
  formatScore,
  type Locale,
} from "@/content/site";
import { buttonVariants } from "@/components/ui/button";
import { getT } from "@/lib/i18n";
import { ScoreAward } from "./score";

const categories = [
  ["REVIEWS_STAFF", bookingRating.categories.staff],
  ["REVIEWS_FACILITIES", bookingRating.categories.facilities],
  ["REVIEWS_COMFORT", bookingRating.categories.comfort],
  ["REVIEWS_CLEANLINESS", bookingRating.categories.cleanliness],
  ["REVIEWS_VALUE", bookingRating.categories.value],
  ["REVIEWS_LOCATION", bookingRating.categories.location],
] as const;

export function Reviews({ locale }: { locale: Locale }) {
  const t = getT(locale);
  const verifiedOn = new Date(`${bookingRating.verifiedOn}T00:00:00Z`);

  return (
    <section id="recenzii" data-area="reviews" className="bg-booking text-white">
      <div className="wrap section grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <ScoreAward locale={locale} className="w-56 sm:w-64" />
          <h2 className="heading mt-10">{t("REVIEWS_TITLE")}</h2>
          <p className="mt-5 text-lg leading-relaxed text-white/85">
            {t("REVIEWS_TEXT")}
          </p>
        </div>
        <div>
          <dl className="space-y-6">
            {categories.map(([key, score]) => (
              <div
                key={key}
                className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 text-lg"
              >
                <dt>{t(key)}</dt>
                <dd className="font-semibold tabular-nums">
                  {formatScore(locale, score)}
                </dd>
                <dd
                  aria-hidden
                  className="col-span-2 h-2 overflow-hidden rounded-full bg-white/20"
                >
                  <div
                    className="h-full rounded-full bg-gold"
                    style={{ width: `${score * 10}%` }}
                  />
                </dd>
              </div>
            ))}
          </dl>
          <a
            href={bookingUrl(locale)}
            target="_blank"
            rel="noopener"
            className={buttonVariants({
              variant: "on-dark",
              size: "cta",
              className: "mt-9",
            })}
          >
            {t("REVIEWS_LINK")} <ArrowUpRight aria-hidden />
          </a>
          <p className="mt-4 text-sm text-white/80">
            {t("REVIEWS_SOURCE", {
              date: formatDate(locale, verifiedOn, "UTC"),
            })}
          </p>
        </div>
      </div>
    </section>
  );
}
