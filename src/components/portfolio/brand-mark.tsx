import { Scale } from "lucide-react";

import { profile } from "@/config/profile";

type BrandMarkProps = {
  inverted?: boolean;
  compact?: boolean;
};

export function BrandMark({
  inverted = false,
  compact = false,
}: BrandMarkProps) {
  return (
    <a
      href="#home"
      className="group inline-flex items-center gap-3"
      aria-label="Return to home"
    >
      <span
        className={`grid size-10 place-items-center border transition-colors ${
          inverted
            ? "border-gold/55 text-gold group-hover:border-gold"
            : "border-gold/65 text-gold group-hover:bg-gold/10"
        }`}
      >
        <Scale className="size-[1.1rem]" strokeWidth={1.5} aria-hidden="true" />
      </span>
      <span className="leading-none">
        <span
          className={`font-editorial block text-[1.05rem] font-semibold tracking-[0.08em] ${
            inverted ? "text-ivory" : "text-navy"
          }`}
        >
          {profile.name}
        </span>
        {!compact && (
          <span
            className={`mt-1.5 block text-[0.58rem] font-semibold tracking-[0.2em] uppercase ${
              inverted ? "text-ivory/55" : "text-charcoal/55"
            }`}
          >
            Placeholder identity
          </span>
        )}
      </span>
    </a>
  );
}
