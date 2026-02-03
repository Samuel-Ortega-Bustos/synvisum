import { Cpu, Zap, Shield, Globe } from "lucide-react"

const features = [
  {
    icon: Cpu,
    title: "Distributed Computing",
    description: "Scale seamlessly across thousands of nodes with intelligent workload distribution and automatic failover.",
  },
  {
    icon: Zap,
    title: "Ultra-Low Latency",
    description: "Sub-millisecond response times powered by our proprietary interconnect fabric and edge deployment.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "SOC 2 Type II certified with end-to-end encryption, zero-trust architecture, and compliance automation.",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Deploy workloads to 50+ regions worldwide with automatic geo-routing and data residency controls.",
  },
]

export function FeaturesSection() {
  return (
    <section className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-widest text-accent mb-4">Platform Capabilities</p>
          <h2 
            className="text-3xl md:text-4xl font-bold text-balance"
            style={{
              background: "linear-gradient(180deg, rgba(240, 245, 250, 1) 0%, rgba(180, 190, 200, 0.9) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Built for Performance at Scale
          </h2>
        </div>

        {/* Feature cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative rounded-2xl border border-glass-border bg-glass backdrop-blur-xl p-8 transition-all duration-300 hover:border-accent/30"
            >
              {/* Hover glow effect */}
              <div 
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"
                style={{
                  background: "radial-gradient(ellipse at center, rgba(180, 200, 220, 0.1) 0%, transparent 70%)"
                }}
              />
              
              <div className="flex items-start gap-5">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-secondary/50 border border-glass-border flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-foreground/80" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
