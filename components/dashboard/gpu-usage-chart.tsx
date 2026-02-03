"use client"

import { useEffect, useState } from "react"
import { Cpu, Zap, Thermometer, MemoryStick } from "lucide-react"

interface GPUData {
  id: string
  name: string
  usage: number
  memory: number
  temp: number
  power: number
}

const initialGPUs: GPUData[] = [
  { id: "gpu-0", name: "NVIDIA H100", usage: 87, memory: 72, temp: 68, power: 420 },
  { id: "gpu-1", name: "NVIDIA H100", usage: 92, memory: 84, temp: 71, power: 445 },
  { id: "gpu-2", name: "NVIDIA H100", usage: 78, memory: 65, temp: 64, power: 380 },
  { id: "gpu-3", name: "NVIDIA A100", usage: 95, memory: 91, temp: 74, power: 290 },
]

function GPUBar({ value, color }: { value: number; color: string }) {
  return (
    <div className="h-1.5 rounded-full bg-secondary/60 overflow-hidden">
      <div 
        className="h-full rounded-full transition-all duration-700"
        style={{
          width: `${value}%`,
          background: color
        }}
      />
    </div>
  )
}

export function GPUUsageChart() {
  const [gpuData, setGpuData] = useState(initialGPUs)

  useEffect(() => {
    const interval = setInterval(() => {
      setGpuData(prev => prev.map(gpu => ({
        ...gpu,
        usage: Math.min(100, Math.max(60, gpu.usage + (Math.random() - 0.5) * 10)),
        memory: Math.min(100, Math.max(50, gpu.memory + (Math.random() - 0.5) * 8)),
        temp: Math.min(85, Math.max(55, gpu.temp + (Math.random() - 0.5) * 4)),
        power: Math.round(gpu.power + (Math.random() - 0.5) * 30)
      })))
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="rounded-2xl border border-glass-border bg-glass/80 backdrop-blur-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-secondary/60">
            <Cpu className="w-5 h-5 text-accent" strokeWidth={1.5} />
          </div>
          <div>
            <h3 className="text-sm font-medium text-foreground">GPU Clusters</h3>
            <p className="text-xs text-muted-foreground">4 GPUs active</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs text-muted-foreground">All online</span>
        </div>
      </div>

      <div className="space-y-4">
        {gpuData.map((gpu) => (
          <div key={gpu.id} className="p-4 rounded-xl bg-secondary/30 border border-glass-border">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-foreground">{gpu.name}</span>
              <span className="text-xs text-muted-foreground">{gpu.id}</span>
            </div>
            
            <div className="grid grid-cols-4 gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Usage</span>
                </div>
                <GPUBar value={gpu.usage} color="var(--iridescent-1)" />
                <span className="text-xs font-medium text-foreground">{Math.round(gpu.usage)}%</span>
              </div>
              
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5">
                  <MemoryStick className="w-3.5 h-3.5 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Memory</span>
                </div>
                <GPUBar value={gpu.memory} color="var(--iridescent-2)" />
                <span className="text-xs font-medium text-foreground">{Math.round(gpu.memory)}%</span>
              </div>
              
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5">
                  <Thermometer className="w-3.5 h-3.5 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Temp</span>
                </div>
                <GPUBar 
                  value={gpu.temp} 
                  color={gpu.temp > 75 ? "oklch(0.65 0.2 25)" : "var(--iridescent-3)"} 
                />
                <span className="text-xs font-medium text-foreground">{Math.round(gpu.temp)}°C</span>
              </div>
              
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Power</span>
                </div>
                <GPUBar value={(gpu.power / 500) * 100} color="var(--chart-4)" />
                <span className="text-xs font-medium text-foreground">{gpu.power}W</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
