import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowUpRight, Wifi } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { CopyButton } from "@/components/site/copy-button";
import { WhatsAppIcon } from "@/components/site/whatsapp-icon";
import { contact, isLocale, locales, whatsappUrl } from "@/content/site";
import type { TranslationKey } from "@/content/translations";
import { getT } from "@/lib/i18n";

/**
 * Arrival page for booked guests. Secret: only sent to guests (old link:
 * /directions), so it is not in the menu or the sitemap and asks search
 * engines to stay away.
 */

const wifi = { network: "TheEpisode / Private", password: "pastrav97" };

type Shot = { src: string; alt: TranslationKey; width: number; height: number };
const shot = (name: string, alt: TranslationKey, width: number, height: number): Shot => ({
  src: `/images/directions/${name}.jpg`,
  alt,
  width,
  height,
});

const steps: { title: TranslationKey; text: TranslationKey; shots: Shot[] }[] = [
  {
    title: "DIRECTIONS_GARAGE",
    text: "DIRECTIONS_GARAGE_TEXT",
    shots: [
      shot("garage-street", "PHOTO_DIR_GARAGE_STREET", 1515, 846),
      shot("garage-ramp", "PHOTO_DIR_GARAGE_RAMP", 1163, 847),
    ],
  },
  {
    title: "DIRECTIONS_PARKING",
    text: "DIRECTIONS_PARKING_TEXT",
    shots: [
      shot("parking-map", "PHOTO_DIR_PARKING_MAP", 1129, 841),
      shot("parking-spot", "PHOTO_DIR_PARKING_SPOT", 1600, 900),
    ],
  },
  {
    title: "DIRECTIONS_WALKING",
    text: "DIRECTIONS_WALKING_TEXT",
    shots: [
      shot("walk-street", "PHOTO_DIR_WALK_STREET", 1065, 844),
      shot("walk-stairs", "PHOTO_DIR_WALK_STAIRS", 900, 1600),
    ],
  },
  {
    title: "DIRECTIONS_KEY",
    text: "DIRECTIONS_KEY_TEXT",
    shots: [
      shot("key-hallway", "PHOTO_DIR_KEY_HALLWAY", 1257, 788),
      shot("key-box", "PHOTO_DIR_KEY_BOX", 900, 1600),
    ],
  },
];

const cover = shot("jacuzzi-cover", "PHOTO_DIR_COVER", 1600, 900);

export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/directions">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    title: getT(locale)("META_DIRECTIONS_TITLE"),
    robots: { index: false, follow: false },
  };
}

export default async function DirectionsPage({
  params,
}: PageProps<"/[locale]/directions">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getT(locale);

  const photo = (item: Shot, sizes: string, className = "") => (
    <Image
      src={item.src}
      alt={t(item.alt)}
      width={item.width}
      height={item.height}
      sizes={sizes}
      className={`w-full rounded-lg ${className}`}
    />
  );

  return (
    <div data-area="directions" className="wrap pt-12 pb-18 sm:pt-20 sm:pb-28">
      <h1 className="heading">{t("DIRECTIONS_TITLE")}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        {t("DIRECTIONS_INTRO")}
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

      {steps.map((step) => (
        <section key={step.title} className="mt-14 sm:mt-20">
          <h2 className="text-2xl font-semibold sm:text-3xl">{t(step.title)}</h2>
          <p className="mt-2 max-w-2xl text-lg text-muted-foreground">{t(step.text)}</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-6">
            {step.shots.map((item) => (
              <div key={item.src}>
                {photo(
                  item,
                  "(min-width: 640px) 50vw, 100vw",
                  "aspect-4/3 object-cover",
                )}
              </div>
            ))}
          </div>
        </section>
      ))}

      <div className="mt-14 grid gap-10 sm:mt-20 lg:grid-cols-2 lg:gap-16">
        <section>
          <h2 className="flex items-center gap-3 text-2xl font-semibold sm:text-3xl">
            <Wifi aria-hidden className="size-7" /> {t("DIRECTIONS_WIFI")}
          </h2>
          <dl className="mt-6 divide-y border-y text-lg">
            <div className="flex justify-between gap-6 py-4">
              <dt>{t("DIRECTIONS_WIFI_NETWORK")}</dt>
              <dd className="font-semibold">{wifi.network}</dd>
            </div>
            <div className="flex justify-between gap-6 py-4">
              <dt>{t("DIRECTIONS_WIFI_PASSWORD")}</dt>
              <dd className="font-mono font-semibold">{wifi.password}</dd>
            </div>
          </dl>
          <div className="mt-4 text-lg">
            <CopyButton
              text={wifi.password}
              label={t("DIRECTIONS_COPY")}
              doneLabel={t("DIRECTIONS_COPIED")}
            />
          </div>
        </section>
        <section>
          <h2 className="text-2xl font-semibold sm:text-3xl">{t("DIRECTIONS_COVER")}</h2>
          <div className="mt-6">
            {photo(cover, "(min-width: 1024px) 540px, 100vw")}
          </div>
        </section>
      </div>

      <div className="mt-14 rounded-lg bg-muted p-6 sm:mt-20 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-8">
        <p className="text-lg font-semibold">{t("DIRECTIONS_HELP")}</p>
        <a
          href={whatsappUrl(t("DIRECTIONS_WHATSAPP_MESSAGE"))}
          target="_blank"
          rel="noopener"
          className={`${buttonVariants({ variant: "whatsapp", size: "cta" })} mt-4 shrink-0 sm:mt-0`}
        >
          <WhatsAppIcon /> {t("CTA_WHATSAPP")}
        </a>
      </div>
    </div>
  );
}
