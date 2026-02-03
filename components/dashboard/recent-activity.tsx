"use client"

import { CheckCircle, AlertTriangle, Info, Cpu, ArrowRight } from "lucide-react"

type ActivityType = "success" | "warning" | "info" | "compute"

interface Activity {
  id: string
  type: ActivityType
  message: string
  time: string
}

const activities: Activity[] = [
  { id: "1", type: "success", message: "Job llama-3-finetune-v2 checkpoint saved", time: "2m ago" },
  { id: "2", type: "compute", message: "GPU cluster us-west-2a scaled to 8 nodes", time: "5m ago" },
  { id: "3", type: "warning", message: "High memory usage on gpu-3 (91%)", time: "12m ago" },
  { id: "4", type: "info", message: "New billing cycle started", time: "1h ago" },
  { id: "5", type: "success", message: "Model diffusion-xl-v3 deployed successfully", time: "2h ago" },
]

const typeConfig: Record<ActivityType, { icon: typeof CheckCircle; color: string; bg: string }> = {
  success: { icon: CheckCircle, color: "text-green-400", bg: "bg-green-400/10" },
  warning: { icon: AlertTriangle, color: "text-yellow-400", bg: "bg-yellow-400/10" },
  info: { icon: Info, color: "text-accent", bg: "bg-accent/10" },
  compute: { icon: Cpu, color: "text-iridescent-2", bg: "bg-iridescent-2/10" },
}

export function RecentActivity() {
  return (
    <div className="rounded-2xl border border-glass-border bg-glass/80 backdrop-blur-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm font-medium text-foreground">Recent Activity</h3>
        <button className="flex items-center gap-1 text-xs text-accent hover:underline">
          View all <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      <div className="space-y-3">
        {activities.map((activity) => {
          const config = typeConfig[activity.type]
          const Icon = config.icon

          return (
            <div 
              key={activity.id}
              className="flex items-start gap-3 p-3 rounded-lg hover:bg-secondary/30 transition-colors"
            >
              <div className={`p-1.5 rounded-lg ${config.bg} mt-0.5`}>
                <Icon className={`w-3.5 h-3.5 ${config.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground">{activity.message}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{activity.time}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
