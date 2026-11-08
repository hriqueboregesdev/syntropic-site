import { Header } from "@/components/sites/anthropic-com/header";
import { HeroHeading } from "@/components/sites/anthropic-com/hero-heading";
import { PublicBenefit } from "@/components/sites/anthropic-com/public-benefit";
import { Announcements } from "@/components/sites/anthropic-com/announcements";
import { LearnMore } from "@/components/sites/anthropic-com/learn-more";
import { Footer } from "@/components/sites/anthropic-com/footer";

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
