import { StatsCards } from "@/components/dashboard/stats-cards"
import { CreditsCard } from "@/components/dashboard/credits-card"
import { GPUUsageChart } from "@/components/dashboard/gpu-usage-chart"
import { ActiveJobs } from "@/components/dashboard/active-jobs"
import { PerformanceChart } from "@/components/dashboard/performance-chart"
import { RecentActivity } from "@/components/dashboard/recent-activity"

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-foreground tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Monitor your compute resources and job status in real-time
        </p>
      </div>

      {/* Stats overview */}
      <StatsCards />

      {/* Main content grid */}
      <div className="grid grid-cols-12 gap-6">
        {/* Left column - Charts */}
        <div className="col-span-8 space-y-6">
          <PerformanceChart />
          <GPUUsageChart />
        </div>

        {/* Right column - Credits, Jobs, Activity */}
        <div className="col-span-4 space-y-6">
          <CreditsCard />
          <ActiveJobs />
          <RecentActivity />
        </div>
      </div>
    </div>
  )
}
