import { HolographicBackground } from "@/components/holographic-background"
import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { DashboardPreview } from "@/components/dashboard-preview"
import { FeaturesSection } from "@/components/features-section"
import { Footer } from "@/components/footer"

export default function SynvisumLanding() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      {/* Animated holographic liquid background */}
      <HolographicBackground />
      
      {/* Glass navigation bar */}
      <Navigation />
      
      {/* Hero section with centered logo and glowing typography */}
      <HeroSection />
      
      {/* Dashboard preview section */}
      <section className="relative py-16 px-6">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-widest text-accent mb-4">Real-Time Monitoring</p>
          <h2 
            className="text-2xl md:text-3xl font-bold text-balance"
            style={{
              background: "linear-gradient(180deg, rgba(240, 245, 250, 1) 0%, rgba(180, 190, 200, 0.9) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Complete Visibility Into Your Infrastructure
          </h2>
        </div>
        <DashboardPreview />
      </section>
      
      {/* Features section */}
      <FeaturesSection />
      
      {/* Footer */}
      <Footer />
    </main>
  )
}
