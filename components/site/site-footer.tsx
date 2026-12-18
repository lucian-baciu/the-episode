import { MapPin } from "lucide-react";
import Link from "next/link";
import { contact, whatsappUrl, type Locale } from "@/content/site";
import { getT } from "@/lib/i18n";
import { navLinks } from "./nav-links";
import { SocialIcon } from "./social-icon";

const socials = [
  ["instagram", "Instagram", contact.instagram],
  ["facebook", "Facebook", contact.facebook],
  ["tiktok", "TikTok", contact.tiktok],
] as const;

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = getT(locale);
  const link = "flex min-h-11 w-fit items-center hover:underline";
  return (
    <footer className="bg-night text-white">
      <div className="wrap grid grid-cols-2 gap-8 py-12 lg:grid-cols-4">
        <div className="max-lg:col-span-2">
          <p className="font-heading text-lg font-semibold">The Episode</p>
          <p className="mt-3 flex gap-3 leading-relaxed text-night-muted">
            <MapPin aria-hidden className="mt-1 size-5 shrink-0" />
            <span>
              {contact.street}
              <br />
              {contact.postalCode} {contact.city}
            </span>
          </p>
        </div>
        <div className="max-lg:col-span-2">
          <p className="font-semibold">{t("FOOTER_CONTACT")}</p>
          <a href={`tel:${contact.phone}`} className={link}>
            {contact.phoneDisplay}
          </a>
          <a
            href={whatsappUrl(t("CTA_WHATSAPP_MESSAGE"))}
            target="_blank"
            rel="noopener"
            className={link}
          >
            WhatsApp
          </a>
        </div>
        <nav aria-label="The Episode">
          {navLinks(locale).map(({ href, label }) => (
            <Link key={href} href={href} className={link}>
              {label}
            </Link>
          ))}
        </nav>
        <div>
          {socials.map(([brand, name, href]) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener"
              className={`${link} gap-3`}
            >
              <SocialIcon brand={brand} />
              {name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
