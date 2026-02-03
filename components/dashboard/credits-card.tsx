"use client"

import { Wallet, TrendingUp, ArrowUpRight } from "lucide-react"

export function CreditsCard() {
  return (
    <div className="relative rounded-2xl border border-glass-border bg-glass/80 backdrop-blur-xl p-6 overflow-hidden">
      {/* Holographic accent */}
      <div 
        className="absolute -top-20 -right-20 w-40 h-40 rounded-full opacity-30 blur-3xl"
        style={{
          background: "linear-gradient(135deg, var(--iridescent-1), var(--iridescent-2))"
        }}
      />
      
      <div className="relative">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-secondary/60">
              <Wallet className="w-5 h-5 text-accent" strokeWidth={1.5} />
            </div>
            <span className="text-sm font-medium text-muted-foreground">Credits Balance</span>
          </div>
          <button className="flex items-center gap-1 text-xs text-accent hover:underline">
            Add Credits <ArrowUpRight className="w-3 h-3" />
          </button>
        </div>

        <div className="mb-4">
          <p className="text-3xl font-semibold text-foreground tracking-tight">$12,847.50</p>
          <div className="flex items-center gap-2 mt-1">
            <TrendingUp className="w-4 h-4 text-green-400" />
            <span className="text-sm text-green-400">+$2,340 this month</span>
          </div>
        </div>

        {/* Usage bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Monthly Budget</span>
            <span>$12,847 / $20,000</span>
          </div>
          <div className="h-2 rounded-full bg-secondary/60 overflow-hidden">
            <div 
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: "64%",
                background: "linear-gradient(90deg, var(--iridescent-1), var(--iridescent-2))"
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
