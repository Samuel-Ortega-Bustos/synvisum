"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { SynvisumLogo } from "@/components/synvisum-logo"
import { 
  LayoutDashboard, 
  Cpu, 
  Activity, 
  Wallet, 
  Settings, 
  HelpCircle,
  ChevronRight,
  Layers,
  Plus
} from "lucide-react"

const navItems = [
  { icon: LayoutDashboard, label: "Overview", href: "/dashboard" },
  { icon: Layers, label: "Jobs", href: "/dashboard/jobs" },
  { icon: Cpu, label: "GPU Clusters", href: "/dashboard/gpu" },
  { icon: Activity, label: "Monitoring", href: "/dashboard/monitoring" },
  { icon: Wallet, label: "Billing", href: "/dashboard/billing" },
]

const bottomItems = [
  { icon: Settings, label: "Settings", href: "/dashboard/settings" },
  { icon: HelpCircle, label: "Support", href: "/dashboard/support" },
]

export function DashboardSidebar() {
  const pathname = usePathname()

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 border-r border-glass-border bg-glass/80 backdrop-blur-xl z-40">
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="p-6 border-b border-glass-border">
          <Link href="/" className="flex items-center gap-3">
            <SynvisumLogo className="w-8 h-8" />
            <span className="text-lg font-semibold text-foreground tracking-tight">SYNVISUM</span>
          </Link>
        </div>

        {/* New Job Button */}
        <div className="p-4 pb-0">
          <Link
            href="/dashboard/jobs/new"
            className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-lg bg-foreground text-background font-medium text-sm hover:opacity-90 transition-all"
          >
            <Plus className="w-4 h-4" strokeWidth={2} />
            New Job
          </Link>
        </div>

        {/* Main Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname?.startsWith(item.href))
            
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 group ${
                  isActive
                    ? "bg-secondary/60 text-foreground"
                    : "text-muted-foreground hover:bg-secondary/40 hover:text-foreground"
                }`}
              >
                <item.icon className="w-5 h-5" strokeWidth={1.5} />
                <span className="text-sm font-medium">{item.label}</span>
                {isActive && (
                  <ChevronRight className="w-4 h-4 ml-auto opacity-50" />
                )}
              </Link>
            )
          })}
        </nav>

        {/* Bottom Navigation */}
        <div className="p-4 border-t border-glass-border space-y-1">
          {bottomItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-muted-foreground hover:bg-secondary/40 hover:text-foreground transition-all duration-200"
            >
              <item.icon className="w-5 h-5" strokeWidth={1.5} />
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          ))}
        </div>

        {/* User section */}
        <div className="p-4 border-t border-glass-border">
          <div className="flex items-center gap-3 px-2">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-iridescent-1/40 to-iridescent-2/40 border border-glass-border flex items-center justify-center">
              <span className="text-sm font-medium text-foreground">JD</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">John Doe</p>
              <p className="text-xs text-muted-foreground truncate">Enterprise Plan</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}
