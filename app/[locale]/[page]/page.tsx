import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Closing } from "@/components/site/closing";
import { LocationDetails } from "@/components/site/location-details";
import { ScoreBadge } from "@/components/site/score";
import { photos } from "@/content/photos";
import {
  isLocale,
  locales,
  pageFromSlug,
  pageKeys,
  pages,
} from "@/content/site";
import { getT } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

const titleKeys = {
  location: "LOCATION_PAGE_TITLE",
} as const;

export const dynamicParams = false;

export const generateStaticParams = () =>
  locales.flatMap((locale) =>
    pageKeys.map((key) => ({ locale, page: pages[key][locale] })),
  );

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/[page]">): Promise<Metadata> {
  const { locale, page } = await params;
  const key = isLocale(locale) ? pageFromSlug(locale, page) : undefined;
  return isLocale(locale) && key ? pageMetadata(locale, key) : {};
}

export default async function SubPage({
  params,
}: PageProps<"/[locale]/[page]">) {
  const { locale, page } = await params;
  if (!isLocale(locale)) notFound();
  const key = pageFromSlug(locale, page);
  if (!key) notFound();
  const t = getT(locale);

  return (
    <>
      <div className="wrap pt-12 pb-18 sm:pt-20 sm:pb-28">
        <h1 className="heading">{t(titleKeys[key])}</h1>
        <ScoreBadge
          locale={locale}
          category="location"
          className="mt-6"
        />

        {key === "location" && (
          <>
            <LocationDetails locale={locale} />
            <div className="mt-16 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <Image
                src={photos.cityView.src}
                alt={t(photos.cityView.alt)}
                width={photos.cityView.width}
                height={photos.cityView.height}
                sizes="(min-width: 1024px) 540px, 100vw"
                className="rounded-lg"
              />
              <div>
                <h2 className="text-2xl font-semibold sm:text-3xl">
                  {t("ARRIVAL_TITLE")}
                </h2>
                <ul className="mt-5 space-y-4 text-lg leading-relaxed">
                  <li>{t("ARRIVAL_CHECK_IN")}</li>
                  <li>{t("ARRIVAL_PARKING")}</li>
                  <li>{t("ARRIVAL_CHECK_OUT")}</li>
                </ul>
              </div>
            </div>
          </>
        )}
      </div>
      <Closing locale={locale} />
    </>
  );
}
