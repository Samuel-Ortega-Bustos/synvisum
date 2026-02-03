"use client"

import { useEffect, useState } from "react"
import { Play, Pause, Clock, CheckCircle, XCircle, MoreHorizontal } from "lucide-react"

type JobStatus = "running" | "queued" | "completed" | "failed"

interface Job {
  id: string
  name: string
  status: JobStatus
  progress: number
  gpus: number
  runtime: string
  eta: string
}

const initialJobs: Job[] = [
  { id: "job-7842", name: "llama-3-finetune-v2", status: "running", progress: 67, gpus: 4, runtime: "2h 34m", eta: "1h 15m" },
  { id: "job-7841", name: "diffusion-training-xl", status: "running", progress: 34, gpus: 2, runtime: "5h 12m", eta: "4h 30m" },
  { id: "job-7840", name: "embedding-batch-001", status: "queued", progress: 0, gpus: 1, runtime: "-", eta: "~45m" },
  { id: "job-7839", name: "vision-model-eval", status: "completed", progress: 100, gpus: 2, runtime: "3h 22m", eta: "-" },
  { id: "job-7838", name: "rl-agent-training", status: "failed", progress: 45, gpus: 4, runtime: "1h 05m", eta: "-" },
]

const statusConfig: Record<JobStatus, { icon: typeof Play; color: string; bg: string }> = {
  running: { icon: Play, color: "text-green-400", bg: "bg-green-400/10" },
  queued: { icon: Clock, color: "text-yellow-400", bg: "bg-yellow-400/10" },
  completed: { icon: CheckCircle, color: "text-accent", bg: "bg-accent/10" },
  failed: { icon: XCircle, color: "text-red-400", bg: "bg-red-400/10" },
}

export function ActiveJobs() {
  const [jobs, setJobs] = useState(initialJobs)

  useEffect(() => {
    const interval = setInterval(() => {
      setJobs(prev => prev.map(job => {
        if (job.status !== "running") return job
        const newProgress = Math.min(99, job.progress + Math.random() * 2)
        return { ...job, progress: newProgress }
      }))
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="rounded-2xl border border-glass-border bg-glass/80 backdrop-blur-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-sm font-medium text-foreground">Active Jobs</h3>
          <p className="text-xs text-muted-foreground mt-0.5">2 running, 1 queued</p>
        </div>
        <button className="text-xs text-accent hover:underline">View all</button>
      </div>

      <div className="space-y-3">
        {jobs.map((job) => {
          const config = statusConfig[job.status]
          const StatusIcon = config.icon

          return (
            <div 
              key={job.id}
              className="p-4 rounded-xl bg-secondary/30 border border-glass-border hover:bg-secondary/40 transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`p-1.5 rounded-lg ${config.bg}`}>
                    <StatusIcon className={`w-4 h-4 ${config.color}`} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{job.name}</p>
                    <p className="text-xs text-muted-foreground">{job.id}</p>
                  </div>
                </div>
                <button className="p-1 rounded hover:bg-secondary/60 transition-colors">
                  <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>

              {job.status === "running" && (
                <div className="mb-3">
                  <div className="h-1.5 rounded-full bg-secondary/60 overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${job.progress}%`,
                        background: "linear-gradient(90deg, var(--iridescent-1), var(--iridescent-2))"
                      }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{Math.round(job.progress)}% complete</p>
                </div>
              )}

              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span>{job.gpus} GPUs</span>
                <span>Runtime: {job.runtime}</span>
                {job.status === "running" && <span>ETA: {job.eta}</span>}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
