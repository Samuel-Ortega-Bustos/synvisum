"use client"

import { useEffect, useState, useRef } from "react"
import { TrendingUp } from "lucide-react"

export function PerformanceChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [timeRange, setTimeRange] = useState<"1H" | "24H" | "7D" | "30D">("24H")
  const [dataPoints, setDataPoints] = useState<number[]>([])

  useEffect(() => {
    // Generate initial data
    const points = Array.from({ length: 48 }, () => 50 + Math.random() * 40)
    setDataPoints(points)
  }, [timeRange])

  useEffect(() => {
    const interval = setInterval(() => {
      setDataPoints(prev => {
        const newPoints = [...prev.slice(1), prev[prev.length - 1] + (Math.random() - 0.5) * 15]
        return newPoints.map(p => Math.max(20, Math.min(95, p)))
      })
    }, 1500)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || dataPoints.length === 0) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    const rect = canvas.getBoundingClientRect()
    
    canvas.width = rect.width * dpr
    canvas.height = rect.height * dpr
    ctx.scale(dpr, dpr)

    const width = rect.width
    const height = rect.height
    const padding = { top: 20, right: 20, bottom: 30, left: 40 }
    const chartWidth = width - padding.left - padding.right
    const chartHeight = height - padding.top - padding.bottom

    // Clear canvas
    ctx.clearRect(0, 0, width, height)

    // Draw grid lines
    ctx.strokeStyle = "rgba(140, 160, 180, 0.1)"
    ctx.lineWidth = 1

    for (let i = 0; i <= 4; i++) {
      const y = padding.top + (chartHeight / 4) * i
      ctx.beginPath()
      ctx.moveTo(padding.left, y)
      ctx.lineTo(width - padding.right, y)
      ctx.stroke()
    }

    // Y-axis labels
    ctx.fillStyle = "rgba(140, 160, 180, 0.6)"
    ctx.font = "10px Inter"
    ctx.textAlign = "right"
    for (let i = 0; i <= 4; i++) {
      const y = padding.top + (chartHeight / 4) * i
      const value = 100 - i * 25
      ctx.fillText(`${value}%`, padding.left - 8, y + 3)
    }

    // Draw area fill
    const gradient = ctx.createLinearGradient(0, padding.top, 0, height - padding.bottom)
    gradient.addColorStop(0, "rgba(120, 180, 200, 0.3)")
    gradient.addColorStop(0.5, "rgba(120, 180, 200, 0.1)")
    gradient.addColorStop(1, "rgba(120, 180, 200, 0)")

    ctx.beginPath()
    ctx.moveTo(padding.left, height - padding.bottom)

    dataPoints.forEach((point, index) => {
      const x = padding.left + (chartWidth / (dataPoints.length - 1)) * index
      const y = padding.top + chartHeight * (1 - point / 100)
      
      if (index === 0) {
        ctx.lineTo(x, y)
      } else {
        const prevX = padding.left + (chartWidth / (dataPoints.length - 1)) * (index - 1)
        const prevY = padding.top + chartHeight * (1 - dataPoints[index - 1] / 100)
        const cpX = (prevX + x) / 2
        ctx.bezierCurveTo(cpX, prevY, cpX, y, x, y)
      }
    })

    ctx.lineTo(width - padding.right, height - padding.bottom)
    ctx.closePath()
    ctx.fillStyle = gradient
    ctx.fill()

    // Draw line
    const lineGradient = ctx.createLinearGradient(padding.left, 0, width - padding.right, 0)
    lineGradient.addColorStop(0, "rgba(120, 200, 220, 0.8)")
    lineGradient.addColorStop(0.5, "rgba(140, 180, 220, 0.9)")
    lineGradient.addColorStop(1, "rgba(160, 160, 200, 0.8)")

    ctx.beginPath()
    ctx.strokeStyle = lineGradient
    ctx.lineWidth = 2

    dataPoints.forEach((point, index) => {
      const x = padding.left + (chartWidth / (dataPoints.length - 1)) * index
      const y = padding.top + chartHeight * (1 - point / 100)
      
      if (index === 0) {
        ctx.moveTo(x, y)
      } else {
        const prevX = padding.left + (chartWidth / (dataPoints.length - 1)) * (index - 1)
        const prevY = padding.top + chartHeight * (1 - dataPoints[index - 1] / 100)
        const cpX = (prevX + x) / 2
        ctx.bezierCurveTo(cpX, prevY, cpX, y, x, y)
      }
    })

    ctx.stroke()

    // Draw current point
    const lastX = width - padding.right
    const lastY = padding.top + chartHeight * (1 - dataPoints[dataPoints.length - 1] / 100)
    
    ctx.beginPath()
    ctx.arc(lastX, lastY, 4, 0, Math.PI * 2)
    ctx.fillStyle = "rgba(140, 200, 220, 1)"
    ctx.fill()
    
    ctx.beginPath()
    ctx.arc(lastX, lastY, 8, 0, Math.PI * 2)
    ctx.fillStyle = "rgba(140, 200, 220, 0.3)"
    ctx.fill()

  }, [dataPoints])

  const ranges: ("1H" | "24H" | "7D" | "30D")[] = ["1H", "24H", "7D", "30D"]

  return (
    <div className="rounded-2xl border border-glass-border bg-glass/80 backdrop-blur-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-secondary/60">
            <TrendingUp className="w-5 h-5 text-accent" strokeWidth={1.5} />
          </div>
          <div>
            <h3 className="text-sm font-medium text-foreground">System Performance</h3>
            <p className="text-xs text-muted-foreground">Real-time utilization</p>
          </div>
        </div>
        
        <div className="flex items-center gap-1 p-1 rounded-lg bg-secondary/40">
          {ranges.map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                timeRange === range 
                  ? "bg-secondary/80 text-foreground" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      <div className="h-64">
        <canvas 
          ref={canvasRef} 
          className="w-full h-full"
          style={{ display: "block" }}
        />
      </div>
    </div>
  )
}
