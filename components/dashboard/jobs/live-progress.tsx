"use client"

import { useEffect, useState } from "react"
import { Clock, Target, TrendingUp, Activity } from "lucide-react"

interface ProgressState {
  epoch: number
  totalEpochs: number
  step: number
  totalSteps: number
  loss: number
  accuracy: number
  learningRate: number
  eta: string
  elapsedTime: string
  throughput: number
}

const initialProgress: ProgressState = {
  epoch: 34,
  totalEpochs: 50,
  step: 8420,
  totalSteps: 12500,
  loss: 0.0342,
  accuracy: 91.8,
  learningRate: 0.0001,
  eta: "1h 42m",
  elapsedTime: "2h 41m",
  throughput: 1247,
}

export function LiveProgress() {
  const [progress, setProgress] = useState(initialProgress)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        const newStep = Math.min(prev.totalSteps, prev.step + Math.floor(Math.random() * 15) + 5)
        const stepProgress = newStep / prev.totalSteps
        const newEpoch = Math.floor(stepProgress * prev.totalEpochs)
        
        return {
          ...prev,
          step: newStep,
          epoch: newEpoch,
          loss: Math.max(0.01, prev.loss - (Math.random() * 0.002)),
          accuracy: Math.min(99, prev.accuracy + (Math.random() * 0.3)),
          throughput: Math.round(prev.throughput + (Math.random() - 0.5) * 100),
        }
      })
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  const overallProgress = (progress.step / progress.totalSteps) * 100

  return (
    <div className="rounded-2xl border border-glass-border bg-glass/80 backdrop-blur-xl p-5">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-secondary/60">
            <Activity className="w-5 h-5 text-accent" strokeWidth={1.5} />
          </div>
          <div>
            <h3 className="text-sm font-medium text-foreground">Training Progress</h3>
            <p className="text-xs text-muted-foreground">GPT-4 Fine-tuning Run</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-2xl font-semibold text-foreground">{overallProgress.toFixed(1)}%</p>
          <p className="text-xs text-muted-foreground">Overall Progress</p>
        </div>
      </div>

      {/* Main Progress Bar */}
      <div className="mb-6">
        <div className="h-3 rounded-full bg-secondary/50 overflow-hidden relative">
          <div 
            className="h-full rounded-full transition-all duration-700 relative"
            style={{ 
              width: `${overallProgress}%`,
              background: "linear-gradient(90deg, var(--iridescent-1), var(--iridescent-2), var(--iridescent-3))"
            }}
          >
            {/* Shimmer effect */}
            <div 
              className="absolute inset-0 animate-shimmer"
              style={{
                background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.2) 50%, transparent 100%)",
                backgroundSize: "200% 100%",
              }}
            />
          </div>
        </div>
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-muted-foreground">
            Epoch {progress.epoch}/{progress.totalEpochs}
          </span>
          <span className="text-xs text-muted-foreground">
            Step {progress.step.toLocaleString()}/{progress.totalSteps.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-4 gap-4">
        <div className="p-3 rounded-lg bg-secondary/30 border border-glass-border">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Loss</span>
          </div>
          <p className="text-lg font-semibold text-foreground">{progress.loss.toFixed(4)}</p>
        </div>
        
        <div className="p-3 rounded-lg bg-secondary/30 border border-glass-border">
          <div className="flex items-center gap-2 mb-2">
            <Target className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Accuracy</span>
          </div>
          <p className="text-lg font-semibold text-foreground">{progress.accuracy.toFixed(1)}%</p>
        </div>
        
        <div className="p-3 rounded-lg bg-secondary/30 border border-glass-border">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">ETA</span>
          </div>
          <p className="text-lg font-semibold text-foreground">{progress.eta}</p>
        </div>
        
        <div className="p-3 rounded-lg bg-secondary/30 border border-glass-border">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Throughput</span>
          </div>
          <p className="text-lg font-semibold text-foreground">{progress.throughput}/s</p>
        </div>
      </div>

      {/* Time Stats */}
      <div className="mt-4 pt-4 border-t border-glass-border flex items-center justify-between">
        <div>
          <p className="text-xs text-muted-foreground">Elapsed Time</p>
          <p className="text-sm font-medium text-foreground">{progress.elapsedTime}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Learning Rate</p>
          <p className="text-sm font-medium text-foreground">{progress.learningRate}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Batch Size</p>
          <p className="text-sm font-medium text-foreground">256</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Gradient Steps</p>
          <p className="text-sm font-medium text-foreground">4</p>
        </div>
      </div>
    </div>
  )
}
