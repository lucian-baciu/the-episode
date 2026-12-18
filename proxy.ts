import { NextResponse, type NextRequest } from "next/server";
import { isLocale, pageFromSlug, type Locale } from "@/content/site";

/** Arrival page for guests, same address in every language, not in the menu. */
const secretPage = "directions";

/** First supported language the browser asks for. */
function preferredLocale(header: string | null): Locale {
  if (!header) return "ro";
  for (const part of header.split(",")) {
    const language = part.split(";")[0].trim().split("-")[0].toLowerCase();
    if (language === "*") return "ro";
    if (isLocale(language)) return language;
  }
  return "en";
}

/**
 * Lets real pages through and sends everything else home: "/" to the
 * visitor's language, an unknown page to the homepage of its language (or of
 * the visitor's, when the address has no known language). No 404s.
 */
export function proxy(request: NextRequest) {
  const [first, slug, ...rest] = request.nextUrl.pathname
    .split("/")
    .filter(Boolean);

  if (first && isLocale(first)) {
    const known =
      !slug ||
      (rest.length === 0 &&
        (slug === secretPage || pageFromSlug(first, slug)));
    if (known) return NextResponse.next();
  }

  // The guests' old link has no language: open it in the visitor's.
  const secret = first === secretPage && !slug;

  const locale =
    first && isLocale(first)
      ? first
      : preferredLocale(request.headers.get("accept-language"));
  const url = request.nextUrl.clone();
  url.pathname = secret ? `/${locale}/${secretPage}` : `/${locale}`;
  url.search = "";
  const response = NextResponse.redirect(url);
  response.headers.set("Vary", "Accept-Language");
  return response;
}

export const config = {
  // Every page address; files (anything with a dot) and Next's own paths skip it.
  matcher: ["/((?!_next/|api/|.*\\.).*)"],
};
