import { CheckCircle2 } from "lucide-react";

import { Reveal } from "@/components/portfolio/reveal";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { profile } from "@/config/profile";

export function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="page-shell grid gap-14 lg:grid-cols-[0.72fr_1fr] lg:gap-24">
        <Reveal>
          <SectionHeading
            eyebrow="About the advocate"
            title="Professional context, presented with restraint."
            description="This prototype establishes the visual and content framework. Verified professional details will replace all placeholder copy before launch."
          />
        </Reveal>

        <Reveal delay={0.08} className="lg:pt-12">
          <div className="border-navy/10 border-t">
            {profile.about.map((paragraph) => (
              <p
                key={paragraph}
                className="border-navy/10 text-charcoal/70 border-b py-7 text-[1.05rem] leading-8"
              >
                {paragraph}
              </p>
            ))}
          </div>
          <div className="mt-8 flex items-start gap-3">
            <CheckCircle2
              className="text-gold mt-0.5 size-5 shrink-0"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <p className="text-charcoal/50 text-sm leading-6">
              No qualification, achievement, enrolment, or experience claim is
              made in this prototype.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
