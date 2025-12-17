import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { EmergencySection } from "@/components/emergency-section"
import { Footer } from "@/components/footer"
import { SOSButton } from "@/components/sos-button"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <Features />
      <EmergencySection />
      <Footer />
      <SOSButton />
    </main>
  )
}
