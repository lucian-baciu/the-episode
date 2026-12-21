import { buttonVariants } from "@/components/ui/button";
import { pagePath, whatsappUrl, type Locale } from "@/content/site";
import { getT } from "@/lib/i18n";
import { ScoreBadge } from "./score";
import { WhatsAppIcon } from "./whatsapp-icon";

/** Booking actions that stay on screen on phones. */
export function MobileBar({ locale }: { locale: Locale }) {
  const t = getT(locale);
  return (
    <div data-area="mobile_bar" className="fixed inset-x-0 bottom-0 z-30 border-t bg-background px-4 pt-1.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <ScoreBadge
        locale={locale}
        compact
        source
        className="mb-1.5 font-medium"
      />
      <div className="grid grid-cols-2 gap-3">
        <a
          href={`${pagePath(locale)}#rezervare`}
          className={buttonVariants({
            variant: "booking",
            className:
              "h-12 px-2 text-base max-[359px]:text-sm",
          })}
        >
          {t("CTA_AVAILABILITY_SHORT")}
        </a>
        <a
          href={whatsappUrl(t("CTA_WHATSAPP_MESSAGE"))}
          target="_blank"
          rel="noopener"
          className={buttonVariants({
            variant: "whatsapp",
            className:
              "h-12 px-2 text-base max-[359px]:text-sm",
          })}
        >
          <WhatsAppIcon /> WhatsApp
        </a>
      </div>
    </div>
  );
}
