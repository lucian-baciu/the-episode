"use client";

import { useRef, useState, type FormEvent } from "react";
import { WhatsAppIcon } from "@/components/site/whatsapp-icon";
import { buttonVariants } from "@/components/ui/button";
import {
  bookingUrl,
  formatDate,
  whatsappUrl,
  type Locale,
} from "@/content/site";
import type { bookingFormKeys, Labels } from "@/lib/i18n";
import { track } from "@/lib/analytics";
import { interpolate } from "@/lib/interpolate";

/** Local calendar date as YYYY-MM-DD, optionally shifted by whole days. */
function isoDate(date: Date, addDays = 0) {
  const d = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate() + addDays,
  );
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

const parseIso = (value: string) => new Date(`${value}T00:00:00`);

/**
 * Hands the chosen dates to WhatsApp or Booking.com. It does not check
 * availability itself: that needs a booking engine synced with the channels.
 */
export function BookingForm({
  locale,
  labels,
}: {
  locale: Locale;
  labels: Labels<(typeof bookingFormKeys)[number]>;
}) {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [error, setError] = useState("");
  const checkInRef = useRef<HTMLInputElement>(null);
  const checkOutRef = useRef<HTMLInputElement>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const today = isoDate(new Date());
    if (!checkIn || !checkOut || checkIn < today) {
      setError(
        checkIn && checkIn < today
          ? labels.FORM_ERROR_PAST
          : labels.FORM_ERROR_REQUIRED,
      );
      (checkIn && checkIn >= today ? checkOutRef : checkInRef).current?.focus();
      return;
    }
    if (checkOut <= checkIn) {
      setError(labels.FORM_ERROR_ORDER);
      checkOutRef.current?.focus();
      return;
    }
    setError("");
    track("booking_click", { area: "form", dates: "yes" });
    window.open(
      bookingUrl(locale, { checkIn, checkOut }),
      "_blank",
      "noopener",
    );
  }

  // WhatsApp needs no dates: they go in the message only when both are set
  // and make sense. A plain link, so it always opens our chat.
  // An empty check-in sorts before today, so it fails the first test.
  const datesOk = checkIn >= isoDate(new Date()) && checkOut > checkIn;
  const whatsappHref = whatsappUrl(
    datesOk
      ? interpolate(labels.FORM_MESSAGE, {
          checkIn: formatDate(locale, parseIso(checkIn)),
          checkOut: formatDate(locale, parseIso(checkOut)),
        })
      : labels.FORM_MESSAGE_NO_DATES,
  );

  const field =
    "mt-1.5 h-12 w-full min-w-0 rounded-lg border border-input bg-white px-3 text-base text-foreground";

  return (
    <form
      id="rezervare"
      data-area="form"
      noValidate
      onSubmit={submit}
      className="rounded-xl bg-background p-5 text-foreground sm:p-6"
    >
      <h2 className="text-xl font-semibold">{labels.FORM_TITLE}</h2>
      <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-6 xl:grid-cols-[1fr_1fr_auto_auto] xl:items-end">
        <label className="min-w-0 text-sm font-medium max-[359px]:col-span-2 sm:col-span-3 xl:col-span-1">
          {labels.FORM_CHECK_IN}
          <input
            ref={checkInRef}
            type="date"
            className={field}
            value={checkIn}
            aria-describedby="booking-error"
            onFocus={(e) => {
              e.currentTarget.min = isoDate(new Date());
            }}
            onChange={(e) => {
              const value = e.target.value;
              setCheckIn(value);
              setError("");
              if (value && checkOut && checkOut <= value) {
                setCheckOut(isoDate(parseIso(value), 1));
              }
            }}
          />
        </label>
        <label className="min-w-0 text-sm font-medium max-[359px]:col-span-2 sm:col-span-3 xl:col-span-1">
          {labels.FORM_CHECK_OUT}
          <input
            ref={checkOutRef}
            type="date"
            className={field}
            value={checkOut}
            aria-describedby="booking-error"
            onFocus={(e) => {
              e.currentTarget.min = isoDate(
                checkIn ? parseIso(checkIn) : new Date(),
                1,
              );
            }}
            onChange={(e) => {
              setCheckOut(e.target.value);
              setError("");
            }}
          />
        </label>
        <button
          type="submit"
          className={buttonVariants({
            variant: "booking",
            size: "cta",
            className: "col-span-2 sm:col-span-3 xl:col-span-1",
          })}
        >
          {labels.FORM_BOOKING}
        </button>
        <a
          href={whatsappHref}
          data-track-dates={datesOk ? "yes" : "no"}
          target="_blank"
          rel="noopener"
          onClick={() => setError("")}
          className={buttonVariants({
            variant: "whatsapp",
            size: "cta",
            className: "relative col-span-2 sm:col-span-3 xl:col-span-1",
          })}
        >
          <WhatsAppIcon /> {labels.FORM_ASK}
          <span className="absolute -top-3 right-3 rounded-full bg-gold px-2.5 py-0.5 text-xs leading-4 font-bold whitespace-nowrap text-night">
            {labels.FORM_ASK_TAG}
          </span>
        </a>
      </div>
      <p
        id="booking-error"
        role="alert"
        className="mt-3 font-medium text-destructive empty:hidden"
      >
        {error}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        {labels.FORM_NOTE}
      </p>
    </form>
  );
}
