"use client"

import { useEffect, useState } from "react"
import { Cpu, Activity } from "lucide-react"

interface GPUState {
  id: number
  name: string
  utilization: number
  memory: number
  status: "healthy" | "warm" | "hot"
}

const initialGPUs: GPUState[] = [
  { id: 0, name: "H100 80GB", utilization: 94, memory: 85, status: "healthy" },
  { id: 1, name: "H100 80GB", utilization: 91, memory: 90, status: "healthy" },
  { id: 2, name: "H100 80GB", utilization: 96, memory: 88, status: "warm" },
  { id: 3, name: "H100 80GB", utilization: 89, memory: 81, status: "healthy" },
]

function CircularProgress({ value, size = 80, strokeWidth = 6, color }: { value: number; size?: number; strokeWidth?: number; color: string }) {
  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const offset = circumference - (value / 100) * circumference

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--secondary)"
          strokeWidth={strokeWidth}
          opacity={0.4}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-700"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-lg font-semibold text-foreground">{Math.round(value)}%</span>
      </div>
    </div>
  )
}

function StatBar({ value, max, color, label, unit }: { value: number; max: number; color: string; label: string; unit: string }) {
  const percentage = (value / max) * 100
  
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">{label}</span>
        <span className="text-xs font-medium text-foreground">{value}{unit}</span>
      </div>
      <div className="h-1.5 rounded-full bg-secondary/50 overflow-hidden">
        <div 
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${percentage}%`, background: color }}
        />
      </div>
    </div>
  )
}

export function LiveGPUMonitor() {
  const [gpus, setGpus] = useState(initialGPUs)

  useEffect(() => {
    const interval = setInterval(() => {
      setGpus(prev => prev.map(gpu => {
        const newUtil = Math.min(100, Math.max(75, gpu.utilization + (Math.random() - 0.5) * 8))
        const newMem = Math.min(98, Math.max(70, gpu.memory + (Math.random() - 0.5) * 4))
        const status: GPUState["status"] = newUtil > 95 ? "warm" : newUtil > 98 ? "hot" : "healthy"
        return {
          ...gpu,
          utilization: Math.round(newUtil),
          memory: Math.round(newMem),
          status
        }
      }))
    }, 1500)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="rounded-2xl border border-glass-border bg-glass/80 backdrop-blur-xl p-5">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-secondary/60">
            <Cpu className="w-5 h-5 text-accent" strokeWidth={1.5} />
          </div>
          <div>
            <h3 className="text-sm font-medium text-foreground">Live GPU Monitor</h3>
            <p className="text-xs text-muted-foreground">4 GPUs allocated</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-green-400 animate-pulse" />
          <span className="text-xs text-green-400">Real-time</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {gpus.map((gpu) => (
          <div 
            key={gpu.id}
            className="p-4 rounded-xl bg-secondary/30 border border-glass-border"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <CircularProgress 
                    value={gpu.utilization} 
                    size={52} 
                    strokeWidth={4}
                    color="var(--iridescent-1)" 
                  />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">GPU {gpu.id}</p>
                  <p className="text-xs text-muted-foreground">{gpu.name}</p>
                </div>
              </div>
              <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                gpu.status === "healthy" 
                  ? "bg-green-500/10 text-green-400 border border-green-500/20" 
                  : gpu.status === "warm"
                  ? "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"
                  : "bg-red-500/10 text-red-400 border border-red-500/20"
              }`}>
                {gpu.status === "healthy" ? "Healthy" : gpu.status === "warm" ? "Warm" : "Hot"}
              </div>
            </div>

            <div className="space-y-3">
              <StatBar 
                value={gpu.memory} 
                max={100} 
                color="var(--iridescent-2)"
                label="Memory"
                unit="%"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
