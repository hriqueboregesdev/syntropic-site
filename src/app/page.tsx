import { Header } from "@/components/sites/syntropic/header";
import { HeroHeading } from "@/components/sites/syntropic/hero-heading";
import { PublicBenefit } from "@/components/sites/syntropic/public-benefit";
import { Announcements } from "@/components/sites/syntropic/announcements";
import { LearnMore } from "@/components/sites/syntropic/learn-more";
import { Footer } from "@/components/sites/syntropic/footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <HeroHeading />
        <PublicBenefit />
        <Announcements />
        <LearnMore />
      </main>
      <Footer />
    </>
  );
}
