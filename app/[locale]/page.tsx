import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { BookingForm } from "@/components/booking/booking-form";
import { Amenities } from "@/components/site/amenities";
import { Closing } from "@/components/site/closing";
import { FaqList, homeFaq } from "@/components/site/faq-list";
import { JsonLd } from "@/components/site/json-ld";
import { LocationDetails } from "@/components/site/location-details";
import { PhotoGallery } from "@/components/site/photo-gallery";
import { Reviews } from "@/components/site/reviews";
import {
  ScoreAward,
  ScoreAwardRow,
  ScoreBadge,
} from "@/components/site/score";
import { heroBackground, photos, previewPhotos } from "@/content/photos";
import { isLocale, pagePath } from "@/content/site";
import { bookingFormKeys, getT, pick } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? pageMetadata(locale) : {};
}

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getT(locale);

  return (
    <>
      <JsonLd locale={locale} />

      <section className="relative isolate bg-night text-white">
        <div className="absolute inset-0 -z-10">
          <Image
            src={heroBackground.src}
            alt={t(heroBackground.alt)}
            fill
            preload
            sizes="(max-width: 640px) 230vw, 100vw"
            className="object-cover object-[60%_40%]"
          />
          <div className="absolute inset-0 bg-linear-to-b from-night/45 via-night/15 to-transparent sm:bg-linear-to-r" />
        </div>
        <div className="wrap min-h-[34rem] pt-10 pb-28 sm:min-h-[min(74svh,42rem)] sm:pt-20 lg:flex lg:items-start lg:justify-between lg:gap-12">
          <div className="max-w-2xl">
            <ScoreAwardRow locale={locale} className="mb-6 lg:hidden" />
            <h1 className="text-4xl leading-[1.05] font-bold tracking-tight sm:text-6xl">
              {t("HERO_TITLE")}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl">
              {t("HERO_TEXT")}
            </p>
          </div>
          <a
            href="#recenzii"
            className="shrink-0 rounded-2xl bg-award px-11 pt-7 pb-9 shadow-2xl shadow-night/60 transition-transform hover:scale-103 motion-reduce:transition-none max-lg:hidden"
          >
            <ScoreAward locale={locale} className="w-48" />
          </a>
        </div>
      </section>

      <section className="bg-night text-white">
        <div className="wrap relative -mt-16 sm:-mt-20">
          <BookingForm locale={locale} labels={pick(t, bookingFormKeys)} />
        </div>
        <div className="wrap section grid items-center gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div>
            <h2 className="heading">{t("JACUZZI_TITLE")}</h2>
            <p className="mt-6 text-lg leading-relaxed text-night-muted">
              {t("JACUZZI_TEXT")}
            </p>
            <p className="mt-6 text-lg leading-relaxed">
              {t("JACUZZI_OCCASION")}
            </p>
          </div>
          <Image
            src={photos.jacuzziNight.src}
            alt={t(photos.jacuzziNight.alt)}
            width={photos.jacuzziNight.width}
            height={photos.jacuzziNight.height}
            sizes="(min-width: 1024px) 640px, 100vw"
            className="rounded-lg"
          />
        </div>
      </section>

      <section className="wrap section">
        <div className="max-w-2xl">
          <h2 className="heading">{t("STAY_TITLE")}</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            {t("STAY_TEXT")}
          </p>
          <ScoreBadge locale={locale} category="facilities" className="mt-6" />
        </div>
        <Amenities t={t} />
      </section>

      <section className="wrap pb-18 sm:pb-28">
        <h2 className="heading">{t("GALLERY_TITLE")}</h2>
        <div className="mt-10">
          <PhotoGallery photos={previewPhotos} t={t} featured />
        </div>
        <Link
          href={pagePath(locale, "gallery")}
          className="text-link mt-6 text-lg"
        >
          {t("CTA_ALL_PHOTOS")} <ArrowRight aria-hidden className="size-5" />
        </Link>
      </section>

      <Reviews locale={locale} />

      <section className="wrap section">
        <h2 className="heading max-w-2xl">{t("LOCATION_TITLE")}</h2>
        <ScoreBadge locale={locale} category="location" className="mt-6" />
        <LocationDetails locale={locale} />
      </section>

      <section className="wrap grid gap-8 pb-18 sm:pb-28 lg:grid-cols-[4fr_8fr] lg:gap-16">
        <h2 className="heading">{t("FAQ_TITLE")}</h2>
        <div>
          <FaqList ids={homeFaq} t={t} />
          <Link
            href={pagePath(locale, "faq")}
            className="text-link mt-6 text-lg"
          >
            {t("CTA_ALL_FAQ")} <ArrowRight aria-hidden className="size-5" />
          </Link>
        </div>
      </section>

      <Closing locale={locale} />
    </>
  );
}
