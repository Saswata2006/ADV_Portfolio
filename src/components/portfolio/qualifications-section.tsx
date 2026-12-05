import Image from "next/image";
import { Reveal } from "@/components/portfolio/reveal";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { profile } from "@/config/profile";

const rows = [
  { label: "Degree", value: profile.academic.degree },
  {
    label: "Period",
    value: `${profile.academic.period} · ${profile.academic.duration}`,
  },
  { label: "College", value: profile.academic.college },
  { label: "University", value: profile.academic.university },
];
const credentials = [
  { label: "State Bar Council", value: profile.enrolment.council },
  { label: "Enrolment number", value: profile.enrolment.number },
  { label: "Date of enrolment", value: profile.enrolment.date },
  { label: "Bar Association", value: profile.membership.association },
  { label: "Primary court", value: profile.membership.primaryCourt },
];

export function QualificationsSection() {
  return (
    <section id="qualifications" className="section-space bg-navy text-ivory">
      <div className="page-shell">
        <Reveal>
          <SectionHeading
            eyebrow="03 / Education & credentials"
            title="The professional record."
            inverted
          />
        </Reveal>
        <div className="mt-14 grid min-w-0 items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] lg:gap-14 xl:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
          <div className="grid min-w-0 gap-12 xl:grid-cols-2 xl:gap-10">
            <Reveal>
              <div className="border-gold/45 flex items-baseline justify-between gap-4 border-t pt-5">
                <h3 className="font-editorial text-3xl">
                  Academic qualification
                </h3>
                <span className="text-gold text-xs tracking-widest">01</span>
              </div>
              <dl className="mt-6">
                {rows.map(({ label, value }) => (
                  <div
                    key={label}
                    className="border-ivory/15 grid gap-2 border-b py-4 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-5"
                  >
                    <dt className="text-ivory/60 text-[0.68rem] font-semibold tracking-[0.12em] uppercase">
                      {label}
                    </dt>
                    <dd className="text-ivory/90 min-w-0 text-sm leading-6 [overflow-wrap:anywhere]">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="border-gold/45 flex items-baseline justify-between gap-4 border-t pt-5">
                <h3 className="font-editorial text-3xl">
                  Enrolment & membership
                </h3>
                <span className="text-gold text-xs tracking-widest">02</span>
              </div>
              <dl className="mt-6">
                {credentials.map(({ label, value }) => (
                  <div
                    key={label}
                    className="border-ivory/15 grid gap-2 border-b py-4 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-5"
                  >
                    <dt className="text-ivory/60 text-[0.68rem] font-semibold tracking-[0.12em] uppercase">
                      {label}
                    </dt>
                    <dd className="text-ivory/90 min-w-0 text-sm leading-6 [overflow-wrap:anywhere]">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
          <Reveal
            delay={0.12}
            className="mx-auto w-full max-w-[16rem] min-w-0 sm:max-w-[20rem] lg:ml-auto lg:max-w-none"
          >
            <figure className="relative p-2.5 sm:p-3">
              <span
                aria-hidden="true"
                className="border-gold/60 absolute top-0 right-0 h-16 w-16 border-t border-r"
              />
              <span
                aria-hidden="true"
                className="border-gold/60 absolute bottom-0 left-0 h-16 w-16 border-b border-l"
              />
              <div className="border-gold/40 border p-1.5">
                <Image
                  src={profile.portraits.professional.src}
                  alt={profile.portraits.professional.alt}
                  width={profile.portraits.professional.width}
                  height={profile.portraits.professional.height}
                  sizes="(max-width: 639px) 256px, (max-width: 1023px) 320px, (max-width: 1279px) 288px, 320px"
                  loading="lazy"
                  className="block h-auto w-full"
                />
              </div>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
