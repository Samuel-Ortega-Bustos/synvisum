"use client"

import { useState } from "react"
import { ChevronDown, Info } from "lucide-react"

interface JobConfigProps {
  config: {
    jobName: string
    framework: string
    priority: string
    maxRuntime: string
    autoRestart: boolean
  }
  onConfigChange: (key: string, value: string | boolean) => void
}

const frameworks = [
  { id: "pytorch", name: "PyTorch", version: "2.1.0" },
  { id: "tensorflow", name: "TensorFlow", version: "2.15.0" },
  { id: "jax", name: "JAX", version: "0.4.23" },
  { id: "custom", name: "Custom Container", version: "" },
]

const priorities = [
  { id: "low", name: "Low", description: "Best price, may be preempted" },
  { id: "standard", name: "Standard", description: "Balanced cost and reliability" },
  { id: "high", name: "High", description: "Priority scheduling, +20% cost" },
]

const runtimes = [
  { id: "1h", name: "1 hour" },
  { id: "6h", name: "6 hours" },
  { id: "24h", name: "24 hours" },
  { id: "72h", name: "72 hours" },
  { id: "unlimited", name: "Unlimited" },
]

export function JobConfig({ config, onConfigChange }: JobConfigProps) {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  return (
    <div className="space-y-4">
      {/* Job Name */}
      <div>
        <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider block mb-2">
          Job Name
        </label>
        <input
          type="text"
          value={config.jobName}
          onChange={(e) => onConfigChange("jobName", e.target.value)}
          placeholder="my-training-job"
          className="w-full px-4 py-3 rounded-lg border border-glass-border bg-secondary/20 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-accent focus:bg-secondary/30 transition-colors"
        />
      </div>

      {/* Framework Select */}
      <div>
        <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider block mb-2">
          Framework
        </label>
        <div className="relative">
          <button
            onClick={() => setOpenDropdown(openDropdown === "framework" ? null : "framework")}
            className="w-full px-4 py-3 rounded-lg border border-glass-border bg-secondary/20 text-left flex items-center justify-between hover:bg-secondary/30 transition-colors"
          >
            <span className="text-sm text-foreground">
              {frameworks.find(f => f.id === config.framework)?.name || "Select framework"}
              {frameworks.find(f => f.id === config.framework)?.version && (
                <span className="text-muted-foreground ml-2">
                  v{frameworks.find(f => f.id === config.framework)?.version}
                </span>
              )}
            </span>
            <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${openDropdown === "framework" ? "rotate-180" : ""}`} />
          </button>
          
          {openDropdown === "framework" && (
            <div className="absolute top-full left-0 right-0 mt-2 rounded-lg border border-glass-border bg-card backdrop-blur-xl z-10 overflow-hidden">
              {frameworks.map((fw) => (
                <button
                  key={fw.id}
                  onClick={() => {
                    onConfigChange("framework", fw.id)
                    setOpenDropdown(null)
                  }}
                  className={`w-full px-4 py-3 text-left text-sm hover:bg-secondary/40 transition-colors flex items-center justify-between ${config.framework === fw.id ? "bg-secondary/30 text-foreground" : "text-muted-foreground"}`}
                >
                  <span>{fw.name}</span>
                  {fw.version && <span className="text-xs text-muted-foreground">v{fw.version}</span>}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Priority Select */}
      <div>
        <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider block mb-2">
          Priority
        </label>
        <div className="grid grid-cols-3 gap-2">
          {priorities.map((p) => (
            <button
              key={p.id}
              onClick={() => onConfigChange("priority", p.id)}
              className={`
                p-3 rounded-lg border text-center transition-all duration-200
                ${config.priority === p.id 
                  ? "border-accent bg-accent/5" 
                  : "border-glass-border bg-secondary/20 hover:bg-secondary/30"
                }
              `}
            >
              <p className={`text-sm font-medium ${config.priority === p.id ? "text-foreground" : "text-muted-foreground"}`}>
                {p.name}
              </p>
              <p className="text-xs text-muted-foreground/70 mt-0.5">{p.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Max Runtime */}
      <div>
        <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider block mb-2">
          Max Runtime
        </label>
        <div className="relative">
          <button
            onClick={() => setOpenDropdown(openDropdown === "runtime" ? null : "runtime")}
            className="w-full px-4 py-3 rounded-lg border border-glass-border bg-secondary/20 text-left flex items-center justify-between hover:bg-secondary/30 transition-colors"
          >
            <span className="text-sm text-foreground">
              {runtimes.find(r => r.id === config.maxRuntime)?.name || "Select runtime"}
            </span>
            <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${openDropdown === "runtime" ? "rotate-180" : ""}`} />
          </button>
          
          {openDropdown === "runtime" && (
            <div className="absolute top-full left-0 right-0 mt-2 rounded-lg border border-glass-border bg-card backdrop-blur-xl z-10 overflow-hidden">
              {runtimes.map((rt) => (
                <button
                  key={rt.id}
                  onClick={() => {
                    onConfigChange("maxRuntime", rt.id)
                    setOpenDropdown(null)
                  }}
                  className={`w-full px-4 py-3 text-left text-sm hover:bg-secondary/40 transition-colors ${config.maxRuntime === rt.id ? "bg-secondary/30 text-foreground" : "text-muted-foreground"}`}
                >
                  {rt.name}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Auto Restart Toggle */}
      <div className="flex items-center justify-between p-4 rounded-lg border border-glass-border bg-secondary/20">
        <div className="flex items-center gap-3">
          <div>
            <p className="text-sm font-medium text-foreground">Auto-restart on failure</p>
            <p className="text-xs text-muted-foreground">Automatically restart job if it fails due to hardware issues</p>
          </div>
        </div>
        <button
          onClick={() => onConfigChange("autoRestart", !config.autoRestart)}
          className={`
            relative w-12 h-6 rounded-full transition-colors duration-200
            ${config.autoRestart ? "bg-accent" : "bg-secondary/60"}
          `}
        >
          <div className={`
            absolute top-1 w-4 h-4 rounded-full bg-foreground transition-all duration-200
            ${config.autoRestart ? "left-7" : "left-1"}
          `} />
        </button>
      </div>
    </div>
  )
}
