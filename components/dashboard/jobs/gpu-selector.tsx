"use client"

import { useState } from "react"
import { Cpu, Zap, CheckCircle } from "lucide-react"

interface GpuOption {
  id: string
  name: string
  memory: string
  performance: string
  available: number
  pricePerHour: number
  recommended?: boolean
}

const gpuOptions: GpuOption[] = [
  { 
    id: "a100-40gb", 
    name: "NVIDIA A100", 
    memory: "40 GB", 
    performance: "19.5 TFLOPS", 
    available: 128, 
    pricePerHour: 2.50,
    recommended: true 
  },
  { 
    id: "a100-80gb", 
    name: "NVIDIA A100", 
    memory: "80 GB", 
    performance: "19.5 TFLOPS", 
    available: 64, 
    pricePerHour: 3.80 
  },
  { 
    id: "h100", 
    name: "NVIDIA H100", 
    memory: "80 GB", 
    performance: "67 TFLOPS", 
    available: 32, 
    pricePerHour: 5.20 
  },
  { 
    id: "rtx4090", 
    name: "NVIDIA RTX 4090", 
    memory: "24 GB", 
    performance: "82.6 TFLOPS", 
    available: 256, 
    pricePerHour: 0.80 
  },
]

interface GpuSelectorProps {
  selectedGpu: string | null
  onSelectGpu: (id: string) => void
  gpuCount: number
  onGpuCountChange: (count: number) => void
}

export function GpuSelector({ selectedGpu, onSelectGpu, gpuCount, onGpuCountChange }: GpuSelectorProps) {
  const selectedOption = gpuOptions.find(g => g.id === selectedGpu)

  return (
    <div className="space-y-4">
      <div>
        <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Select GPU Type
        </label>
      </div>

      {/* GPU Options Grid */}
      <div className="grid grid-cols-2 gap-3">
        {gpuOptions.map((gpu) => (
          <button
            key={gpu.id}
            onClick={() => onSelectGpu(gpu.id)}
            className={`
              relative p-4 rounded-xl border text-left transition-all duration-200
              ${selectedGpu === gpu.id 
                ? "border-accent bg-accent/5" 
                : "border-glass-border bg-secondary/20 hover:bg-secondary/30 hover:border-muted-foreground/50"
              }
            `}
          >
            {/* Recommended badge */}
            {gpu.recommended && (
              <div className="absolute -top-2 -right-2 px-2 py-0.5 rounded-full text-[10px] font-medium bg-accent/20 text-accent border border-accent/30">
                Recommended
              </div>
            )}

            {/* Selected indicator */}
            {selectedGpu === gpu.id && (
              <div className="absolute top-3 right-3">
                <CheckCircle className="w-4 h-4 text-accent" />
              </div>
            )}

            <div className="flex items-start gap-3">
              <div className={`
                p-2 rounded-lg transition-colors
                ${selectedGpu === gpu.id ? "bg-accent/20" : "bg-secondary/60"}
              `}>
                <Cpu className={`w-5 h-5 ${selectedGpu === gpu.id ? "text-accent" : "text-muted-foreground"}`} strokeWidth={1.5} />
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">{gpu.name}</p>
                <p className="text-xs text-muted-foreground">{gpu.memory} HBM</p>
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-glass-border/50 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Zap className="w-3 h-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">{gpu.performance}</span>
              </div>
              <span className="text-xs font-medium text-foreground">${gpu.pricePerHour.toFixed(2)}/hr</span>
            </div>

            <div className="mt-2 flex items-center gap-1.5">
              <div className={`w-1.5 h-1.5 rounded-full ${gpu.available > 50 ? "bg-green-400" : gpu.available > 10 ? "bg-yellow-400" : "bg-red-400"}`} />
              <span className="text-xs text-muted-foreground">{gpu.available} available</span>
            </div>
          </button>
        ))}
      </div>

      {/* GPU Count Selector */}
      {selectedGpu && (
        <div className="p-4 rounded-xl border border-glass-border bg-secondary/20">
          <div className="flex items-center justify-between mb-3">
            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Number of GPUs
            </label>
            {selectedOption && (
              <span className="text-xs text-muted-foreground">
                Max: {Math.min(selectedOption.available, 8)}
              </span>
            )}
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={() => onGpuCountChange(Math.max(1, gpuCount - 1))}
              disabled={gpuCount <= 1}
              className="w-10 h-10 rounded-lg border border-glass-border bg-secondary/40 text-foreground hover:bg-secondary/60 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              -
            </button>
            
            <div className="flex-1 relative">
              <input
                type="range"
                min={1}
                max={selectedOption ? Math.min(selectedOption.available, 8) : 8}
                value={gpuCount}
                onChange={(e) => onGpuCountChange(parseInt(e.target.value))}
                className="w-full h-2 rounded-full appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, var(--iridescent-1) 0%, var(--iridescent-2) ${(gpuCount / 8) * 100}%, var(--secondary) ${(gpuCount / 8) * 100}%, var(--secondary) 100%)`
                }}
              />
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 px-2 py-1 rounded bg-secondary/80 text-sm font-medium text-foreground">
                {gpuCount}
              </div>
            </div>
            
            <button
              onClick={() => onGpuCountChange(Math.min(selectedOption ? Math.min(selectedOption.available, 8) : 8, gpuCount + 1))}
              disabled={gpuCount >= (selectedOption ? Math.min(selectedOption.available, 8) : 8)}
              className="w-10 h-10 rounded-lg border border-glass-border bg-secondary/40 text-foreground hover:bg-secondary/60 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              +
            </button>
          </div>

          {selectedOption && (
            <div className="mt-4 pt-4 border-t border-glass-border/50 flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Estimated cost</span>
              <span className="text-sm font-semibold text-foreground">
                ${(selectedOption.pricePerHour * gpuCount).toFixed(2)}/hr
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
