import type { Photo } from "@/content/photos";
import { galleryKeys, pick, type Translate } from "@/lib/i18n";
import { Gallery } from "./gallery";

/** Translates the photo descriptions, then renders the interactive gallery. */
export function PhotoGallery({
  photos,
  previewCount,
  t,
  featured,
}: {
  photos: Photo[];
  previewCount?: number;
  t: Translate;
  featured?: boolean;
}) {
  return (
    <Gallery
      photos={photos.map(({ src, alt }) => ({ src, alt: t(alt) }))}
      previewCount={previewCount}
      labels={pick(t, galleryKeys)}
      featured={featured}
    />
  );
}
