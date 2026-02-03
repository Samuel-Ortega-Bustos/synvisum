"use client"

import { Bell, Search, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"

export function DashboardHeader() {
  return (
    <header className="sticky top-0 z-30 h-16 border-b border-glass-border bg-glass/60 backdrop-blur-xl">
      <div className="flex items-center justify-between h-full px-6">
        {/* Search */}
        <div className="relative w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search jobs, clusters, metrics..."
            className="w-full h-10 pl-10 pr-4 rounded-lg bg-secondary/40 border border-glass-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-accent/50 transition-all"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Button
            className="h-9 px-4 bg-gradient-to-r from-iridescent-1/20 to-iridescent-2/20 border border-glass-border text-foreground hover:from-iridescent-1/30 hover:to-iridescent-2/30 transition-all"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Job
          </Button>
          
          <button className="relative p-2 rounded-lg hover:bg-secondary/40 transition-colors">
            <Bell className="w-5 h-5 text-muted-foreground" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-accent" />
          </button>
        </div>
      </div>
    </header>
  )
}
