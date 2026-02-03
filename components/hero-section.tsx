import { Button } from "@/components/ui/button"
import { SynvisumLogo } from "./synvisum-logo"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-32 pb-16">
      {/* Centered logo with glow */}
      <div className="relative mb-8">
        <div 
          className="absolute inset-0 blur-2xl opacity-50"
          style={{
            background: "radial-gradient(circle, rgba(180, 200, 220, 0.4) 0%, transparent 70%)"
          }}
        />
        <SynvisumLogo className="w-20 h-20 md:w-28 md:h-28 relative z-10" />
      </div>

      {/* Glowing typography */}
      <h1 
        className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-center mb-6 text-balance"
        style={{
          background: "linear-gradient(180deg, rgba(240, 245, 250, 1) 0%, rgba(180, 190, 200, 0.9) 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          textShadow: "0 0 80px rgba(180, 200, 220, 0.3)",
        }}
      >
        SYNVISUM
      </h1>

      {/* Tagline */}
      <p 
        className="text-lg md:text-xl text-muted-foreground text-center max-w-2xl mb-4 text-balance"
        style={{
          textShadow: "0 0 40px rgba(180, 200, 220, 0.15)",
        }}
      >
        Next-generation high performance computing infrastructure
      </p>

      {/* Subtitle */}
      <p className="text-sm md:text-base text-muted-foreground/70 text-center max-w-xl mb-10 text-pretty">
        Accelerate your most demanding workloads with our distributed compute platform. 
        Built for enterprise-scale AI, scientific research, and real-time analytics.
      </p>

      {/* CTA buttons */}
      <div className="flex flex-col sm:flex-row items-center gap-4 mb-16">
        <Button 
          size="lg" 
          className="bg-foreground text-background hover:bg-foreground/90 rounded-full px-8 h-12 text-base font-medium"
          style={{
            boxShadow: "0 0 30px rgba(180, 200, 220, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)"
          }}
        >
          Start Building
        </Button>
        <Button 
          variant="outline" 
          size="lg" 
          className="rounded-full px-8 h-12 text-base font-medium border-glass-border bg-transparent text-foreground hover:bg-secondary/50"
        >
          View Documentation
        </Button>
      </div>

      {/* Stats */}
      <div className="flex flex-wrap justify-center gap-8 md:gap-16 text-center">
        <div>
          <p 
            className="text-3xl md:text-4xl font-bold"
            style={{
              background: "linear-gradient(180deg, rgba(240, 245, 250, 1) 0%, rgba(180, 190, 200, 0.8) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            10M+
          </p>
          <p className="text-sm text-muted-foreground mt-1">Compute Hours</p>
        </div>
        <div>
          <p 
            className="text-3xl md:text-4xl font-bold"
            style={{
              background: "linear-gradient(180deg, rgba(240, 245, 250, 1) 0%, rgba(180, 190, 200, 0.8) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            99.99%
          </p>
          <p className="text-sm text-muted-foreground mt-1">Uptime SLA</p>
        </div>
        <div>
          <p 
            className="text-3xl md:text-4xl font-bold"
            style={{
              background: "linear-gradient(180deg, rgba(240, 245, 250, 1) 0%, rgba(180, 190, 200, 0.8) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            500+
          </p>
          <p className="text-sm text-muted-foreground mt-1">Enterprise Clients</p>
        </div>
      </div>
    </section>
  )
}
