import { BrandMark } from "@/components/portfolio/brand-mark";
import { LegalDisclaimer } from "@/components/portfolio/legal-disclaimer";
import { profile } from "@/config/profile";
import { navigation } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="bg-navy text-ivory border-gold/20 border-t">
      <div className="page-shell pt-14 pb-7 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-20">
          <div>
            <BrandMark inverted />
            <p className="text-ivory/65 mt-8 max-w-sm text-sm leading-6">
              Professional profile for local review. Publication remains subject
              to client authorization and professional review.
            </p>
          </div>
          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 gap-x-9 gap-y-1 sm:grid-cols-3"
          >
            {navigation.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="text-ivory/70 hover:text-gold inline-flex min-h-11 items-center text-[0.67rem] font-semibold tracking-[0.13em] uppercase transition-colors"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
        <div className="border-ivory/15 text-ivory/60 mt-14 flex flex-col gap-2 border-t pt-5 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {profile.identity.name} · {profile.identity.designation}
          </p>
          <LegalDisclaimer triggerClassName="text-ivory/75 hover:text-gold inline-flex min-h-11 items-center self-start underline decoration-gold/50 underline-offset-4 transition-colors" />
        </div>
      </div>
    </footer>
  );
}
