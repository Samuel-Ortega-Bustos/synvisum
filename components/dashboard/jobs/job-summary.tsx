"use client"

import { Cpu, Clock, Zap, FileCode, Shield } from "lucide-react"

interface JobSummaryProps {
  gpuType: string | null
  gpuCount: number
  framework: string
  priority: string
  maxRuntime: string
  filesCount: number
  estimatedCost: number
}

const gpuNames: Record<string, string> = {
  "a100-40gb": "NVIDIA A100 40GB",
  "a100-80gb": "NVIDIA A100 80GB",
  "h100": "NVIDIA H100 80GB",
  "rtx4090": "NVIDIA RTX 4090 24GB",
}

const frameworkNames: Record<string, string> = {
  "pytorch": "PyTorch 2.1.0",
  "tensorflow": "TensorFlow 2.15.0",
  "jax": "JAX 0.4.23",
  "custom": "Custom Container",
}

const priorityLabels: Record<string, { name: string; color: string }> = {
  "low": { name: "Low Priority", color: "text-muted-foreground" },
  "standard": { name: "Standard", color: "text-foreground" },
  "high": { name: "High Priority", color: "text-accent" },
}

const runtimeLabels: Record<string, string> = {
  "1h": "1 hour",
  "6h": "6 hours",
  "24h": "24 hours",
  "72h": "72 hours",
  "unlimited": "Unlimited",
}

export function JobSummary({ gpuType, gpuCount, framework, priority, maxRuntime, filesCount, estimatedCost }: JobSummaryProps) {
  return (
    <div className="rounded-xl border border-glass-border bg-glass/60 backdrop-blur-xl p-5 space-y-4">
      <h3 className="text-sm font-medium text-foreground">Job Summary</h3>
      
      <div className="space-y-3">
        {/* GPU Configuration */}
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-secondary/60">
            <Cpu className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
          </div>
          <div className="flex-1">
            <p className="text-xs text-muted-foreground">GPU Configuration</p>
            <p className="text-sm text-foreground">
              {gpuType ? `${gpuCount}x ${gpuNames[gpuType] || gpuType}` : "Not selected"}
            </p>
          </div>
        </div>

        {/* Framework */}
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-secondary/60">
            <FileCode className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
          </div>
          <div className="flex-1">
            <p className="text-xs text-muted-foreground">Framework</p>
            <p className="text-sm text-foreground">
              {framework ? frameworkNames[framework] || framework : "Not selected"}
            </p>
          </div>
        </div>

        {/* Priority */}
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-secondary/60">
            <Zap className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
          </div>
          <div className="flex-1">
            <p className="text-xs text-muted-foreground">Priority Level</p>
            <p className={`text-sm ${priorityLabels[priority]?.color || "text-foreground"}`}>
              {priorityLabels[priority]?.name || "Standard"}
            </p>
          </div>
        </div>

        {/* Max Runtime */}
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-secondary/60">
            <Clock className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
          </div>
          <div className="flex-1">
            <p className="text-xs text-muted-foreground">Max Runtime</p>
            <p className="text-sm text-foreground">
              {runtimeLabels[maxRuntime] || "Not set"}
            </p>
          </div>
        </div>

        {/* Files */}
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-secondary/60">
            <Shield className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
          </div>
          <div className="flex-1">
            <p className="text-xs text-muted-foreground">Training Files</p>
            <p className="text-sm text-foreground">
              {filesCount > 0 ? `${filesCount} file${filesCount > 1 ? "s" : ""} uploaded` : "No files uploaded"}
            </p>
          </div>
        </div>
      </div>

      {/* Cost Estimate */}
      <div className="pt-4 border-t border-glass-border">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-muted-foreground">Estimated Hourly Cost</span>
          <span className="text-lg font-semibold text-foreground">${estimatedCost.toFixed(2)}</span>
        </div>
        <div 
          className="h-1 rounded-full"
          style={{
            background: "linear-gradient(90deg, var(--iridescent-1), var(--iridescent-2), var(--iridescent-3))"
          }}
        />
      </div>
    </div>
  )
}
