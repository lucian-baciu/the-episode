"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { galleryKeys, Labels } from "@/lib/i18n";

/** Photo grid with a full-screen viewer. `featured` enlarges the first photo. */
export function Gallery({
  photos,
  labels,
  featured = false,
}: {
  photos: { src: string; alt: string }[];
  labels: Labels<(typeof galleryKeys)[number]>;
  featured?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<number | null>(null);
  const photo = current === null ? null : photos[current];

  const step = (by: number) =>
    setCurrent((i) =>
      i === null ? i : (i + by + photos.length) % photos.length,
    );

  const control =
    "grid size-12 place-items-center rounded-full border border-white/40 text-white hover:bg-white/15";

  return (
    <>
      <ul className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-3">
        {photos.map((item, index) => {
          const large = featured && index === 0;
          return (
            <li
              key={item.src}
              className={large ? "col-span-2 lg:row-span-2" : undefined}
            >
              <button
                type="button"
                aria-label={`${labels.GALLERY_OPEN}: ${item.alt}`}
                onClick={() => {
                  setCurrent(index);
                  dialog.current?.showModal();
                }}
                className={`relative block aspect-3/2 w-full cursor-zoom-in overflow-hidden rounded-lg bg-muted ${
                  large ? "lg:aspect-auto lg:h-full" : ""
                }`}
              >
                <Image
                  src={item.src}
                  alt=""
                  fill
                  sizes={
                    large
                      ? "(min-width: 1024px) 740px, 100vw"
                      : "(min-width: 1024px) 360px, 50vw"
                  }
                  className="object-cover"
                />
              </button>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialog}
        aria-label={labels.GALLERY_PAGE_TITLE}
        onClose={() => setCurrent(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-night text-white"
      >
        {photo && current !== null && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between p-3 pl-5">
              <p aria-live="polite">
                {current + 1} / {photos.length}
                <span className="sr-only">: {photo.alt}</span>
              </p>
              <button
                type="button"
                aria-label={labels.GALLERY_CLOSE}
                onClick={() => dialog.current?.close()}
                className={control}
              >
                <X aria-hidden />
              </button>
            </div>
            <div className="relative min-h-0 flex-1">
              <Image
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                fill
                loading="eager"
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <div className="flex items-center justify-center gap-6 p-4">
              <button
                type="button"
                aria-label={labels.GALLERY_PREVIOUS}
                onClick={() => step(-1)}
                className={control}
              >
                <ChevronLeft aria-hidden />
              </button>
              <button
                type="button"
                aria-label={labels.GALLERY_NEXT}
                onClick={() => step(1)}
                className={control}
              >
                <ChevronRight aria-hidden />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
