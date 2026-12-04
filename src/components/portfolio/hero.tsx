import { ArrowDownRight } from "lucide-react";
import { Reveal } from "@/components/portfolio/reveal";
import { profile } from "@/config/profile";

export function Hero() {
  return (
    <section
      id="home"
      className="bg-navy text-ivory relative isolate overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="border-gold/12 absolute inset-y-0 left-[7%] border-l" />
        <div className="border-gold/12 absolute inset-y-0 right-[7%] border-r" />
        <div className="border-gold/8 absolute top-[17%] right-0 left-0 border-t" />
        <div className="border-gold/8 absolute right-0 bottom-[12%] left-0 border-b" />
      </div>
      <div className="page-shell grid min-h-[min(48rem,calc(100svh-4.75rem))] items-center gap-10 py-14 sm:py-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.75fr)] lg:gap-16 lg:py-24">
        <Reveal className="min-w-0">
          <p className="text-gold flex items-center gap-4 text-[0.65rem] font-semibold tracking-[0.24em] uppercase">
            <span className="bg-gold h-px w-10" aria-hidden="true" />{" "}
            Professional profile
          </p>
          <p className="text-ivory/70 mt-12 text-xs font-semibold tracking-[0.25em] uppercase sm:mt-16">
            {profile.identity.designation}
          </p>
          <h1 className="font-editorial mt-4 max-w-[10ch] text-[clamp(4.3rem,10vw,9rem)] leading-[0.78] font-normal tracking-[-0.045em] [text-wrap:balance]">
            {profile.identity.name}
          </h1>
          <div className="border-gold/30 mt-10 flex flex-col gap-6 border-t pt-6 sm:mt-14 sm:flex-row sm:items-end sm:justify-between">
            <p className="text-ivory/75 max-w-[21rem] text-sm leading-6 tracking-[0.015em] sm:text-base">
              {profile.identity.location}
            </p>
            <a
              href="#about"
              className="text-gold hover:text-ivory inline-flex min-h-11 items-center gap-3 self-start text-[0.68rem] font-semibold tracking-[0.18em] uppercase transition-colors"
            >
              View profile{" "}
              <ArrowDownRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
        <Reveal
          delay={0.12}
          className="mx-auto w-full max-w-[17rem] min-w-0 sm:max-w-[22rem] lg:ml-auto lg:max-w-[25rem]"
        >
          <div className="relative p-3 sm:p-5">
            <div
              aria-hidden="true"
              className="border-gold/50 absolute top-0 right-0 h-22 w-22 border-t border-r"
            />
            <div
              aria-hidden="true"
              className="border-gold/50 absolute bottom-0 left-0 h-22 w-22 border-b border-l"
            />
            <div className="border-gold/25 bg-navy-soft relative aspect-[4/5] border">
              <div
                aria-hidden="true"
                className="border-ivory/8 absolute inset-4 border sm:inset-6"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
                <span
                  aria-hidden="true"
                  className="font-editorial text-gold/35 text-[clamp(5rem,13vw,9rem)] leading-none tracking-[-0.12em]"
                >
                  PP
                </span>
                <span className="border-gold/45 text-ivory/70 mt-6 border-t pt-4 text-[0.6rem] font-semibold tracking-[0.2em] uppercase">
                  Portrait pending
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
      <div className="border-gold/15 text-ivory/50 border-t">
        <div className="page-shell flex min-h-12 items-center justify-between gap-4 text-[0.59rem] font-medium tracking-[0.18em] uppercase">
          <span>Khatra · Bankura</span>
          <span>Advocate</span>
        </div>
      </div>
    </section>
  );
}
