"use client"

import { useEffect, useRef, useMemo } from "react"
import { 
  TrendingDown, 
  Clock, 
  Zap, 
  Target,
  BarChart3
} from "lucide-react"

interface MetricData {
  label: string
  value: string
  change: number
  unit: string
  icon: typeof Target
  color: string
  history: number[]
}

interface PerformanceMetricsProps {
  jobName: string
  runtime: string
  gpuCount: number
  framework: string
  progress: number
}

function generateMetrics(runtime: string, progress: number, framework: string): MetricData[] {
  const finalAccuracy = 85 + (progress / 100) * 10
  const finalLoss = 0.1 - (progress / 100) * 0.088
  
  return [
    { 
      label: "Final Accuracy", 
      value: finalAccuracy.toFixed(1), 
      change: Math.round((finalAccuracy - 85) / 85 * 100), 
      unit: "%",
      icon: Target,
      color: "#22c55e",
      history: [85, 87, 89, 91, 92, 93, finalAccuracy - 1, finalAccuracy]
    },
    { 
      label: "Training Loss", 
      value: finalLoss.toFixed(3), 
      change: -Math.round((0.1 - finalLoss) / 0.1 * 100), 
      unit: "",
      icon: TrendingDown,
      color: "#3b82f6",
      history: [0.45, 0.32, 0.21, 0.14, 0.08, 0.04, 0.02, finalLoss]
    },
    { 
      label: "Total Runtime", 
      value: runtime, 
      change: 0, 
      unit: "",
      icon: Clock,
      color: "#a855f7",
      history: []
    },
    { 
      label: "Avg GPU Util", 
      value: "91", 
      change: 5, 
      unit: "%",
      icon: Zap,
      color: "#f59e0b",
      history: [78, 82, 85, 88, 90, 91, 92, 91]
    },
  ]
}

function MiniChart({ data, color }: { data: number[]; color: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || data.length === 0) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    canvas.width = 80 * dpr
    canvas.height = 32 * dpr
    ctx.scale(dpr, dpr)

    const width = 80
    const height = 32
    const padding = 4

    ctx.clearRect(0, 0, width, height)

    const min = Math.min(...data)
    const max = Math.max(...data)
    const range = max - min || 1

    // Draw line with visible color
    ctx.beginPath()
    ctx.strokeStyle = color
    ctx.lineWidth = 2

    data.forEach((point, index) => {
      const x = padding + ((width - padding * 2) / (data.length - 1)) * index
      const y = padding + (height - padding * 2) * (1 - (point - min) / range)
      
      if (index === 0) {
        ctx.moveTo(x, y)
      } else {
        ctx.lineTo(x, y)
      }
    })

    ctx.stroke()

    // Draw endpoint
    const lastX = width - padding
    const lastY = padding + (height - padding * 2) * (1 - (data[data.length - 1] - min) / range)
    
    ctx.beginPath()
    ctx.arc(lastX, lastY, 3, 0, Math.PI * 2)
    ctx.fillStyle = color
    ctx.fill()
  }, [data, color])

  if (data.length === 0) return null

  return <canvas ref={canvasRef} className="w-20 h-8" style={{ display: "block" }} />
}

export function PerformanceMetrics({ jobName, runtime, gpuCount, framework, progress }: PerformanceMetricsProps) {
  const metrics = useMemo(() => generateMetrics(runtime, progress, framework), [runtime, progress, framework])
  
  const totalEpochs = framework === "jax" ? 100 : framework === "tensorflow" ? 30 : 50

  return (
    <div className="rounded-2xl border border-glass-border bg-glass/80 backdrop-blur-xl p-5">
      <div className="flex items-center gap-3 mb-5">
        <div className="p-2 rounded-lg bg-secondary/60">
          <BarChart3 className="w-5 h-5 text-accent" strokeWidth={1.5} />
        </div>
        <div>
          <h3 className="text-sm font-medium text-foreground">Performance Metrics</h3>
          <p className="text-xs text-muted-foreground">{jobName} - Final results</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {metrics.map((metric) => (
          <div 
            key={metric.label}
            className="p-4 rounded-xl bg-secondary/30 border border-glass-border"
          >
            <div className="flex items-start justify-between mb-3">
              <div 
                className="p-2 rounded-lg bg-secondary/60"
                style={{ color: metric.color }}
              >
                <metric.icon className="w-4 h-4" strokeWidth={1.5} />
              </div>
              <MiniChart data={metric.history} color={metric.color} />
            </div>
            
            <p className="text-xs text-muted-foreground mb-1">{metric.label}</p>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-semibold text-foreground">
                {metric.value}
              </span>
              <span className="text-sm text-muted-foreground">{metric.unit}</span>
              {metric.change !== 0 && (
                <span 
                  className={`text-xs font-medium ${
                    metric.change > 0 ? "text-green-400" : "text-blue-400"
                  }`}
                >
                  {metric.change > 0 ? "+" : ""}{metric.change}%
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Additional Stats Row */}
      <div className="mt-4 pt-4 border-t border-glass-border grid grid-cols-4 gap-4">
        <div>
          <p className="text-xs text-muted-foreground mb-1">Epochs</p>
          <p className="text-sm font-medium text-foreground">{totalEpochs} / {totalEpochs}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">GPUs Used</p>
          <p className="text-sm font-medium text-foreground">{gpuCount}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Framework</p>
          <p className="text-sm font-medium text-foreground capitalize">{framework}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Parameters</p>
          <p className="text-sm font-medium text-foreground">1.2B</p>
        </div>
      </div>
    </div>
  )
}
