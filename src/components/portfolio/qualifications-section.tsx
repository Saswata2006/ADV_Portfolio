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
        <div className="mt-14 grid gap-14 lg:grid-cols-2 lg:gap-20">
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
      </div>
    </section>
  );
}
