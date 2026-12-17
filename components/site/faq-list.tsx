import { Plus } from "lucide-react";
import type { Translate } from "@/lib/i18n";

export const allFaq = [
  "WINTER",
  "SHARED",
  "CAPACITY",
  "PARKING",
  "HOURS",
  "PAYMENT",
  "CHILDREN",
  "PETS",
  "PARTY",
  "SMOKING",
] as const;

/** Questions shown on the homepage. */
export const homeFaq = allFaq.slice(0, 6);

export function FaqList({
  ids,
  t,
}: {
  ids: readonly (typeof allFaq)[number][];
  t: Translate;
}) {
  return (
    <div className="divide-y border-y">
      {ids.map((id) => (
        <details key={id} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
            {t(`FAQ_${id}_Q`)}
            <Plus
              aria-hidden
              className="size-5 shrink-0 text-primary transition-transform group-open:rotate-45 motion-reduce:transition-none"
            />
          </summary>
          <p className="max-w-2xl pb-6 text-lg leading-relaxed text-muted-foreground">
            {t(`FAQ_${id}_A`)}
          </p>
        </details>
      ))}
    </div>
  );
}
