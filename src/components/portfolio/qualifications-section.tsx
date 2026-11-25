import { Award, GraduationCap, ShieldCheck } from "lucide-react";

import { Reveal } from "@/components/portfolio/reveal";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { profile } from "@/config/profile";

const icons = [GraduationCap, ShieldCheck, Award];

export function QualificationsSection() {
  return (
    <section id="qualifications" className="bg-navy text-ivory py-24 sm:py-32">
      <div className="page-shell grid gap-14 lg:grid-cols-[0.7fr_1fr] lg:gap-24">
        <Reveal>
          <SectionHeading
            eyebrow="Professional qualifications"
            title="Credentials will be added only after verification."
            description="This section intentionally makes no claims about education, enrolment, memberships, experience, or professional standing."
            inverted
          />
        </Reveal>

        <div className="border-gold/20 border-t">
          {profile.qualifications.map((item, index) => {
            const Icon = icons[index];

            return (
              <Reveal key={item.label} delay={index * 0.06}>
                <div className="border-gold/20 grid gap-5 border-b py-8 sm:grid-cols-[3rem_0.55fr_1fr] sm:items-center">
                  <span className="border-gold/40 text-gold grid size-11 place-items-center border">
                    <Icon
                      className="size-5"
                      strokeWidth={1.4}
                      aria-hidden="true"
                    />
                  </span>
                  <h3 className="font-editorial text-ivory text-xl">
                    {item.label}
                  </h3>
                  <p className="text-ivory/50 text-sm leading-6">
                    {item.value}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
