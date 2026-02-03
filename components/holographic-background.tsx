"use client"

import { useEffect, useRef } from "react"

export function HolographicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationFrameId: number
    let time = 0

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resize()
    window.addEventListener("resize", resize)

    const drawLiquid = () => {
      time += 0.003
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Create dark background gradient
      const bgGradient = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        0,
        canvas.width / 2,
        canvas.height / 2,
        canvas.width * 0.8
      )
      bgGradient.addColorStop(0, "rgba(28, 28, 35, 1)")
      bgGradient.addColorStop(1, "rgba(12, 12, 16, 1)")
      ctx.fillStyle = bgGradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Draw multiple flowing liquid shapes
      for (let i = 0; i < 5; i++) {
        drawLiquidShape(ctx, time, i, canvas.width, canvas.height)
      }

      // Add subtle noise texture
      addNoiseOverlay(ctx, canvas.width, canvas.height)

      animationFrameId = requestAnimationFrame(drawLiquid)
    }

    const drawLiquidShape = (
      ctx: CanvasRenderingContext2D,
      time: number,
      index: number,
      width: number,
      height: number
    ) => {
      const centerX = width / 2 + Math.sin(time * 0.5 + index) * 100
      const centerY = height / 2 + Math.cos(time * 0.3 + index * 0.5) * 80
      const radius = 200 + index * 80 + Math.sin(time + index) * 30

      ctx.save()
      ctx.globalCompositeOperation = "screen"

      // Create holographic gradient
      const gradient = ctx.createRadialGradient(
        centerX - radius * 0.3,
        centerY - radius * 0.3,
        0,
        centerX,
        centerY,
        radius * 1.5
      )

      const hue1 = (200 + index * 40 + time * 20) % 360
      const hue2 = (hue1 + 60) % 360

      gradient.addColorStop(0, `hsla(${hue1}, 40%, 65%, 0.15)`)
      gradient.addColorStop(0.4, `hsla(${hue2}, 35%, 55%, 0.08)`)
      gradient.addColorStop(0.7, `hsla(${hue1 + 30}, 30%, 45%, 0.04)`)
      gradient.addColorStop(1, "transparent")

      ctx.fillStyle = gradient

      // Draw organic blob shape
      ctx.beginPath()
      const points = 8
      for (let j = 0; j <= points * 2; j++) {
        const angle = (j / points) * Math.PI
        const wobble =
          Math.sin(time * 2 + j * 0.5 + index) * 30 +
          Math.cos(time * 1.5 + j * 0.3) * 20
        const r = radius + wobble
        const x = centerX + Math.cos(angle) * r
        const y = centerY + Math.sin(angle) * r * 0.6

        if (j === 0) {
          ctx.moveTo(x, y)
        } else {
          const prevAngle = ((j - 1) / points) * Math.PI
          const prevWobble =
            Math.sin(time * 2 + (j - 1) * 0.5 + index) * 30 +
            Math.cos(time * 1.5 + (j - 1) * 0.3) * 20
          const prevR = radius + prevWobble
          const cpX = centerX + Math.cos((angle + prevAngle) / 2) * (r + prevR) * 0.55
          const cpY = centerY + Math.sin((angle + prevAngle) / 2) * (r + prevR) * 0.33
          ctx.quadraticCurveTo(cpX, cpY, x, y)
        }
      }
      ctx.closePath()
      ctx.fill()

      // Add glass reflection highlight
      const reflectGradient = ctx.createLinearGradient(
        centerX - radius,
        centerY - radius,
        centerX + radius * 0.5,
        centerY + radius * 0.5
      )
      reflectGradient.addColorStop(0, "rgba(255, 255, 255, 0.08)")
      reflectGradient.addColorStop(0.5, "rgba(255, 255, 255, 0.02)")
      reflectGradient.addColorStop(1, "transparent")

      ctx.fillStyle = reflectGradient
      ctx.fill()

      ctx.restore()
    }

    const addNoiseOverlay = (
      ctx: CanvasRenderingContext2D,
      width: number,
      height: number
    ) => {
      const imageData = ctx.getImageData(0, 0, width, height)
      const data = imageData.data

      for (let i = 0; i < data.length; i += 4) {
        const noise = (Math.random() - 0.5) * 8
        data[i] = Math.min(255, Math.max(0, data[i] + noise))
        data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noise))
        data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + noise))
      }

      ctx.putImageData(imageData, 0, 0)
    }

    drawLiquid()

    return () => {
      window.removeEventListener("resize", resize)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10"
      style={{ filter: "blur(60px) saturate(1.2)" }}
    />
  )
}
