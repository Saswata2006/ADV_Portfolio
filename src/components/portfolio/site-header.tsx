"use client";

import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { BrandMark } from "@/components/portfolio/brand-mark";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navigation } from "@/config/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("#home");

  useEffect(() => {
    function updateActive() {
      if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2
      ) {
        setActive("#contact");
        return;
      }

      const headerHeight =
        document.querySelector("header")?.getBoundingClientRect().height ?? 0;
      const contactSection = document.getElementById("contact");
      if (
        contactSection &&
        contactSection.getBoundingClientRect().bottom <= headerHeight
      ) {
        setActive("#contact");
        return;
      }

      let current = "#home";
      let mostVisible = 0;

      for (const { href } of navigation) {
        const section = document.getElementById(href.slice(1));
        if (!section) continue;

        const bounds = section.getBoundingClientRect();
        const visibleHeight = Math.max(
          0,
          Math.min(bounds.bottom, window.innerHeight) -
            Math.max(bounds.top, headerHeight),
        );
        if (visibleHeight > mostVisible) {
          mostVisible = visibleHeight;
          current = href;
        }
      }

      setActive(current);
    }

    let animationFrame = 0;
    function scheduleUpdate() {
      if (animationFrame) return;
      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = 0;
        updateActive();
      });
    }

    updateActive();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <header className="border-navy/10 bg-ivory/97 sticky top-0 z-40 border-b backdrop-blur-[3px]">
      <div className="page-shell flex h-[4.75rem] items-center justify-between gap-6">
        <BrandMark />
        <nav
          className="hidden items-center gap-7 xl:flex"
          aria-label="Main navigation"
        >
          {navigation.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              aria-current={active === href ? "location" : undefined}
              className={`after:bg-gold relative inline-flex min-h-11 items-center text-[0.66rem] font-semibold tracking-[0.14em] uppercase transition-colors duration-200 after:absolute after:right-0 after:bottom-1 after:left-0 after:h-px after:origin-left after:transition-transform after:duration-300 ${active === href ? "text-navy after:scale-x-100" : "text-navy/65 hover:text-navy after:scale-x-0 hover:after:scale-x-100"}`}
            >
              {label}
            </a>
          ))}
        </nav>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon-lg"
                className="text-navy xl:hidden"
                aria-label="Open navigation menu"
              />
            }
          >
            <Menu className="size-5" aria-hidden="true" />
          </SheetTrigger>
          <SheetContent className="bg-navy text-ivory border-gold/25 [&_[data-slot=sheet-close]]:text-ivory w-[min(88vw,24rem)] max-w-full gap-0 overflow-y-auto p-0 [&_[data-slot=sheet-close]]:size-11">
            <SheetHeader className="border-gold/25 border-b p-6 pr-16 text-left">
              <SheetTitle className="sr-only">Navigation menu</SheetTitle>
              <SheetDescription className="sr-only">
                Navigate between sections of this professional profile.
              </SheetDescription>
              <BrandMark inverted />
            </SheetHeader>
            <nav
              className="flex flex-1 flex-col px-6 py-5"
              aria-label="Mobile navigation"
            >
              {navigation.map(({ label, href }, index) => (
                <a
                  key={href}
                  href={href}
                  aria-current={active === href ? "location" : undefined}
                  onClick={() => setOpen(false)}
                  className={`border-ivory/15 flex min-h-14 items-center gap-5 border-b text-base transition-colors ${active === href ? "text-gold" : "text-ivory hover:text-gold"}`}
                >
                  <span className="font-editorial text-gold/70 text-xs">
                    0{index + 1}
                  </span>
                  {label}
                </a>
              ))}
            </nav>
            <p className="border-gold/25 text-ivory/65 border-t p-6 text-xs leading-5">
              Local review prototype · Publication pending approval.
            </p>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
