import { Reveal } from "@/components/portfolio/reveal";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { profile } from "@/config/profile";

export function PracticeAreas() {
  return (
    <section id="practice-areas" className="section-space bg-stone">
      <div className="page-shell">
        <Reveal>
          <SectionHeading
            eyebrow="02 / Areas of practice"
            title="Civil law. Criminal law."
          />
        </Reveal>
        <div className="border-navy/25 mt-12 border-t sm:mt-16">
          {profile.practiceAreas.map((area, index) => (
            <Reveal key={area} delay={index * 0.06}>
              <div className="border-navy/20 group grid min-h-32 items-center gap-4 border-b py-6 sm:grid-cols-[5rem_1fr_auto] sm:gap-8 sm:py-9">
                <span className="text-navy/55 font-editorial text-lg">
                  0{index + 1}
                </span>
                <h3 className="font-editorial text-navy text-[clamp(2.7rem,6vw,5rem)] leading-none tracking-[-0.035em]">
                  {area}
                </h3>
                <span
                  aria-hidden="true"
                  className="bg-gold hidden h-px w-12 origin-left transition-transform duration-300 group-hover:scale-x-150 sm:block"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
