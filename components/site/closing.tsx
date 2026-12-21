import Image from "next/image";
import { buttonVariants } from "@/components/ui/button";
import { photos } from "@/content/photos";
import { pagePath, whatsappUrl, type Locale } from "@/content/site";
import { getT } from "@/lib/i18n";
import { ScoreBadge } from "./score";
import { WhatsAppIcon } from "./whatsapp-icon";

export function Closing({ locale }: { locale: Locale }) {
  const t = getT(locale);
  return (
    <section data-area="closing" className="relative isolate overflow-hidden bg-night text-white">
      <Image
        src={photos.loungeSunset.src}
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-night/65" />
      <div className="wrap py-24 sm:py-36">
        <h2 className="heading max-w-3xl">{t("CLOSING_TITLE")}</h2>
        <ScoreBadge locale={locale} className="mt-7" />
        <div className="mt-9 flex flex-col gap-4 sm:flex-row">
          <a
            href={`${pagePath(locale)}#rezervare`}
            className={buttonVariants({ variant: "booking", size: "cta" })}
          >
            {t("CTA_AVAILABILITY")}
          </a>
          <a
            href={whatsappUrl(t("CTA_WHATSAPP_MESSAGE"))}
            target="_blank"
            rel="noopener"
            className={buttonVariants({ variant: "whatsapp", size: "cta" })}
          >
            <WhatsAppIcon /> {t("CTA_WHATSAPP")}
          </a>
        </div>
      </div>
    </section>
  );
}
