"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, TriangleAlert } from "lucide-react";

type CopyContactButtonProps = {
  label: string;
  value: string;
};

type CopyState = "idle" | "copied" | "error";

export function CopyContactButton({ label, value }: CopyContactButtonProps) {
  const [state, setState] = useState<CopyState>("idle");
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (resetTimer.current) clearTimeout(resetTimer.current);
    },
    [],
  );

  async function copyValue() {
    if (resetTimer.current) clearTimeout(resetTimer.current);

    try {
      if (!navigator.clipboard?.writeText)
        throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(value);
      setState("copied");
      resetTimer.current = setTimeout(() => setState("idle"), 3500);
    } catch {
      setState("error");
    }
  }

  const message =
    state === "copied"
      ? `${label} copied to clipboard.`
      : state === "error"
        ? `Unable to copy ${label.toLowerCase()}. Select the text to copy it instead.`
        : "";

  return (
    <>
      <button
        type="button"
        onClick={copyValue}
        aria-label={`Copy ${label.toLowerCase()}`}
        className="text-navy/65 hover:text-navy group/copy focus-visible:text-navy inline-flex min-h-11 shrink-0 items-center gap-2 px-2 text-[0.65rem] font-semibold tracking-[0.12em] uppercase transition-colors"
      >
        {state === "copied" ? (
          <Check className="text-gold size-4" aria-hidden="true" />
        ) : state === "error" ? (
          <TriangleAlert className="size-4" aria-hidden="true" />
        ) : (
          <Copy
            className="group-hover/copy:text-gold size-4 transition-colors"
            aria-hidden="true"
          />
        )}
        <span>
          {state === "copied" ? "Copied" : state === "error" ? "Retry" : "Copy"}
        </span>
      </button>
      <span
        className={
          state === "error"
            ? "text-charcoal/75 col-span-2 text-xs leading-5"
            : "sr-only"
        }
        role="status"
        aria-live="polite"
      >
        {message}
      </span>
    </>
  );
}
