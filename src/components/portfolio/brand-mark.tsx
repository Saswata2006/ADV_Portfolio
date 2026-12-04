import { profile } from "@/config/profile";

type BrandMarkProps = { inverted?: boolean; compact?: boolean };

export function BrandMark({
  inverted = false,
  compact = false,
}: BrandMarkProps) {
  return (
    <a
      href="#home"
      className="group inline-flex min-h-12 items-center gap-3.5"
      aria-label={`${profile.identity.name}, return to home`}
    >
      <svg
        viewBox="0 0 48 48"
        className={`size-11 shrink-0 ${inverted ? "text-gold" : "text-navy"}`}
        role="img"
        aria-label="PP monogram"
      >
        <rect
          x="0.5"
          y="0.5"
          width="47"
          height="47"
          fill="none"
          stroke="currentColor"
          strokeOpacity=".52"
        />
        <path
          d="M10 34V12h8.1c5.5 0 8.3 2.7 8.3 7.2s-2.8 7.1-8.3 7.1H14M25 34V12h6.2c5.1 0 7.8 2.7 7.8 7.2s-2.7 7.1-7.8 7.1H29"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M10 38h29"
          stroke="currentColor"
          strokeWidth=".8"
          strokeOpacity=".65"
        />
      </svg>
      {!compact && (
        <span className="min-w-0 leading-none">
          <span
            className={`font-editorial block text-[1.2rem] font-semibold tracking-[0.005em] ${inverted ? "text-ivory" : "text-navy"}`}
          >
            {profile.identity.name}
          </span>
          <span
            className={`mt-1.5 block text-[0.61rem] font-semibold tracking-[0.21em] uppercase ${inverted ? "text-ivory/65" : "text-navy/65"}`}
          >
            {profile.identity.designation}
          </span>
        </span>
      )}
    </a>
  );
}
