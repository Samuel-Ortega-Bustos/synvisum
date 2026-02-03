import Link from "next/link"
import { SynvisumLogo } from "./synvisum-logo"
import { Button } from "@/components/ui/button"

export function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-auto max-w-7xl px-6 py-4">
        <div className="flex items-center justify-between rounded-full border border-glass-border bg-glass backdrop-blur-xl px-6 py-3">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <SynvisumLogo className="w-8 h-8" />
            <span className="text-lg font-semibold tracking-tight text-foreground">SYNVISUM</span>
          </Link>

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Platform
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Solutions
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Developers
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Pricing
            </a>
          </div>

          {/* CTA */}
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground" asChild>
              <Link href="/dashboard">Sign in</Link>
            </Button>
            <Button 
              size="sm" 
              className="bg-foreground text-background hover:bg-foreground/90 rounded-full px-5"
              asChild
            >
              <Link href="/dashboard">Get Started</Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
