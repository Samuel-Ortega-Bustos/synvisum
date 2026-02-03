"use client"

import { useState, useEffect } from "react"
import { Play, Loader2, CheckCircle, Rocket } from "lucide-react"

type RunState = "idle" | "validating" | "queuing" | "launching" | "success"

interface RunButtonProps {
  disabled?: boolean
  onRun: () => void
  estimatedCost: string
}

const stateConfig: Record<RunState, { text: string; icon: typeof Play }> = {
  idle: { text: "Launch Training Job", icon: Rocket },
  validating: { text: "Validating...", icon: Loader2 },
  queuing: { text: "Queuing Job...", icon: Loader2 },
  launching: { text: "Launching...", icon: Loader2 },
  success: { text: "Job Launched!", icon: CheckCircle },
}

export function RunButton({ disabled, onRun, estimatedCost }: RunButtonProps) {
  const [state, setState] = useState<RunState>("idle")
  const [progress, setProgress] = useState(0)

  const handleClick = async () => {
    if (disabled || state !== "idle") return
    
    setState("validating")
    setProgress(0)
    
    // Simulate validation
    await new Promise(resolve => setTimeout(resolve, 800))
    setProgress(33)
    
    setState("queuing")
    await new Promise(resolve => setTimeout(resolve, 1000))
    setProgress(66)
    
    setState("launching")
    await new Promise(resolve => setTimeout(resolve, 1200))
    setProgress(100)
    
    setState("success")
    onRun()
    
    // Reset after success
    setTimeout(() => {
      setState("idle")
      setProgress(0)
    }, 2000)
  }

  const config = stateConfig[state]
  const Icon = config.icon
  const isLoading = state === "validating" || state === "queuing" || state === "launching"

  return (
    <div className="space-y-4">
      {/* Progress bar during loading */}
      {isLoading && (
        <div className="h-1 rounded-full bg-secondary/60 overflow-hidden">
          <div 
            className="h-full rounded-full transition-all duration-500 ease-out"
            style={{
              width: `${progress}%`,
              background: "linear-gradient(90deg, var(--iridescent-1), var(--iridescent-2), var(--iridescent-3))"
            }}
          />
        </div>
      )}

      <button
        onClick={handleClick}
        disabled={disabled || state !== "idle"}
        className={`
          relative w-full py-4 px-6 rounded-xl font-medium text-sm
          transition-all duration-300 overflow-hidden
          ${disabled 
            ? "bg-secondary/40 text-muted-foreground cursor-not-allowed" 
            : state === "success"
              ? "bg-green-500/20 text-green-400 border border-green-500/30"
              : "bg-foreground text-background hover:opacity-90 active:scale-[0.99]"
          }
        `}
      >
        {/* Holographic shimmer effect */}
        {!disabled && state === "idle" && (
          <div 
            className="absolute inset-0 opacity-30"
            style={{
              background: "linear-gradient(90deg, transparent 0%, var(--iridescent-1) 50%, transparent 100%)",
              animation: "shimmer 2s infinite"
            }}
          />
        )}

        <span className="relative flex items-center justify-center gap-2">
          <Icon className={`w-5 h-5 ${isLoading ? "animate-spin" : ""}`} strokeWidth={1.5} />
          {config.text}
        </span>
      </button>

      {/* Estimated cost */}
      {!disabled && state === "idle" && (
        <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <span>Estimated cost:</span>
          <span className="font-medium text-foreground">{estimatedCost}/hr</span>
        </div>
      )}

      <style jsx>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  )
}
