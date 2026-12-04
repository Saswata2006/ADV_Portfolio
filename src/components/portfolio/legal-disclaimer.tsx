"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { profile } from "@/config/profile";

type LegalDisclaimerProps = {
  triggerClassName?: string;
};

export function LegalDisclaimer({ triggerClassName }: LegalDisclaimerProps) {
  const [open, setOpen] = useState(true);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={<button type="button" className={triggerClassName} />}
      >
        Legal disclaimer
      </DialogTrigger>
      <DialogContent
        className="border-gold/45 bg-ivory max-h-[calc(100dvh-1.5rem)] grid-rows-[auto_minmax(0,1fr)_auto] gap-0 overflow-hidden rounded-none border p-0 shadow-none ring-0 sm:max-w-lg"
        showCloseButton={false}
        overlayClassName="bg-navy/65 supports-backdrop-filter:backdrop-blur-[2px]"
      >
        <div className="border-navy/15 border-b px-6 pt-7 pb-5 sm:px-9 sm:pt-9">
          <DialogHeader>
            <p className="text-gold text-[0.64rem] font-semibold tracking-[0.2em] uppercase">
              Local review prototype
            </p>
            <DialogTitle className="font-editorial text-navy pt-2 text-[clamp(2rem,5vw,2.65rem)] leading-none font-normal">
              {profile.disclaimer.title}
            </DialogTitle>
          </DialogHeader>
        </div>
        <DialogDescription className="sr-only">
          Please acknowledge the prototype legal disclaimer before viewing this
          website.
        </DialogDescription>
        <div className="min-h-0 space-y-3 overflow-y-auto overscroll-contain px-6 py-5 sm:px-9 sm:py-6">
          {profile.disclaimer.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="text-charcoal/80 text-[0.82rem] leading-6"
            >
              {paragraph}
            </p>
          ))}
        </div>
        <DialogFooter className="border-navy/15 bg-stone/40 m-0 flex-row items-center justify-end rounded-none border-t px-6 py-3 sm:justify-between sm:px-9 sm:py-4">
          <p className="text-charcoal/65 hidden max-w-[15rem] text-[0.68rem] leading-4 sm:block">
            Acknowledgement does not create a professional relationship.
          </p>
          <DialogClose
            render={
              <Button className="bg-navy text-ivory hover:bg-navy-soft min-h-11 rounded-none px-6 text-[0.68rem] tracking-[0.14em] uppercase" />
            }
          >
            I acknowledge
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
