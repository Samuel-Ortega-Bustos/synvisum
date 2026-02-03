"use client"

export type JobStatus = "running" | "queued" | "completed" | "failed"

export interface Job {
  id: string
  name: string
  status: JobStatus
  progress: number
  gpus: number
  gpuType: string
  runtime: string
  cost: number
  createdAt: string
  startedAt?: string
  completedAt?: string
  framework: string
  priority: string
  maxRuntime: string
  costPerHour: number
  outputSize?: string
  outputFiles?: number
}

// Initial demo jobs
const initialJobs: Job[] = [
  { 
    id: "job-7842", 
    name: "llama-3-finetune-v2", 
    status: "running", 
    progress: 67, 
    gpus: 4, 
    gpuType: "A100 80GB", 
    runtime: "2h 34m", 
    cost: 38.50, 
    createdAt: "2 hours ago",
    startedAt: "2026-02-02 09:30:00",
    framework: "pytorch",
    priority: "standard",
    maxRuntime: "24h",
    costPerHour: 15.20
  },
  { 
    id: "job-7841", 
    name: "diffusion-training-xl", 
    status: "running", 
    progress: 34, 
    gpus: 2, 
    gpuType: "H100", 
    runtime: "5h 12m", 
    cost: 54.00, 
    createdAt: "5 hours ago",
    startedAt: "2026-02-02 06:52:00",
    framework: "pytorch",
    priority: "high",
    maxRuntime: "48h",
    costPerHour: 10.40
  },
  { 
    id: "job-7840", 
    name: "embedding-batch-001", 
    status: "queued", 
    progress: 0, 
    gpus: 1, 
    gpuType: "A100 40GB", 
    runtime: "-", 
    cost: 0, 
    createdAt: "10 minutes ago",
    framework: "tensorflow",
    priority: "low",
    maxRuntime: "12h",
    costPerHour: 2.50
  },
  { 
    id: "job-7839", 
    name: "vision-model-eval", 
    status: "completed", 
    progress: 100, 
    gpus: 2, 
    gpuType: "RTX 4090", 
    runtime: "3h 22m", 
    cost: 5.40, 
    createdAt: "1 day ago",
    completedAt: "2026-02-01 14:22:00",
    framework: "pytorch",
    priority: "standard",
    maxRuntime: "6h",
    costPerHour: 1.60,
    outputSize: "2.3 GB",
    outputFiles: 5
  },
  { 
    id: "job-7838", 
    name: "rl-agent-training", 
    status: "failed", 
    progress: 45, 
    gpus: 4, 
    gpuType: "A100 80GB", 
    runtime: "1h 05m", 
    cost: 16.50, 
    createdAt: "1 day ago",
    framework: "jax",
    priority: "standard",
    maxRuntime: "24h",
    costPerHour: 15.20
  },
  { 
    id: "job-7837", 
    name: "bert-classification-v3", 
    status: "completed", 
    progress: 100, 
    gpus: 1, 
    gpuType: "A100 40GB", 
    runtime: "45m", 
    cost: 1.90, 
    createdAt: "2 days ago",
    completedAt: "2026-01-31 16:45:00",
    framework: "pytorch",
    priority: "low",
    maxRuntime: "2h",
    costPerHour: 2.50,
    outputSize: "856 MB",
    outputFiles: 3
  },
  { 
    id: "job-7836", 
    name: "gpt-finetune-custom", 
    status: "completed", 
    progress: 100, 
    gpus: 8, 
    gpuType: "H100", 
    runtime: "12h 00m", 
    cost: 499.20, 
    createdAt: "3 days ago",
    completedAt: "2026-01-30 08:00:00",
    framework: "pytorch",
    priority: "high",
    maxRuntime: "24h",
    costPerHour: 41.60,
    outputSize: "15.2 GB",
    outputFiles: 12
  },
]

// Simple in-memory store with localStorage persistence
let jobs: Job[] = [...initialJobs]
let listeners: Set<() => void> = new Set()
let isInitialized = false

// Initialize from localStorage or use initial jobs
function initStore() {
  if (isInitialized) return jobs
  
  if (typeof window !== "undefined") {
    const stored = localStorage.getItem("synvisum-jobs")
    if (stored) {
      try {
        jobs = JSON.parse(stored)
      } catch {
        jobs = [...initialJobs]
      }
    }
  }
  isInitialized = true
  return jobs
}

function saveStore() {
  if (typeof window === "undefined") return
  localStorage.setItem("synvisum-jobs", JSON.stringify(jobs))
}

function notifyListeners() {
  listeners.forEach(listener => listener())
}

export const jobsStore = {
  getJobs: () => {
    initStore()
    return jobs
  },
  
  getJob: (id: string): Job | undefined => {
    initStore()
    return jobs.find(j => j.id === id)
  },
  
  addJob: (job: Omit<Job, "id" | "createdAt" | "progress" | "runtime" | "cost">) => {
    if (jobs.length === 0) {
      jobs = initStore()
    }
    const newJob: Job = {
      ...job,
      id: `job-${Date.now()}`,
      createdAt: "Just now",
      progress: 0,
      runtime: "-",
      cost: 0,
      status: "queued"
    }
    jobs = [newJob, ...jobs]
    saveStore()
    notifyListeners()
    return newJob
  },
  
  updateJob: (id: string, updates: Partial<Job>) => {
    jobs = jobs.map(j => j.id === id ? { ...j, ...updates } : j)
    saveStore()
    notifyListeners()
  },
  
  subscribe: (listener: () => void) => {
    listeners.add(listener)
    return () => listeners.delete(listener)
  }
}
