import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { pagePath, type Locale } from "@/content/site";
import { getT } from "@/lib/i18n";
import { LanguageSwitch } from "./language-switch";
import { MobileMenu } from "./mobile-menu";
import { navLinks } from "./nav-links";
import { ScoreBadge } from "./score";

export function SiteHeader({ locale }: { locale: Locale }) {
  const t = getT(locale);
  const links = navLinks(locale);

  return (
    <header className="sticky top-0 z-40 bg-night text-white max-md:border-b max-md:border-white/25">
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <Link href={pagePath(locale)} aria-label={`The Episode, ${t("NAV_HOME")}`}>
          <Image
            src="/logo-white.png"
            alt=""
            width={516}
            height={79}
            loading="eager"
            className="h-auto w-44 sm:w-52"
          />
        </Link>
        <ScoreBadge
          locale={locale}
          compact
          className="mr-auto whitespace-nowrap max-xl:hidden"
        />
        <div className="flex items-center gap-2 md:gap-4 lg:gap-7">
          <nav className="hidden items-center gap-5 whitespace-nowrap md:flex lg:gap-7">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-2 font-medium decoration-primary decoration-2 underline-offset-8 hover:underline"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <LanguageSwitch locale={locale} label={t("NAV_LANGUAGE")} />
          <a
            href={`${pagePath(locale)}#rezervare`}
            className={buttonVariants({
              variant: "booking",
              className: "h-10 px-4 text-base max-lg:hidden",
            })}
          >
            {t("CTA_AVAILABILITY")}
          </a>
          <MobileMenu
            openLabel={t("NAV_MENU_OPEN")}
            closeLabel={t("NAV_MENU_CLOSE")}
            links={links}
          />
        </div>
      </div>
    </header>
  );
}
