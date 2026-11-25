import { ArrowDownRight, UserRound } from "lucide-react";

import { Reveal } from "@/components/portfolio/reveal";
import { profile } from "@/config/profile";

export function Hero() {
  return (
    <section
      id="home"
      className="bg-navy text-ivory relative isolate overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="border-gold/10 absolute top-0 right-[8%] h-full w-px border-r" />
        <div className="border-gold/10 absolute bottom-[15%] left-0 h-px w-full border-b" />
        <div className="bg-gold/5 absolute -top-32 -right-32 size-[32rem] rounded-full blur-3xl" />
      </div>

      <div className="page-shell grid min-h-[calc(100svh-4.75rem)] items-center gap-14 py-16 lg:grid-cols-[1.08fr_0.72fr] lg:py-20">
        <Reveal className="max-w-3xl">
          <div className="border-gold/30 mb-8 inline-flex items-center gap-3 border-l pl-4">
            <span className="eyebrow">Portfolio prototype</span>
            <span className="bg-gold/70 size-1 rounded-full" />
            <span className="text-ivory/45 text-[0.65rem] tracking-[0.12em] uppercase">
              Unverified
            </span>
          </div>
          <p className="text-ivory/60 mb-5 text-sm tracking-[0.18em] uppercase">
            {profile.designation}
          </p>
          <h1 className="font-editorial text-[clamp(3.6rem,8vw,7.6rem)] leading-[0.86] font-medium tracking-[-0.045em]">
            {profile.name}
          </h1>
          <p className="text-gold mt-5 text-xs font-semibold tracking-[0.2em] uppercase">
            Placeholder professional name
          </p>
          <p className="text-ivory/67 mt-9 max-w-2xl text-lg leading-8 sm:text-xl">
            {profile.heroStatement}
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#about"
              className="bg-gold text-navy inline-flex h-13 items-center justify-center gap-3 px-6 text-[0.7rem] font-semibold tracking-[0.16em] uppercase transition-colors hover:bg-[#d2b681]"
            >
              View profile
              <ArrowDownRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="border-ivory/25 hover:border-gold hover:text-gold inline-flex h-13 items-center justify-center border px-6 text-[0.7rem] font-semibold tracking-[0.16em] uppercase transition-colors"
            >
              Professional contact
            </a>
          </div>
        </Reveal>

        <Reveal
          delay={0.14}
          className="mx-auto w-full max-w-[25rem] lg:ml-auto"
        >
          <div className="relative">
            <div
              className="border-gold/30 absolute -top-4 -right-4 size-24 border-t border-r"
              aria-hidden="true"
            />
            <div
              className="border-gold/30 absolute -bottom-4 -left-4 size-24 border-b border-l"
              aria-hidden="true"
            />
            <div className="border-gold/20 bg-ivory/[0.035] relative aspect-[4/5] border p-5">
              <div className="border-ivory/10 grid h-full place-items-center border bg-[#111d30]">
                <div className="text-center">
                  <div className="border-gold/30 text-gold/70 mx-auto grid size-28 place-items-center rounded-full border">
                    <UserRound
                      className="size-12"
                      strokeWidth={1}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="font-editorial text-ivory/80 mt-6 text-2xl">
                    Portrait
                  </p>
                  <p className="text-ivory/35 mt-2 text-[0.65rem] tracking-[0.18em] uppercase">
                    Placeholder image
                  </p>
                </div>
              </div>
              <div className="bg-gold text-navy absolute right-0 bottom-0 px-5 py-3 text-[0.62rem] font-semibold tracking-[0.14em] uppercase">
                Photo pending
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
