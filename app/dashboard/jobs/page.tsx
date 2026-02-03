"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { 
  Plus, 
  Play, 
  Clock, 
  CheckCircle, 
  XCircle, 
  MoreHorizontal,
  Filter,
  Search,
  ArrowUpDown,
  Cpu
} from "lucide-react"
import { jobsStore, type Job, type JobStatus } from "@/lib/jobs-store"

const statusConfig: Record<JobStatus, { icon: typeof Play; color: string; bg: string; label: string }> = {
  running: { icon: Play, color: "text-green-400", bg: "bg-green-400/10", label: "Running" },
  queued: { icon: Clock, color: "text-yellow-400", bg: "bg-yellow-400/10", label: "Queued" },
  completed: { icon: CheckCircle, color: "text-accent", bg: "bg-accent/10", label: "Completed" },
  failed: { icon: XCircle, color: "text-red-400", bg: "bg-red-400/10", label: "Failed" },
}

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<JobStatus | "all">("all")

  // Load jobs from store and subscribe to updates
  useEffect(() => {
    setJobs(jobsStore.getJobs())
    
    const unsubscribe = jobsStore.subscribe(() => {
      setJobs(jobsStore.getJobs())
    })
    
    return unsubscribe
  }, [])

  // Simulate running jobs progress
  useEffect(() => {
    const interval = setInterval(() => {
      setJobs(prev => prev.map(job => {
        if (job.status !== "running") return job
        const newProgress = Math.min(99, job.progress + Math.random() * 0.5)
        return { ...job, progress: newProgress }
      }))
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          job.id.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || job.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const statusCounts = {
    running: jobs.filter(j => j.status === "running").length,
    queued: jobs.filter(j => j.status === "queued").length,
    completed: jobs.filter(j => j.status === "completed").length,
    failed: jobs.filter(j => j.status === "failed").length,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground tracking-tight">Training Jobs</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Manage and monitor your AI training workloads</p>
        </div>
        <Link
          href="/dashboard/jobs/new"
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-foreground text-background font-medium text-sm hover:opacity-90 transition-all"
        >
          <Plus className="w-4 h-4" strokeWidth={2} />
          New Job
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {(["running", "queued", "completed", "failed"] as JobStatus[]).map((status) => {
          const config = statusConfig[status]
          const StatusIcon = config.icon
          return (
            <button
              key={status}
              onClick={() => setStatusFilter(statusFilter === status ? "all" : status)}
              className={`
                p-4 rounded-xl border text-left transition-all
                ${statusFilter === status 
                  ? "border-accent bg-accent/5" 
                  : "border-glass-border bg-glass/80 hover:bg-glass"
                }
              `}
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${config.bg}`}>
                  <StatusIcon className={`w-4 h-4 ${config.color}`} />
                </div>
                <div>
                  <p className="text-2xl font-semibold text-foreground">{statusCounts[status]}</p>
                  <p className="text-xs text-muted-foreground capitalize">{config.label}</p>
                </div>
              </div>
            </button>
          )
        })}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search jobs by name or ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-glass-border bg-secondary/20 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-accent focus:bg-secondary/30 transition-colors text-sm"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-glass-border bg-secondary/20 text-muted-foreground hover:text-foreground hover:bg-secondary/30 transition-colors text-sm">
          <Filter className="w-4 h-4" />
          Filters
        </button>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-glass-border bg-secondary/20 text-muted-foreground hover:text-foreground hover:bg-secondary/30 transition-colors text-sm">
          <ArrowUpDown className="w-4 h-4" />
          Sort
        </button>
      </div>

      {/* Jobs Table */}
      <div className="rounded-2xl border border-glass-border bg-glass/80 backdrop-blur-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-glass-border">
              <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-6 py-4">Job</th>
              <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-6 py-4">Status</th>
              <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-6 py-4">GPU</th>
              <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-6 py-4">Runtime</th>
              <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-6 py-4">Cost</th>
              <th className="text-right text-xs font-medium text-muted-foreground uppercase tracking-wider px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredJobs.map((job) => {
              const config = statusConfig[job.status]
              const StatusIcon = config.icon

              return (
                <tr key={job.id} className="border-b border-glass-border/50 hover:bg-secondary/20 transition-colors">
                  <td className="px-6 py-4">
                    <Link 
                      href={job.status === "completed" ? `/dashboard/jobs/${job.id}/results` : `/dashboard/jobs/${job.id}`}
                      className="block group"
                    >
                      <p className="text-sm font-medium text-foreground group-hover:text-accent transition-colors">{job.name}</p>
                      <p className="text-xs text-muted-foreground">{job.id} · {job.createdAt}</p>
                    </Link>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className={`p-1.5 rounded-lg ${config.bg}`}>
                        <StatusIcon className={`w-3.5 h-3.5 ${config.color}`} />
                      </div>
                      <div>
                        <p className={`text-sm font-medium ${config.color}`}>{config.label}</p>
                        {job.status === "running" && (
                          <div className="flex items-center gap-2 mt-1">
                            <div className="w-16 h-1 rounded-full bg-secondary/60 overflow-hidden">
                              <div 
                                className="h-full rounded-full"
                                style={{
                                  width: `${job.progress}%`,
                                  background: "linear-gradient(90deg, var(--iridescent-1), var(--iridescent-2))"
                                }}
                              />
                            </div>
                            <span className="text-xs text-muted-foreground">{Math.round(job.progress)}%</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-foreground">{job.gpus}x {job.gpuType}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-foreground">{job.runtime}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium text-foreground">${job.cost.toFixed(2)}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 rounded-lg hover:bg-secondary/40 transition-colors">
                      <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>

        {filteredJobs.length === 0 && (
          <div className="px-6 py-12 text-center">
            <p className="text-sm text-muted-foreground">No jobs found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  )
}
