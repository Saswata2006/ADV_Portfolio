import Image from "next/image";
import { Reveal } from "@/components/portfolio/reveal";
import { profile } from "@/config/profile";

const snapshot = [
  { label: "Location", value: profile.identity.location },
  { label: "Areas of practice", value: profile.practiceAreas.join(" · ") },
  { label: "Languages", value: profile.identity.languages.join(" · ") },
  { label: "Bar Association", value: profile.membership.association },
] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="profile-heading"
      className="section-space bg-ivory"
    >
      <div className="page-shell grid min-w-0 gap-12 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1fr)] lg:gap-16 xl:gap-24">
        <Reveal className="min-w-0">
          <p className="eyebrow">01 / Professional profile</p>
          <h2
            id="profile-heading"
            className="font-editorial text-navy mt-6 max-w-[11ch] text-[clamp(3.25rem,6vw,5.75rem)] leading-[0.95] font-normal tracking-[-0.045em]"
          >
            {profile.identity.name}
          </h2>
          <p className="text-charcoal/75 mt-6 max-w-[25rem] text-sm leading-7 sm:text-base">
            {profile.identity.designation} · {profile.identity.location}
          </p>

          <figure className="mt-9 max-w-[19rem] sm:mt-12 sm:max-w-[22rem]">
            <div className="border-gold/55 border p-1.5">
              <Image
                src={profile.portraits.profile.src}
                alt={profile.portraits.profile.alt}
                width={profile.portraits.profile.width}
                height={profile.portraits.profile.height}
                sizes="(max-width: 639px) min(304px, calc(100vw - 40px)), 352px"
                loading="lazy"
                className="block h-auto w-full"
              />
            </div>
            <div className="mt-4 flex items-center gap-4" aria-hidden="true">
              <span className="bg-gold h-px w-12" />
              <span className="text-gold text-[0.62rem] tracking-[0.18em] uppercase">
                Professional profile
              </span>
            </div>
          </figure>
        </Reveal>

        <Reveal delay={0.06} className="min-w-0 lg:pt-2">
          <div className="border-navy/25 border-t pt-6 sm:pt-8">
            <p className="text-gold text-[0.65rem] font-semibold tracking-[0.18em] uppercase">
              Professional background
            </p>
            <p className="text-charcoal/85 mt-5 max-w-[62ch] text-[clamp(1rem,1.4vw,1.125rem)] leading-[1.9]">
              {profile.biography}
            </p>
            <p className="text-charcoal/60 mt-5 text-xs leading-5">
              Draft biography for client review.
            </p>
          </div>

          <div className="mt-10 sm:mt-12" aria-labelledby="snapshot-heading">
            <div className="border-navy/25 flex items-baseline justify-between gap-5 border-t pt-5">
              <h3
                id="snapshot-heading"
                className="font-editorial text-navy text-[clamp(1.65rem,3vw,2.1rem)] leading-tight"
              >
                Professional snapshot
              </h3>
              <span
                aria-hidden="true"
                className="text-gold text-xs tracking-[0.16em]"
              >
                01 — 04
              </span>
            </div>
            <dl className="mt-3 grid gap-x-9 sm:grid-cols-2">
              {snapshot.map(({ label, value }) => (
                <div
                  key={label}
                  className="border-navy/15 min-w-0 border-b py-5"
                >
                  <dt className="text-navy/60 text-[0.63rem] font-semibold tracking-[0.17em] uppercase">
                    {label}
                  </dt>
                  <dd className="text-charcoal/90 mt-2 min-w-0 text-sm leading-6 [overflow-wrap:anywhere]">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
