import { BrandMark } from "@/components/portfolio/brand-mark";
import { LegalDisclaimer } from "@/components/portfolio/legal-disclaimer";
import { navigation } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="bg-navy border-gold/15 text-ivory border-t">
      <div className="page-shell py-12">
        <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <BrandMark inverted />
            <p className="text-ivory/40 mt-5 max-w-md text-xs leading-5">
              Initial portfolio prototype. All professional information and
              imagery are placeholders pending verification and approval.
            </p>
          </div>
          <nav
            className="flex flex-wrap gap-x-6 gap-y-3"
            aria-label="Footer navigation"
          >
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-ivory/50 hover:text-gold text-[0.65rem] tracking-[0.12em] uppercase transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="border-ivory/10 text-ivory/35 mt-10 flex flex-col gap-4 border-t pt-6 text-[0.65rem] sm:flex-row sm:items-center sm:justify-between">
          <p>© Advocate Name · Placeholder identity</p>
          <LegalDisclaimer triggerClassName="hover:text-gold text-left underline decoration-gold/40 underline-offset-4 transition-colors sm:text-right" />
        </div>
      </div>
    </footer>
  );
}
