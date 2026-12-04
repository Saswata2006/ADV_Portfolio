import { Reveal } from "@/components/portfolio/reveal";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { profile } from "@/config/profile";

export function ContactSection() {
  return (
    <section id="contact" className="section-space bg-ivory">
      <div className="page-shell grid gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)] lg:gap-20">
        <Reveal>
          <SectionHeading
            eyebrow="04 / Professional contact"
            title="Chamber & correspondence."
          />
          <p className="text-charcoal/70 mt-6 max-w-sm text-sm leading-7">
            Professional contact information for this local review prototype.
          </p>
        </Reveal>
        <Reveal delay={0.06} className="min-w-0">
          <dl className="border-navy/25 border-t">
            <div className="border-navy/15 grid gap-2 border-b py-6 sm:grid-cols-[9rem_minmax(0,1fr)]">
              <dt className="text-navy/65 text-[0.67rem] font-semibold tracking-[0.16em] uppercase">
                Telephone
              </dt>
              <dd className="min-w-0">
                <a
                  href={`tel:${profile.contact.phone.replace(/\s/g, "")}`}
                  className="font-editorial text-navy hover:text-gold inline-flex min-h-11 items-center text-[clamp(1.45rem,3vw,2rem)] leading-tight transition-colors"
                >
                  {profile.contact.phone}
                </a>
              </dd>
            </div>
            <div className="border-navy/15 grid gap-2 border-b py-6 sm:grid-cols-[9rem_minmax(0,1fr)]">
              <dt className="text-navy/65 text-[0.67rem] font-semibold tracking-[0.16em] uppercase">
                Email
              </dt>
              <dd className="min-w-0">
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="font-editorial text-navy hover:text-gold inline-flex min-h-11 max-w-full items-center text-[clamp(1.3rem,2.6vw,1.9rem)] leading-tight [overflow-wrap:anywhere] transition-colors"
                >
                  {profile.contact.email}
                </a>
              </dd>
            </div>
            <div className="border-navy/15 grid gap-2 border-b py-6 sm:grid-cols-[9rem_minmax(0,1fr)]">
              <dt className="text-navy/65 text-[0.67rem] font-semibold tracking-[0.16em] uppercase">
                Chamber
              </dt>
              <dd className="text-charcoal/85 max-w-md min-w-0 text-base leading-7">
                {profile.contact.chamber}
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
