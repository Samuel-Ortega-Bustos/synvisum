"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { 
  ArrowLeft, 
  CheckCircle, 
  Download, 
  Share2, 
  RotateCcw,
  Clock,
  Cpu,
  Zap,
  FileArchive
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { OutputFiles } from "@/components/dashboard/jobs/output-files"
import { PerformanceMetrics } from "@/components/dashboard/jobs/performance-metrics"
import { jobsStore, type Job } from "@/lib/jobs-store"

interface JobResultsContentProps {
  id: string
}

export function JobResultsContent({ id }: JobResultsContentProps) {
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
    status: job?.status || "completed",
    completedAt: job?.completedAt || "N/A",
    duration: job?.runtime || "N/A",
    gpuConfig: job ? `${job.gpus}x ${job.gpuType}` : "N/A",
    totalCost: job?.cost || 0,
    creditsUsed: job ? Math.round(job.cost * 10) : 0,
    outputSize: job?.outputSize || "N/A",
    outputFiles: job?.outputFiles || 0,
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
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20">
                <CheckCircle className="w-3.5 h-3.5 text-green-400" />
                <span className="text-xs font-medium text-green-400">Completed</span>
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
            <RotateCcw className="w-4 h-4 mr-2" />
            Rerun Job
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="border-glass-border bg-transparent hover:bg-secondary/40"
          >
            <Share2 className="w-4 h-4 mr-2" />
            Share
          </Button>
          <Button
            size="sm"
            className="bg-foreground text-background hover:bg-foreground/90"
          >
            <Download className="w-4 h-4 mr-2" />
            Download All
          </Button>
        </div>
      </div>

      {/* Job Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        <div className="p-4 rounded-xl border border-glass-border bg-glass/60 backdrop-blur-xl">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-lg bg-secondary/60">
              <Clock className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
            </div>
            <span className="text-xs text-muted-foreground">Duration</span>
          </div>
          <p className="text-lg font-semibold text-foreground">{jobData.duration}</p>
          <p className="text-xs text-muted-foreground mt-1">Completed {jobData.completedAt}</p>
        </div>

        <div className="p-4 rounded-xl border border-glass-border bg-glass/60 backdrop-blur-xl">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-lg bg-secondary/60">
              <Cpu className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
            </div>
            <span className="text-xs text-muted-foreground">GPU Config</span>
          </div>
          <p className="text-lg font-semibold text-foreground">{jobData.gpuConfig}</p>
          <p className="text-xs text-muted-foreground mt-1">High Performance Tier</p>
        </div>

        <div className="p-4 rounded-xl border border-glass-border bg-glass/60 backdrop-blur-xl">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-lg bg-secondary/60">
              <Zap className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
            </div>
            <span className="text-xs text-muted-foreground">Credits Used</span>
          </div>
          <p className="text-lg font-semibold text-foreground">{jobData.creditsUsed.toLocaleString()}</p>
          <p className="text-xs text-muted-foreground mt-1">${jobData.totalCost.toFixed(2)} USD</p>
        </div>

        <div className="p-4 rounded-xl border border-glass-border bg-glass/60 backdrop-blur-xl">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-lg bg-secondary/60">
              <FileArchive className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
            </div>
            <span className="text-xs text-muted-foreground">Output Size</span>
          </div>
          <p className="text-lg font-semibold text-foreground">{jobData.outputSize}</p>
          <p className="text-xs text-muted-foreground mt-1">{jobData.outputFiles} files generated</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-3 gap-6">
        {/* Output Files - 2 columns */}
        <div className="col-span-2">
          <OutputFiles />
        </div>

        {/* Performance Metrics - 1 column */}
        <div>
          <PerformanceMetrics 
            jobName={jobData.name}
            runtime={jobData.duration}
            gpuCount={job?.gpus || 1}
            framework={job?.framework || "pytorch"}
            progress={job?.progress || 100}
          />
        </div>
      </div>
    </div>
  )
}
