import { Mail, MapPin, Phone } from "lucide-react";
import { CopyContactButton } from "@/components/portfolio/copy-contact-button";
import { Reveal } from "@/components/portfolio/reveal";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { profile } from "@/config/profile";

const contactRows = [
  {
    label: "Professional telephone",
    value: profile.contact.phone,
    href: `tel:${profile.contact.phone.replace(/[^+\d]/g, "")}`,
    icon: Phone,
  },
  {
    label: "Professional email",
    value: profile.contact.email,
    href: `mailto:${profile.contact.email}`,
    icon: Mail,
  },
  {
    label: "Chamber address",
    value: profile.contact.chamber,
    href: null,
    icon: MapPin,
  },
] as const;

export function ContactSection() {
  return (
    <section id="contact" className="bg-ivory py-[clamp(4.5rem,7vw,7.5rem)]">
      <div className="page-shell grid min-w-0 gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16 xl:gap-20">
        <Reveal className="min-w-0 lg:pt-3">
          <SectionHeading
            eyebrow="04 / Professional Contact"
            title="Chamber & correspondence."
          />
          <p className="text-charcoal/75 mt-6 max-w-sm text-sm leading-7">
            Professional contact information for this local review prototype.
          </p>
          <span
            aria-hidden="true"
            className="bg-gold/65 mt-9 block h-px w-16"
          />
        </Reveal>

        <Reveal delay={0.06} className="min-w-0">
          <dl className="border-navy/30 min-w-0 border-t">
            {contactRows.map(({ label, value, href, icon: Icon }) => (
              <div
                key={label}
                className="group border-navy/15 hover:border-gold/50 min-w-0 border-b py-5 transition-colors sm:py-6"
              >
                <dt className="text-navy/65 flex items-center gap-3 text-[0.65rem] font-semibold tracking-[0.16em] uppercase">
                  <Icon
                    className="text-gold group-hover:text-navy size-4 shrink-0 transition-colors"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  {label}
                </dt>
                <dd className="mt-3 grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-start gap-2 pl-7 sm:gap-4">
                  {href ? (
                    <a
                      href={href}
                      className="font-editorial text-navy hover:decoration-gold focus-visible:decoration-gold min-w-0 self-center text-[clamp(1.25rem,2vw,1.75rem)] leading-snug [overflow-wrap:anywhere] underline decoration-transparent underline-offset-4 transition-colors"
                    >
                      {value}
                    </a>
                  ) : (
                    <address className="text-charcoal/85 min-w-0 self-center text-sm leading-7 [overflow-wrap:anywhere] not-italic sm:text-base">
                      {value}
                    </address>
                  )}
                  <CopyContactButton label={label} value={value} />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
