import { ArrowUp, ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/portfolio/brand-mark";
import { LegalDisclaimer } from "@/components/portfolio/legal-disclaimer";
import { profile } from "@/config/profile";
import { navigation } from "@/config/site";

const footerLinkClass =
  "after:bg-gold relative inline-flex min-h-11 w-fit items-center text-ivory/75 hover:text-ivory text-[0.69rem] font-semibold tracking-[0.13em] uppercase transition-colors after:absolute after:bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:transition-transform hover:after:scale-x-100 focus-visible:after:scale-x-100";

export function SiteFooter() {
  return (
    <footer className="bg-navy text-ivory border-gold/25 border-t">
      <div className="page-shell pt-14 pb-7 sm:pt-18 lg:pt-20">
        <div className="grid min-w-0 gap-11 sm:grid-cols-2 sm:gap-x-14 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.6fr)_minmax(0,0.75fr)] lg:gap-16">
          <div className="min-w-0 sm:col-span-2 lg:col-span-1">
            <BrandMark inverted />
            <p className="text-ivory/75 mt-5 text-sm leading-6">
              {profile.identity.location}
            </p>
            <p className="text-ivory/65 mt-5 max-w-sm text-sm leading-6">
              Professional profile for local review. Publication remains subject
              to client authorization and professional review.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="min-w-0">
            <h2 className="text-gold border-gold/35 border-t pt-4 text-[0.65rem] font-semibold tracking-[0.19em] uppercase">
              Navigation
            </h2>
            <ul className="mt-3">
              {navigation.map(({ href, label }) => (
                <li key={href}>
                  <a href={href} className={footerLinkClass}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0">
            <h2 className="text-gold border-gold/35 border-t pt-4 text-[0.65rem] font-semibold tracking-[0.19em] uppercase">
              Website information
            </h2>
            <div className="mt-3">
              <LegalDisclaimer triggerClassName={footerLinkClass} />
            </div>
            <p className="text-ivory/65 mt-5 max-w-[15rem] text-sm leading-6">
              Local review prototype. Publication pending approval.
            </p>
          </div>
        </div>

        <div className="border-ivory/15 text-ivory/65 mt-14 flex flex-col gap-3 border-t pt-5 text-xs sm:mt-18 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-8 lg:mt-20">
          <p>
            © 2026 {profile.identity.name} · {profile.identity.designation}
          </p>
          <p className="leading-6">
            Designed &amp; Developed by{" "}
            <a
              href="https://github.com/Saswata2006"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ivory hover:text-gold decoration-gold/55 inline-flex items-center gap-1.5 underline underline-offset-4 transition-colors"
            >
              Saswata Bhuin
              <ArrowUpRight className="size-3" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </p>
          <a
            href="#home"
            className="text-ivory hover:text-gold inline-flex min-h-11 w-fit items-center gap-2 text-[0.67rem] font-semibold tracking-[0.13em] uppercase transition-colors"
          >
            Back to top <ArrowUp className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
