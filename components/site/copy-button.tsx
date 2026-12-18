"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

/** Copies `text` to the clipboard and says so for two seconds. */
export function CopyButton({
  text,
  label,
  doneLabel,
}: {
  text: string;
  label: string;
  doneLabel: string;
}) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
        } catch {
          return; // Clipboard refused: the text is on screen to copy by hand.
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}
      className="text-link cursor-pointer"
      aria-live="polite"
    >
      {copied ? (
        <Check aria-hidden className="size-5" />
      ) : (
        <Copy aria-hidden className="size-5" />
      )}
      {copied ? doneLabel : label}
    </button>
  );
}
