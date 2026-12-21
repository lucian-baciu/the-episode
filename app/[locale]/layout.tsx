import type { Metadata, Viewport } from "next";
import { Nunito_Sans, Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import { notFound } from "next/navigation";
import { Analytics } from "@/components/site/analytics";
import { MobileBar } from "@/components/site/mobile-bar";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { isLocale, locales, siteUrl } from "@/content/site";
import { getT } from "@/lib/i18n";
import "../globals.css";

const display = Red_Hat_Display({
  variable: "--font-display",
  subsets: ["latin", "latin-ext"],
});
const text = Red_Hat_Text({
  variable: "--font-text",
  subsets: ["latin", "latin-ext"],
});
/** Score award only: the closest free match to Booking.com's award lettering. */
const award = Nunito_Sans({
  variable: "--font-award-face",
  subsets: ["latin", "latin-ext"],
});

export const dynamicParams = false;

export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: { icon: "/favicon.ico" },
};

export const viewport: Viewport = { themeColor: "#0d1719" };

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getT(locale);

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${display.variable} ${text.variable} ${award.variable}`}
    >
      <body className="pb-31 antialiased md:pb-0">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:text-foreground"
        >
          {t("NAV_SKIP")}
        </a>
        <SiteHeader locale={locale} />
        <main id="main">{children}</main>
        <SiteFooter locale={locale} />
        <MobileBar locale={locale} />
        <Analytics />
      </body>
    </html>
  );
}
