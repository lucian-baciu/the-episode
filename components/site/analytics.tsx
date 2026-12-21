"use client";

import Script from "next/script";
import { useEffect, useSyncExternalStore } from "react";
import { consentKey, gaId, setConsent, trackClick, trackFaq } from "@/lib/analytics";

const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
/** The stored answer; the server pretends there is one, so it shows no banner. */
const storedConsent = () => localStorage.getItem(consentKey);
const serverConsent = () => "unknown";

/**
 * Google Analytics with Consent Mode v2. Cookies stay off until the visitor
 * accepts; until then Google only gets cookieless pings.
 */
export function Analytics() {
  const ask =
    useSyncExternalStore(subscribe, storedConsent, serverConsent) === null;

  useEffect(() => {
    const onClick = (e: MouseEvent) => trackClick(e.target);
    // "toggle" doesn't bubble, so listen while it travels down.
    const onToggle = (e: Event) => trackFaq(e.target);
    document.addEventListener("click", onClick, { capture: true });
    document.addEventListener("toggle", onToggle, { capture: true });
    return () => {
      document.removeEventListener("click", onClick, { capture: true });
      document.removeEventListener("toggle", onToggle, { capture: true });
    };
  }, []);

  if (!gaId) return null;

  const answer = (granted: boolean) => {
    setConsent(granted);
    listeners.forEach((listener) => listener());
  };

  return (
    <>
      <Script id="ga-init">{`
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
var granted = localStorage.getItem("${consentKey}") === "granted";
gtag("consent", "default", {
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
  analytics_storage: granted ? "granted" : "denied"
});
gtag("js", new Date());
gtag("config", "${gaId}");
`}</Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} />
      {ask && (
        <div
          role="region"
          aria-label="Cookies"
          className="fixed inset-x-3 bottom-34 z-50 flex items-center gap-3 rounded-lg bg-night p-3 text-sm text-white shadow-lg md:right-auto md:bottom-4 md:left-4 md:max-w-sm"
        >
          <p className="flex-1">
            We use cookies to see how visitors use the site.
          </p>
          <button
            type="button"
            onClick={() => answer(false)}
            className="h-9 cursor-pointer rounded-md px-3 text-white/80 hover:text-white"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => answer(true)}
            className="h-9 cursor-pointer rounded-md bg-white px-3 font-semibold text-night"
          >
            Accept
          </button>
        </div>
      )}
    </>
  );
}
