import {
  ArrowUpRight,
  BriefcaseBusiness,
  FileText,
  Landmark,
  Scale,
} from "lucide-react";

import { Reveal } from "@/components/portfolio/reveal";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { profile } from "@/config/profile";

const icons = [Scale, Landmark, FileText, BriefcaseBusiness];

export function PracticeAreas() {
  return (
    <section id="practice-areas" className="bg-[#eeeae0] py-24 sm:py-32">
      <div className="page-shell">
        <Reveal>
          <SectionHeading
            eyebrow="Areas of practice"
            title="A clear framework for future verified services."
            description="The categories below are structural placeholders only and do not represent the advocate’s current or past areas of practice."
          />
        </Reveal>

        <div className="border-navy/10 mt-14 grid border-t border-l md:grid-cols-2 lg:grid-cols-4">
          {profile.practiceAreas.map((area, index) => {
            const Icon = icons[index];

            return (
              <Reveal key={area.title} delay={index * 0.05}>
                <article className="group border-navy/10 bg-ivory/45 hover:bg-ivory min-h-[19rem] border-r border-b p-7 transition-colors sm:p-8">
                  <div className="flex items-start justify-between">
                    <Icon
                      className="text-gold size-6"
                      strokeWidth={1.35}
                      aria-hidden="true"
                    />
                    <ArrowUpRight
                      className="text-navy/20 group-hover:text-gold size-4 transition-colors"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-gold mt-14 text-[0.62rem] font-semibold tracking-[0.18em] uppercase">
                    Placeholder {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="font-editorial text-navy mt-3 text-2xl leading-tight font-medium">
                    {area.title}
                  </h3>
                  <p className="text-charcoal/55 mt-4 text-sm leading-6">
                    {area.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
