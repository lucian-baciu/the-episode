import Link from "next/link";
import {
  bookingRating,
  formatScore,
  pagePath,
  type Locale,
} from "@/content/site";
import { getT } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const categoryKeys = {
  facilities: "SCORE_FACILITIES",
  location: "SCORE_LOCATION",
} as const;

const reviewsHref = (locale: Locale) => `${pagePath(locale)}#recenzii`;

/**
 * Booking.com score in one line, linking to the reviews section.
 * `category` shows that category's score, `compact` only the review count,
 * with the name Booking.com if `source` is set.
 */
export function ScoreBadge({
  locale,
  category,
  compact,
  source,
  className,
}: {
  locale: Locale;
  category?: keyof typeof categoryKeys;
  compact?: boolean;
  source?: boolean;
  className?: string;
}) {
  const t = getT(locale);
  const { categories, count, score } = bookingRating;

  return (
    <Link
      href={reviewsHref(locale)}
      className={cn(
        "group inline-flex min-h-11 w-fit items-center gap-3 leading-snug",
        compact && "gap-2",
        className,
      )}
    >
      <span
        className={cn(
          "grid h-11 min-w-13 shrink-0 place-items-center rounded-lg rounded-bl-none bg-gold px-2 font-heading text-xl font-bold text-night",
          compact && "h-8 min-w-10 rounded-md rounded-bl-none border border-white/35 bg-booking text-base text-white",
        )}
      >
        {formatScore(locale, category ? categories[category] : score)}
      </span>
      <span className="underline-offset-4 group-hover:underline">
        {category ? (
          t(categoryKeys[category])
        ) : compact ? (
          t(source ? "HERO_REVIEWS" : "SCORE_COUNT", { count })
        ) : (
          <>
            <span className="block font-semibold">{t("SCORE_LABEL")}</span>
            <span className="block text-sm">{t("HERO_REVIEWS", { count })}</span>
          </>
        )}
      </span>
    </Link>
  );
}

const circle =
  "grid aspect-square place-items-center rounded-full bg-linear-to-tr from-award-gold from-55% to-award-gold-light";

/**
 * Overall score in the style of Booking.com's review awards. It shows the
 * current score, so do not word it as an award. Size it with a width class.
 */
export function ScoreAward({
  locale,
  className,
}: {
  locale: Locale;
  className?: string;
}) {
  const t = getT(locale);
  return (
    <div
      className={cn(
        "@container text-center font-award leading-none text-white",
        className,
      )}
    >
      <p className="text-[14cqw] font-extrabold tracking-tight">Booking.com</p>
      <p className="mt-[3cqw] text-[10cqw] text-award-gold-light">
        {t("SCORE_COUNT", { count: bookingRating.count })}
      </p>
      <p className={cn(circle, "mt-[7cqw] content-center")}>
        <span className="text-[45cqw] font-black tracking-tight">
          {formatScore(locale, bookingRating.score)}
        </span>
        <span className="mt-[2cqw] text-[9cqw] font-bold">
          {t("REVIEWS_OUT_OF")}
        </span>
      </p>
    </div>
  );
}

/** The same style in one row, for the hero on small screens. */
export function ScoreAwardRow({
  locale,
  className,
}: {
  locale: Locale;
  className?: string;
}) {
  const t = getT(locale);
  return (
    <Link
      href={reviewsHref(locale)}
      className={cn(
        "flex w-fit items-center gap-3.5 rounded-xl bg-award py-2.5 pr-5 pl-2.5 font-award text-white",
        className,
      )}
    >
      <span
        className={cn(circle, "w-16 shrink-0 text-[1.75rem] font-black")}
      >
        {formatScore(locale, bookingRating.score)}
      </span>
      <span className="leading-snug">
        <span className="block text-lg font-extrabold">Booking.com</span>
        <span className="block text-award-gold-light">
          {t("SCORE_COUNT", { count: bookingRating.count })}
        </span>
      </span>
    </Link>
  );
}
