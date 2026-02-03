"use client"

import { useEffect, useState, useRef } from "react"
import { Terminal, Download, Pause, Play, Search, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"

interface LogEntry {
  id: string
  timestamp: string
  level: "info" | "warning" | "error" | "debug"
  message: string
}

const logTemplates = [
  { level: "info" as const, messages: [
    "Starting epoch {epoch}/50...",
    "Checkpoint saved: model_epoch_{epoch}.pt",
    "Validation step completed. Accuracy: {accuracy}%",
    "Batch {batch} processed. Loss: {loss}",
    "Learning rate adjusted to {lr}",
    "GPU memory optimized. Peak usage: {memory}GB",
    "Data loader initialized with {workers} workers",
    "Gradient synchronization complete across 4 GPUs",
  ]},
  { level: "debug" as const, messages: [
    "Forward pass: {time}ms, Backward pass: {time2}ms",
    "Batch normalization stats updated",
    "Attention weights computed for layer {layer}",
    "Memory allocation: {memory}GB for batch {batch}",
  ]},
  { level: "warning" as const, messages: [
    "GPU 2 temperature approaching threshold: {temp}°C",
    "Learning rate decay triggered at epoch {epoch}",
    "Gradient clipping applied. Norm: {norm}",
  ]},
]

function generateLog(epoch: number): LogEntry {
  const template = logTemplates[Math.floor(Math.random() * logTemplates.length)]
  const message = template.messages[Math.floor(Math.random() * template.messages.length)]
    .replace("{epoch}", String(epoch))
    .replace("{accuracy}", (85 + Math.random() * 10).toFixed(1))
    .replace("{loss}", (0.01 + Math.random() * 0.05).toFixed(4))
    .replace("{lr}", "1e-" + (4 + Math.floor(Math.random() * 2)))
    .replace("{memory}", (60 + Math.random() * 15).toFixed(1))
    .replace("{workers}", String(8 + Math.floor(Math.random() * 8)))
    .replace("{time}", String(Math.floor(50 + Math.random() * 100)))
    .replace("{time2}", String(Math.floor(100 + Math.random() * 150)))
    .replace("{layer}", String(Math.floor(Math.random() * 24)))
    .replace("{batch}", String(Math.floor(Math.random() * 1000)))
    .replace("{temp}", String(Math.floor(70 + Math.random() * 10)))
    .replace("{norm}", (1 + Math.random() * 5).toFixed(2))
  
  const now = new Date()
  return {
    id: `log-${Date.now()}-${Math.random()}`,
    timestamp: now.toTimeString().split(" ")[0],
    level: template.level,
    message,
  }
}

const levelColors: Record<string, string> = {
  info: "text-accent",
  warning: "text-yellow-400",
  error: "text-red-400",
  debug: "text-muted-foreground",
}

const levelBgColors: Record<string, string> = {
  info: "bg-accent/10",
  warning: "bg-yellow-400/10",
  error: "bg-red-400/10",
  debug: "bg-muted/20",
}

export function LogsWindow() {
  const [logs, setLogs] = useState<LogEntry[]>([])
  const [isPaused, setIsPaused] = useState(false)
  const [filter, setFilter] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const scrollRef = useRef<HTMLDivElement>(null)
  const [autoScroll, setAutoScroll] = useState(true)
  const [currentEpoch, setCurrentEpoch] = useState(34)

  useEffect(() => {
    // Initialize with some logs
    const initialLogs = Array.from({ length: 20 }, () => generateLog(currentEpoch))
    setLogs(initialLogs)
  }, [currentEpoch])

  useEffect(() => {
    if (isPaused) return

    const interval = setInterval(() => {
      setLogs(prev => {
        const newLog = generateLog(currentEpoch)
        const updated = [...prev, newLog].slice(-100) // Keep last 100 logs
        return updated
      })
      setCurrentEpoch(prev => Math.min(50, prev + 0.02))
    }, 800 + Math.random() * 400)

    return () => clearInterval(interval)
  }, [isPaused, currentEpoch])

  useEffect(() => {
    if (autoScroll && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [logs, autoScroll])

  const handleScroll = () => {
    if (!scrollRef.current) return
    const { scrollTop, scrollHeight, clientHeight } = scrollRef.current
    setAutoScroll(scrollHeight - scrollTop - clientHeight < 50)
  }

  const filteredLogs = logs.filter(log => {
    if (filter && log.level !== filter) return false
    if (searchQuery && !log.message.toLowerCase().includes(searchQuery.toLowerCase())) return false
    return true
  })

  return (
    <div className="rounded-2xl border border-glass-border bg-glass/80 backdrop-blur-xl overflow-hidden flex flex-col h-[400px]">
      {/* Header */}
      <div className="p-4 border-b border-glass-border flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-secondary/60">
            <Terminal className="w-5 h-5 text-accent" strokeWidth={1.5} />
          </div>
          <div>
            <h3 className="text-sm font-medium text-foreground">Training Logs</h3>
            <p className="text-xs text-muted-foreground">{logs.length} entries</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search logs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 pr-3 py-1.5 text-xs bg-secondary/40 border border-glass-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent/50 w-40"
            />
          </div>

          {/* Filter */}
          <div className="flex items-center gap-1 p-1 rounded-lg bg-secondary/40">
            <button
              onClick={() => setFilter(null)}
              className={`px-2 py-1 rounded text-xs transition-colors ${
                filter === null ? "bg-secondary/80 text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              All
            </button>
            {["info", "warning", "debug"].map((level) => (
              <button
                key={level}
                onClick={() => setFilter(filter === level ? null : level)}
                className={`px-2 py-1 rounded text-xs transition-colors ${
                  filter === level ? "bg-secondary/80 text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {level.charAt(0).toUpperCase() + level.slice(1)}
              </button>
            ))}
          </div>

          {/* Controls */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsPaused(!isPaused)}
            className="text-muted-foreground hover:text-foreground"
          >
            {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="text-muted-foreground hover:text-foreground"
          >
            <Download className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Logs */}
      <div 
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto font-mono text-xs p-4 space-y-1"
      >
        {filteredLogs.map((log) => (
          <div 
            key={log.id}
            className={`flex items-start gap-3 px-2 py-1.5 rounded ${levelBgColors[log.level]} transition-colors`}
          >
            <span className="text-muted-foreground shrink-0 w-16">{log.timestamp}</span>
            <span className={`shrink-0 w-16 ${levelColors[log.level]}`}>
              [{log.level.toUpperCase()}]
            </span>
            <span className="text-foreground/90 break-all">{log.message}</span>
          </div>
        ))}
      </div>

      {/* Footer */}
      {!autoScroll && (
        <div 
          className="p-2 border-t border-glass-border text-center cursor-pointer hover:bg-secondary/20 transition-colors"
          onClick={() => {
            setAutoScroll(true)
            if (scrollRef.current) {
              scrollRef.current.scrollTop = scrollRef.current.scrollHeight
            }
          }}
        >
          <span className="text-xs text-muted-foreground">Click to scroll to bottom</span>
        </div>
      )}
    </div>
  )
}
