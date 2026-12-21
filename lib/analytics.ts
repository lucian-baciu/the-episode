/** Google Analytics 4 measurement id, set in Vercel. Without it nothing loads. */
export const gaId = process.env.NEXT_PUBLIC_GA_ID;

/** Where the visitor's cookie choice is kept. */
export const consentKey = "consent";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Sends a GA event; does nothing if GA is not on the page. */
export function track(name: string, params: Record<string, string> = {}) {
  window.gtag?.("event", name, params);
}

/** Grants or denies analytics cookies, and remembers the answer. */
export function setConsent(granted: boolean) {
  localStorage.setItem(consentKey, granted ? "granted" : "denied");
  window.gtag?.("consent", "update", {
    analytics_storage: granted ? "granted" : "denied",
  });
}

/** Names a click on a link by where it goes; null for links we don't count. */
function linkEvent(href: string): [string, Record<string, string>] | null {
  if (href.includes("wa.me/")) return ["whatsapp_click", {}];
  if (href.includes("booking.com")) return ["booking_click", {}];
  if (href.startsWith("tel:")) return ["phone_click", {}];
  if (href.includes("google.com/maps")) return ["directions_click", {}];
  if (href.endsWith("#rezervare")) return ["prices_click", {}];
  if (href.endsWith("#recenzii")) return ["reviews_click", {}];
  const social = href.match(/(instagram|facebook|tiktok)\.com/);
  if (social) return ["social_click", { network: social[1] }];
  return null;
}

/**
 * Turns a click into a GA event. Links are named by their href; buttons only
 * when they carry data-track. `area` says which part of the page it was in.
 */
export function trackClick(target: EventTarget | null) {
  if (!(target instanceof Element)) return;
  const el = target.closest<HTMLElement>("a[href], button[data-track]");
  if (!el) return;
  const event = el.dataset.track
    ? ([el.dataset.track, {}] as [string, Record<string, string>])
    : linkEvent(el.getAttribute("href") ?? "");
  if (!event) return;
  const area =
    el.closest<HTMLElement>("[data-area]")?.dataset.area ??
    el.closest("header, footer")?.tagName.toLowerCase() ??
    "page";
  track(event[0], { ...event[1], area, ...pickData(el) });
}

/** Counts an FAQ answer being opened (by click or keyboard), not closed. */
export function trackFaq(target: EventTarget | null) {
  if (!(target instanceof HTMLDetailsElement) || !target.open) return;
  const question = target.dataset.faq;
  if (question) track("faq_open", { question });
}

/** Extra data-track-* attributes, as event parameters. */
function pickData(el: HTMLElement) {
  const params: Record<string, string> = {};
  for (const [key, value] of Object.entries(el.dataset)) {
    if (key.startsWith("track") && key !== "track" && value) {
      params[key.slice(5).toLowerCase()] = value;
    }
  }
  return params;
}
