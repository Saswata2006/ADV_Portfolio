type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  inverted?: boolean;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  inverted = false,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"
      }
    >
      <p className="eyebrow">{eyebrow}</p>
      <h2
        className={`font-editorial mt-4 text-[clamp(2rem,5vw,3rem)] leading-[1.1] font-medium tracking-[-0.025em] ${
          inverted ? "text-ivory" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 text-base leading-7 ${
            inverted ? "text-ivory/65" : "text-charcoal/65"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
