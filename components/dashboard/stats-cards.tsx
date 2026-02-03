"use client"

import { useEffect, useState } from "react"
import { Activity, Cpu, Zap, Clock } from "lucide-react"

interface StatCardProps {
  icon: typeof Activity
  label: string
  value: string
  subvalue: string
  trend?: { value: string; positive: boolean }
  accentColor: string
}

function StatCard({ icon: Icon, label, value, subvalue, trend, accentColor }: StatCardProps) {
  return (
    <div className="relative rounded-xl border border-glass-border bg-glass/80 backdrop-blur-xl p-5 overflow-hidden">
      {/* Subtle glow */}
      <div 
        className="absolute -top-10 -right-10 w-24 h-24 rounded-full opacity-20 blur-2xl"
        style={{ background: accentColor }}
      />
      
      <div className="relative">
        <div className="flex items-center justify-between mb-3">
          <div className="p-2 rounded-lg bg-secondary/60">
            <Icon className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
          </div>
          {trend && (
            <span className={`text-xs font-medium ${trend.positive ? "text-green-400" : "text-red-400"}`}>
              {trend.positive ? "+" : ""}{trend.value}
            </span>
          )}
        </div>
        
        <p className="text-2xl font-semibold text-foreground tracking-tight">{value}</p>
        <p className="text-xs text-muted-foreground mt-1">{label}</p>
        <p className="text-xs text-muted-foreground/70 mt-0.5">{subvalue}</p>
      </div>
    </div>
  )
}

export function StatsCards() {
  const [stats, setStats] = useState({
    computeUnits: 847234,
    activeGpus: 2048,
    throughput: 9.4,
    uptime: 99.97
  })

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        computeUnits: prev.computeUnits + Math.floor(Math.random() * 100),
        activeGpus: prev.activeGpus + Math.floor((Math.random() - 0.5) * 10),
        throughput: Math.round((prev.throughput + (Math.random() - 0.5) * 0.3) * 10) / 10,
        uptime: prev.uptime
      }))
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="grid grid-cols-4 gap-4">
      <StatCard
        icon={Cpu}
        label="Compute Units"
        value={stats.computeUnits.toLocaleString()}
        subvalue="Total processed today"
        trend={{ value: "12.4%", positive: true }}
        accentColor="var(--iridescent-1)"
      />
      <StatCard
        icon={Activity}
        label="Active GPUs"
        value={stats.activeGpus.toLocaleString()}
        subvalue="Across 12 clusters"
        trend={{ value: "8.2%", positive: true }}
        accentColor="var(--iridescent-2)"
      />
      <StatCard
        icon={Zap}
        label="Throughput"
        value={`${stats.throughput} PB/s`}
        subvalue="Peak performance"
        trend={{ value: "15.7%", positive: true }}
        accentColor="var(--iridescent-3)"
      />
      <StatCard
        icon={Clock}
        label="Uptime"
        value={`${stats.uptime}%`}
        subvalue="Last 30 days"
        accentColor="var(--chart-4)"
      />
    </div>
  )
}
