import { Clock3, Mail, MapPin, Phone } from "lucide-react";

import { Reveal } from "@/components/portfolio/reveal";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { profile } from "@/config/profile";

const contactItems = [
  { label: "Email", value: profile.contact.email, icon: Mail },
  { label: "Telephone", value: profile.contact.phone, icon: Phone },
  { label: "Office", value: profile.contact.office, icon: MapPin },
  { label: "Hours", value: profile.contact.hours, icon: Clock3 },
];

export function ContactSection() {
  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="page-shell">
        <Reveal>
          <div className="border-navy/12 grid overflow-hidden border lg:grid-cols-[0.8fr_1.2fr]">
            <div className="bg-[#eeeae0] p-8 sm:p-12 lg:p-16">
              <SectionHeading
                eyebrow="Professional contact"
                title="Contact details, ready for verified information."
                description="The details shown are non-functional placeholders. Do not use them for legal enquiries or correspondence."
              />
              <div className="border-gold/40 mt-9 border-l pl-5">
                <p className="text-charcoal/50 text-xs leading-5">
                  Prototype notice: No advocate–client relationship is created
                  by viewing this page or attempting contact.
                </p>
              </div>
            </div>

            <div className="grid bg-[#fdfcf8] sm:grid-cols-2">
              {contactItems.map(({ label, value, icon: Icon }) => (
                <div
                  key={label}
                  className="border-navy/10 min-h-48 border-b p-8 odd:border-r sm:p-10"
                >
                  <Icon
                    className="text-gold size-5"
                    strokeWidth={1.4}
                    aria-hidden="true"
                  />
                  <p className="text-charcoal/40 mt-10 text-[0.62rem] font-semibold tracking-[0.18em] uppercase">
                    {label} · Placeholder
                  </p>
                  <p className="text-navy mt-3 text-sm leading-6">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
