import { Header } from "@/components/sites/anthropic-com/header";
import { HeroHeading } from "@/components/sites/anthropic-com/hero-heading";
import { PublicBenefit } from "@/components/sites/anthropic-com/public-benefit";
import { Announcements } from "@/components/sites/anthropic-com/announcements";
import { LearnMore } from "@/components/sites/anthropic-com/learn-more";
import { Footer } from "@/components/sites/anthropic-com/footer";
import { DiagnosticoDemo } from "@/components/sites/syntropic/diagnostico-demo";
import { CookieBanner } from "@/components/sites/anthropic-com/cookie-banner";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <HeroHeading />
        <DiagnosticoDemo />
        <PublicBenefit />
        <Announcements />
        <LearnMore />
      </main>
      <Footer />
      <CookieBanner />
    </>
  );
}
