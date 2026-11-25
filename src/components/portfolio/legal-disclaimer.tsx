"use client";

import { useState } from "react";
import { ShieldCheck } from "lucide-react";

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
        className="border-gold/30 bg-ivory gap-0 overflow-hidden rounded-none p-0 ring-0 sm:max-w-xl"
        showCloseButton={false}
      >
        <div className="bg-navy text-ivory px-6 py-7 sm:px-8">
          <div className="border-gold/60 text-gold mb-5 grid size-10 place-items-center border">
            <ShieldCheck
              className="size-[1.1rem]"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </div>
          <DialogHeader>
            <p className="text-gold text-[0.65rem] font-semibold tracking-[0.2em] uppercase">
              Draft for professional review
            </p>
            <DialogTitle className="font-editorial pt-1 text-3xl leading-tight font-medium">
              {profile.disclaimer.title}
            </DialogTitle>
          </DialogHeader>
        </div>
        <DialogDescription className="sr-only">
          Please acknowledge the prototype legal disclaimer before viewing this
          website.
        </DialogDescription>
        <div className="space-y-4 px-6 py-6 sm:px-8">
          {profile.disclaimer.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-charcoal/70 text-sm leading-6">
              {paragraph}
            </p>
          ))}
        </div>
        <DialogFooter className="border-navy/10 bg-navy/[0.035] m-0 flex-row items-center justify-between rounded-none border-t px-6 py-5 sm:px-8">
          <p className="text-charcoal/45 hidden max-w-[17rem] text-[0.68rem] leading-4 sm:block">
            Acknowledgement does not create a professional relationship.
          </p>
          <DialogClose
            render={
              <Button className="bg-navy hover:bg-navy/90 h-11 rounded-none px-6 text-[0.7rem] tracking-[0.14em] uppercase" />
            }
          >
            I acknowledge
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
