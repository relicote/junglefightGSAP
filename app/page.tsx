import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { EventsSection } from "@/components/events-section"
import { CombatDivider } from "@/components/combat-divider"
import { FightCardSection } from "@/components/fight-card-section"
import { FightersSection } from "@/components/fighters-section"
import { HighlightReel } from "@/components/highlight-reel"
import { AboutSection } from "@/components/about-section"
import { NewsletterSection } from "@/components/newsletter-section"
import { Footer } from "@/components/footer"
import { ScrollProgress } from "@/components/scroll-progress"

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <HeroSection />
        <EventsSection />
        <CombatDivider />
        <FightCardSection />
        <FightersSection />
        <HighlightReel />
        <AboutSection />
        <NewsletterSection />
      </main>
      <Footer />
    </>
  )
}
