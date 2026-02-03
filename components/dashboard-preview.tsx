"use client"

import { useEffect, useState } from "react"

function AnimatedBar({ delay, maxHeight }: { delay: number; maxHeight: number }) {
  const [height, setHeight] = useState(20)

  useEffect(() => {
    const interval = setInterval(() => {
      setHeight(Math.random() * maxHeight + 20)
    }, 1500 + delay * 200)

    const timeout = setTimeout(() => {
      setHeight(Math.random() * maxHeight + 20)
    }, delay * 100)

    return () => {
      clearInterval(interval)
      clearTimeout(timeout)
    }
  }, [delay, maxHeight])

  return (
    <div
      className="w-full rounded-sm transition-all duration-700 ease-out"
      style={{
        height: `${height}%`,
        background: `linear-gradient(180deg, rgba(180, 200, 220, 0.6) 0%, rgba(140, 160, 180, 0.3) 100%)`,
      }}
    />
  )
}

function MetricCard({ label, value, trend }: { label: string; value: string; trend: string }) {
  return (
    <div className="rounded-lg bg-secondary/40 p-3 backdrop-blur-sm border border-glass-border">
      <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{label}</p>
      <p className="text-lg font-semibold text-foreground mt-1">{value}</p>
      <p className="text-[10px] text-accent mt-0.5">{trend}</p>
    </div>
  )
}

export function DashboardPreview() {
  return (
    <div className="relative w-full max-w-4xl mx-auto">
      {/* Glow effect behind dashboard */}
      <div 
        className="absolute inset-0 -z-10 blur-3xl opacity-30"
        style={{
          background: "radial-gradient(ellipse at center, rgba(180, 200, 220, 0.3) 0%, transparent 70%)"
        }}
      />
      
      {/* Main dashboard container */}
      <div className="rounded-2xl border border-glass-border bg-glass backdrop-blur-xl p-6 shadow-2xl">
        {/* Dashboard header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-muted-foreground/30" />
              <div className="w-3 h-3 rounded-full bg-muted-foreground/30" />
              <div className="w-3 h-3 rounded-full bg-muted-foreground/30" />
            </div>
            <span className="text-sm text-muted-foreground font-medium">SYNVISUM Console</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-accent">Live</span>
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          </div>
        </div>

        {/* Metrics row */}
        <div className="grid grid-cols-4 gap-3 mb-6">
          <MetricCard label="Compute Units" value="847K" trend="+12.4%" />
          <MetricCard label="Active Nodes" value="2,048" trend="+8.2%" />
          <MetricCard label="Throughput" value="9.4 PB/s" trend="+15.7%" />
          <MetricCard label="Efficiency" value="99.97%" trend="+0.02%" />
        </div>

        {/* Chart area */}
        <div className="rounded-xl bg-secondary/30 p-4 border border-glass-border">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs text-muted-foreground uppercase tracking-wider">Processing Load</span>
            <div className="flex gap-4 text-xs text-muted-foreground">
              <span>1H</span>
              <span className="text-foreground">24H</span>
              <span>7D</span>
              <span>30D</span>
            </div>
          </div>
          
          {/* Animated bar chart */}
          <div className="h-32 flex items-end gap-1">
            {Array.from({ length: 24 }).map((_, i) => (
              <AnimatedBar key={i} delay={i} maxHeight={80} />
            ))}
          </div>
          
          {/* Time labels */}
          <div className="flex justify-between mt-2 text-[10px] text-muted-foreground">
            <span>00:00</span>
            <span>06:00</span>
            <span>12:00</span>
            <span>18:00</span>
            <span>Now</span>
          </div>
        </div>

        {/* Bottom status row */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-glass-border">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400" />
              <span className="text-xs text-muted-foreground">All systems operational</span>
            </div>
          </div>
          <span className="text-xs text-muted-foreground">Last updated: Just now</span>
        </div>
      </div>
    </div>
  )
}
