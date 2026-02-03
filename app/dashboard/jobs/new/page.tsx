"use client"

import { useState } from "react"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { FileUpload } from "@/components/dashboard/jobs/file-upload"
import { GpuSelector } from "@/components/dashboard/jobs/gpu-selector"
import { JobConfig } from "@/components/dashboard/jobs/job-config"
import { RunButton } from "@/components/dashboard/jobs/run-button"
import { JobSummary } from "@/components/dashboard/jobs/job-summary"

const gpuPricing: Record<string, number> = {
  "a100-40gb": 2.50,
  "a100-80gb": 3.80,
  "h100": 5.20,
  "rtx4090": 0.80,
}

export default function NewJobPage() {
  const [selectedGpu, setSelectedGpu] = useState<string | null>(null)
  const [gpuCount, setGpuCount] = useState(1)
  const [filesUploaded, setFilesUploaded] = useState(0)
  const [config, setConfig] = useState({
    jobName: "",
    framework: "pytorch",
    priority: "standard",
    maxRuntime: "24h",
    autoRestart: true,
  })

  const handleConfigChange = (key: string, value: string | boolean) => {
    setConfig(prev => ({ ...prev, [key]: value }))
  }

  const basePrice = selectedGpu ? gpuPricing[selectedGpu] || 0 : 0
  const priorityMultiplier = config.priority === "high" ? 1.2 : config.priority === "low" ? 0.85 : 1
  const estimatedCost = basePrice * gpuCount * priorityMultiplier

  const canLaunch = selectedGpu && config.jobName.trim() !== "" && config.framework !== ""

  const handleRun = () => {
    // Handle job launch
    console.log("Launching job:", {
      gpu: selectedGpu,
      gpuCount,
      config,
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link 
          href="/dashboard/jobs"
          className="p-2 rounded-lg hover:bg-secondary/40 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-muted-foreground" />
        </Link>
        <div>
          <h1 className="text-2xl font-semibold text-foreground tracking-tight">New Training Job</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Configure and launch your AI training workload</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Left Column - Main Configuration */}
        <div className="col-span-2 space-y-6">
          {/* Step 1: Upload Files */}
          <div className="rounded-2xl border border-glass-border bg-glass/80 backdrop-blur-xl p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                <span className="text-sm font-semibold text-accent">1</span>
              </div>
              <div>
                <h2 className="text-sm font-medium text-foreground">Upload Training Files</h2>
                <p className="text-xs text-muted-foreground">Add your model code, datasets, and configuration files</p>
              </div>
            </div>
            <FileUpload />
          </div>

          {/* Step 2: Select GPU */}
          <div className="rounded-2xl border border-glass-border bg-glass/80 backdrop-blur-xl p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                <span className="text-sm font-semibold text-accent">2</span>
              </div>
              <div>
                <h2 className="text-sm font-medium text-foreground">Select GPU Resources</h2>
                <p className="text-xs text-muted-foreground">Choose the hardware configuration for your training job</p>
              </div>
            </div>
            <GpuSelector 
              selectedGpu={selectedGpu}
              onSelectGpu={setSelectedGpu}
              gpuCount={gpuCount}
              onGpuCountChange={setGpuCount}
            />
          </div>

          {/* Step 3: Configure Job */}
          <div className="rounded-2xl border border-glass-border bg-glass/80 backdrop-blur-xl p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                <span className="text-sm font-semibold text-accent">3</span>
              </div>
              <div>
                <h2 className="text-sm font-medium text-foreground">Configure Job Settings</h2>
                <p className="text-xs text-muted-foreground">Set up framework, priority, and runtime options</p>
              </div>
            </div>
            <JobConfig 
              config={config}
              onConfigChange={handleConfigChange}
            />
          </div>
        </div>

        {/* Right Column - Summary & Launch */}
        <div className="space-y-6">
          <div className="sticky top-24">
            <JobSummary 
              gpuType={selectedGpu}
              gpuCount={gpuCount}
              framework={config.framework}
              priority={config.priority}
              maxRuntime={config.maxRuntime}
              filesCount={filesUploaded}
              estimatedCost={estimatedCost}
            />

            <div className="mt-6">
              <RunButton 
                disabled={!canLaunch}
                onRun={handleRun}
                estimatedCost={`$${estimatedCost.toFixed(2)}`}
              />
            </div>

            {!canLaunch && (
              <p className="text-xs text-muted-foreground text-center mt-3">
                Please complete all required fields to launch
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
