import { AboutSection } from "@/components/portfolio/about-section";
import { ContactSection } from "@/components/portfolio/contact-section";
import { Hero } from "@/components/portfolio/hero";
import { PracticeAreas } from "@/components/portfolio/practice-areas";
import { QualificationsSection } from "@/components/portfolio/qualifications-section";
import { SiteFooter } from "@/components/portfolio/site-footer";
import { SiteHeader } from "@/components/portfolio/site-header";

export default function Home() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <Hero />
        <AboutSection />
        <PracticeAreas />
        <QualificationsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
