"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { 
  ArrowLeft, 
  Play, 
  Pause, 
  StopCircle, 
  Settings,
  Clock,
  Cpu,
  Zap,
  DollarSign,
  ExternalLink
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { LiveGPUMonitor } from "@/components/dashboard/jobs/live-gpu-monitor"
import { LiveProgress } from "@/components/dashboard/jobs/live-progress"
import { LogsWindow } from "@/components/dashboard/jobs/logs-window"
import { jobsStore, type Job } from "@/lib/jobs-store"

interface JobMonitorContentProps {
  id: string
}

export function JobMonitorContent({ id }: JobMonitorContentProps) {
  const [isPaused, setIsPaused] = useState(false)
  const [job, setJob] = useState<Job | null>(null)

  useEffect(() => {
    const storedJob = jobsStore.getJob(id)
    setJob(storedJob || null)

    const unsubscribe = jobsStore.subscribe(() => {
      const updatedJob = jobsStore.getJob(id)
      setJob(updatedJob || null)
    })

    return unsubscribe
  }, [id])

  const jobData = {
    id,
    name: job?.name || "Unknown Job",
    status: job?.status || "running",
    startedAt: job?.startedAt || "N/A",
    gpuConfig: job ? `${job.gpus}x ${job.gpuType}` : "N/A",
    costPerHour: job?.costPerHour || 0,
    currentCost: job?.cost || 0,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-4">
          <Link 
            href="/dashboard/jobs"
            className="p-2 rounded-lg bg-secondary/40 border border-glass-border hover:bg-secondary/60 transition-colors mt-1"
          >
            <ArrowLeft className="w-5 h-5 text-muted-foreground" />
          </Link>
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-semibold text-foreground">{jobData.name}</h1>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 border border-accent/20">
                <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span className="text-xs font-medium text-accent">Running</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">Job ID: {jobData.id}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="border-glass-border bg-transparent hover:bg-secondary/40"
          >
            <Settings className="w-4 h-4 mr-2" />
            Configure
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsPaused(!isPaused)}
            className="border-glass-border bg-transparent hover:bg-secondary/40"
          >
            {isPaused ? (
              <>
                <Play className="w-4 h-4 mr-2" />
                Resume
              </>
            ) : (
              <>
                <Pause className="w-4 h-4 mr-2" />
                Pause
              </>
            )}
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="border-red-500/30 text-red-400 bg-transparent hover:bg-red-500/10 hover:text-red-400"
          >
            <StopCircle className="w-4 h-4 mr-2" />
            Stop Job
          </Button>
          <Button
            size="sm"
            className="bg-foreground text-background hover:bg-foreground/90"
            asChild
          >
            <Link href={`/dashboard/jobs/${id}/results`}>
              <ExternalLink className="w-4 h-4 mr-2" />
              View Results
            </Link>
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-4 gap-4">
        <div className="p-4 rounded-xl border border-glass-border bg-glass/60 backdrop-blur-xl">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-lg bg-secondary/60">
              <Clock className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
            </div>
            <span className="text-xs text-muted-foreground">Started</span>
          </div>
          <p className="text-sm font-medium text-foreground">{jobData.startedAt}</p>
        </div>

        <div className="p-4 rounded-xl border border-glass-border bg-glass/60 backdrop-blur-xl">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-lg bg-secondary/60">
              <Cpu className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
            </div>
            <span className="text-xs text-muted-foreground">GPU Config</span>
          </div>
          <p className="text-sm font-medium text-foreground">{jobData.gpuConfig}</p>
        </div>

        <div className="p-4 rounded-xl border border-glass-border bg-glass/60 backdrop-blur-xl">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-lg bg-secondary/60">
              <DollarSign className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
            </div>
            <span className="text-xs text-muted-foreground">Cost Rate</span>
          </div>
          <p className="text-sm font-medium text-foreground">${jobData.costPerHour}/hr</p>
        </div>

        <div className="p-4 rounded-xl border border-glass-border bg-glass/60 backdrop-blur-xl relative overflow-hidden">
          <div 
            className="absolute inset-0 opacity-20"
            style={{
              background: "linear-gradient(135deg, var(--iridescent-1), var(--iridescent-2))"
            }}
          />
          <div className="relative">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-secondary/60">
                <Zap className="w-4 h-4 text-accent" strokeWidth={1.5} />
              </div>
              <span className="text-xs text-muted-foreground">Current Cost</span>
            </div>
            <p className="text-xl font-semibold text-foreground">${jobData.currentCost.toFixed(2)}</p>
          </div>
        </div>
      </div>

      {/* Training Progress */}
      <LiveProgress />

      {/* GPU Monitor and Logs */}
      <div className="grid grid-cols-2 gap-6">
        <LiveGPUMonitor />
        <LogsWindow />
      </div>
    </div>
  )
}
