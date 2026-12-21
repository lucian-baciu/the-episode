import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BookingForm } from "@/components/booking/booking-form";
import { Amenities } from "@/components/site/amenities";
import { Closing } from "@/components/site/closing";
import { allFaq, FaqList } from "@/components/site/faq-list";
import { JsonLd } from "@/components/site/json-ld";
import { LocationDetails } from "@/components/site/location-details";
import { PhotoGallery } from "@/components/site/photo-gallery";
import { Reviews } from "@/components/site/reviews";
import {
  ScoreAward,
  ScoreAwardRow,
  ScoreBadge,
} from "@/components/site/score";
import {
  carouselPhotos,
  heroBackground,
  jacuzziSectionPhoto,
  previewPhotos,
} from "@/content/photos";
import { isLocale } from "@/content/site";
import { bookingFormKeys, getT, pick } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? pageMetadata(locale) : {};
}

/**
 * How dark the hero photo gets, from 0 (no overlay) to 1 (black): `top` over
 * the whole photo, `bottom` at its lower edge, where the lit jacuzzi is, and
 * `from` the point (in %) where it starts to darken.
 */
const heroShade = { top: 0.25, bottom: 0.7, from: 35 };

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getT(locale);

  return (
    <>
      <JsonLd locale={locale} />

      <section data-area="hero" className="relative isolate bg-night text-white">
        <div className="absolute inset-0 -z-10">
          <Image
            src={heroBackground.src}
            alt={t(heroBackground.alt)}
            fill
            preload
            sizes="(max-width: 640px) 230vw, 100vw"
            className="object-cover object-[50%_75%]"
          />
          {/* Black overlay: the whole photo, then darker towards the bottom. */}
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(to bottom, rgb(0 0 0 / ${heroShade.top}) 0%, rgb(0 0 0 / ${heroShade.top}) ${heroShade.from}%, rgb(0 0 0 / ${heroShade.bottom}) 100%)`,
            }}
          />
        </div>
        {/* Phones: pb-42 is the same 3.5rem as on top, plus what the form and score cover. */}
        <div className="wrap pt-14 pb-42 sm:min-h-[min(74svh,42rem)] sm:pt-20 sm:pb-60 lg:pb-28">
          <div className="max-w-2xl text-shadow-lg text-shadow-black/50 max-sm:text-center">
            <h1 className="text-[2.6rem] leading-[1.05] max-[359px]:text-4xl font-bold tracking-tight sm:text-6xl">
              {t("HERO_TITLE")}
            </h1>
            <p className="mt-5 max-w-xl text-xl leading-relaxed text-white/90 max-sm:text-balance sm:text-xl">
              {t("HERO_TEXT")}
            </p>
          </div>
        </div>
      </section>

      <section data-area="jacuzzi" className="bg-black text-white">
        <div className="wrap relative -mt-16 sm:-mt-20">
          <div className="relative">
            <ScoreAwardRow
              locale={locale}
              className="absolute right-4 bottom-[calc(100%-1rem)] shadow-lg shadow-night/40 sm:hidden"
            />
            <a
              href="#recenzii"
              className="absolute right-6 bottom-[calc(100%-3rem)] rounded-xl bg-award px-5 pt-4 pb-5 shadow-xl shadow-night/50 transition-transform hover:scale-103 motion-reduce:transition-none max-sm:hidden"
            >
              <ScoreAward locale={locale} className="w-32" />
            </a>
            <BookingForm locale={locale} labels={pick(t, bookingFormKeys)} />
          </div>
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
          {/* Edge to edge, down to the next section, while stacked. */}
          <div className="max-lg:-mx-5 max-lg:-mb-18 sm:max-lg:-mx-8 sm:max-lg:-mb-28">
            <Image
              src={jacuzziSectionPhoto.src}
              alt={t(jacuzziSectionPhoto.alt)}
              width={jacuzziSectionPhoto.width}
              height={jacuzziSectionPhoto.height}
              sizes="(min-width: 1024px) 640px, 100vw"
              className="w-full lg:rounded-lg"
            />
          </div>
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

      <section id="galerie" data-area="gallery" className="wrap scroll-mt-20 pb-18 sm:pb-28">
        <h2 className="heading">{t("GALLERY_TITLE")}</h2>
        <div className="mt-10">
          <PhotoGallery
            photos={carouselPhotos}
            previewCount={previewPhotos.length}
            t={t}
            featured
          />
        </div>
      </section>

      <Reviews locale={locale} />

      <section className="wrap section">
        <h2 className="heading max-w-2xl">{t("LOCATION_TITLE")}</h2>
        <ScoreBadge locale={locale} category="location" className="mt-6" />
        <LocationDetails locale={locale} />
      </section>

      <section
        id="intrebari"
        className="wrap grid scroll-mt-20 gap-8 pb-18 sm:pb-28 lg:grid-cols-[4fr_8fr] lg:gap-16"
      >
        <h2 className="heading">{t("FAQ_TITLE")}</h2>
        <FaqList ids={allFaq} t={t} />
      </section>

      <Closing locale={locale} />
    </>
  );
}
