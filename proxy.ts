import { NextResponse, type NextRequest } from "next/server";
import { isLocale, type Locale } from "@/content/site";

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

/** Sends "/" to the visitor's language. */
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  url.pathname = `/${preferredLocale(request.headers.get("accept-language"))}`;
  const response = NextResponse.redirect(url);
  response.headers.set("Vary", "Accept-Language");
  return response;
}

export const config = { matcher: "/" };
