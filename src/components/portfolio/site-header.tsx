"use client";

import { useState } from "react";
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

  return (
    <header className="border-navy/10 bg-ivory/95 sticky top-0 z-40 border-b backdrop-blur-md">
      <div className="page-shell flex h-[4.75rem] items-center justify-between">
        <BrandMark compact />

        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-charcoal/65 hover:text-navy after:bg-gold relative py-2 text-[0.72rem] font-semibold tracking-[0.12em] uppercase transition-colors after:absolute after:right-0 after:bottom-0 after:left-0 after:h-px after:origin-left after:scale-x-0 after:transition-transform hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="border-gold/70 text-navy hover:bg-gold hidden border px-5 py-3 text-[0.68rem] font-semibold tracking-[0.16em] uppercase transition-colors lg:inline-flex"
        >
          Contact details
        </a>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon-lg"
                className="text-navy lg:hidden"
                aria-label="Open navigation menu"
              />
            }
          >
            <Menu className="size-5" aria-hidden="true" />
          </SheetTrigger>
          <SheetContent className="bg-navy border-gold/20 text-ivory w-[88%] p-0">
            <SheetHeader className="border-gold/20 border-b p-6 pr-14 text-left">
              <SheetTitle className="sr-only">Navigation menu</SheetTitle>
              <SheetDescription className="sr-only">
                Navigate between sections of this portfolio prototype.
              </SheetDescription>
              <BrandMark inverted />
            </SheetHeader>
            <nav
              className="flex flex-1 flex-col px-6 py-8"
              aria-label="Mobile navigation"
            >
              {navigation.map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="border-ivory/10 hover:text-gold flex items-center gap-4 border-b py-5 text-base transition-colors"
                >
                  <span className="text-gold/60 font-editorial text-xs">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="border-gold/20 border-t p-6">
              <p className="text-ivory/45 text-xs leading-5">
                Prototype only · All professional information is unverified
                placeholder content.
              </p>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
