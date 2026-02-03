"use client"

import { useState } from "react"
import { 
  CreditCard, 
  Download, 
  Plus, 
  Wallet, 
  TrendingUp, 
  Clock, 
  CheckCircle,
  ChevronRight,
  Zap,
  ArrowUpRight,
  FileText,
  Calendar
} from "lucide-react"

const billingData = {
  currentBalance: 4750,
  monthlySpend: 1247.85,
  projectedSpend: 2850.00,
  lastPayment: {
    amount: 5000,
    date: "Jan 15, 2026",
    method: "Visa ending in 4242"
  }
}

const usageBreakdown = [
  { name: "GPU Compute (H100)", amount: 654.20, percentage: 52 },
  { name: "GPU Compute (A100)", amount: 389.45, percentage: 31 },
  { name: "Storage", amount: 124.20, percentage: 10 },
  { name: "Data Transfer", amount: 80.00, percentage: 7 },
]

const recentTransactions = [
  { id: "txn-001", type: "charge", description: "GPU Compute - H100 x4", amount: -127.50, date: "Feb 2, 2026", status: "completed" },
  { id: "txn-002", type: "charge", description: "GPU Compute - A100 x2", amount: -54.00, date: "Feb 1, 2026", status: "completed" },
  { id: "txn-003", type: "credit", description: "Credits Added", amount: 5000.00, date: "Jan 15, 2026", status: "completed" },
  { id: "txn-004", type: "charge", description: "GPU Compute - H100 x8", amount: -499.20, date: "Jan 14, 2026", status: "completed" },
  { id: "txn-005", type: "charge", description: "Storage - 500GB", amount: -45.00, date: "Jan 10, 2026", status: "completed" },
  { id: "txn-006", type: "charge", description: "GPU Compute - RTX 4090 x2", amount: -5.40, date: "Jan 8, 2026", status: "completed" },
]

const invoices = [
  { id: "INV-2026-001", period: "January 2026", amount: 1847.20, status: "paid", date: "Feb 1, 2026" },
  { id: "INV-2025-012", period: "December 2025", amount: 2134.50, status: "paid", date: "Jan 1, 2026" },
  { id: "INV-2025-011", period: "November 2025", amount: 1654.80, status: "paid", date: "Dec 1, 2025" },
]

export default function BillingPage() {
  const [activeTab, setActiveTab] = useState<"overview" | "transactions" | "invoices">("overview")

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground tracking-tight">Billing & Usage</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Manage credits, view usage, and download invoices</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-foreground text-background font-medium text-sm hover:opacity-90 transition-all">
          <Plus className="w-4 h-4" strokeWidth={2} />
          Add Credits
        </button>
      </div>

      {/* Balance Cards */}
      <div className="grid grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl border border-glass-border bg-glass/80 backdrop-blur-xl">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-xl bg-accent/10">
              <Wallet className="w-5 h-5 text-accent" strokeWidth={1.5} />
            </div>
            <span className="text-sm text-muted-foreground">Credit Balance</span>
          </div>
          <p className="text-3xl font-semibold text-foreground">${billingData.currentBalance.toLocaleString()}</p>
          <p className="text-xs text-muted-foreground mt-1">Available credits</p>
        </div>

        <div className="p-5 rounded-2xl border border-glass-border bg-glass/80 backdrop-blur-xl">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-xl bg-green-400/10">
              <TrendingUp className="w-5 h-5 text-green-400" strokeWidth={1.5} />
            </div>
            <span className="text-sm text-muted-foreground">This Month</span>
          </div>
          <p className="text-3xl font-semibold text-foreground">${billingData.monthlySpend.toLocaleString()}</p>
          <p className="text-xs text-muted-foreground mt-1">Current spend</p>
        </div>

        <div className="p-5 rounded-2xl border border-glass-border bg-glass/80 backdrop-blur-xl">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-xl bg-yellow-400/10">
              <Zap className="w-5 h-5 text-yellow-400" strokeWidth={1.5} />
            </div>
            <span className="text-sm text-muted-foreground">Projected</span>
          </div>
          <p className="text-3xl font-semibold text-foreground">${billingData.projectedSpend.toLocaleString()}</p>
          <p className="text-xs text-muted-foreground mt-1">End of month estimate</p>
        </div>

        <div className="p-5 rounded-2xl border border-glass-border bg-glass/80 backdrop-blur-xl">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-xl bg-secondary/60">
              <CreditCard className="w-5 h-5 text-muted-foreground" strokeWidth={1.5} />
            </div>
            <span className="text-sm text-muted-foreground">Last Payment</span>
          </div>
          <p className="text-3xl font-semibold text-foreground">${billingData.lastPayment.amount.toLocaleString()}</p>
          <p className="text-xs text-muted-foreground mt-1">{billingData.lastPayment.date}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 p-1 rounded-xl bg-secondary/40 w-fit">
        {(["overview", "transactions", "invoices"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize ${
              activeTab === tab
                ? "bg-glass text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-2 gap-6">
          {/* Usage Breakdown */}
          <div className="rounded-2xl border border-glass-border bg-glass/80 backdrop-blur-xl p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">Usage Breakdown</h2>
            <p className="text-sm text-muted-foreground mb-6">Current billing period</p>
            
            <div className="space-y-4">
              {usageBreakdown.map((item) => (
                <div key={item.name}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-foreground">{item.name}</span>
                    <span className="text-sm font-medium text-foreground">${item.amount.toFixed(2)}</span>
                  </div>
                  <div className="h-2 rounded-full bg-secondary/60 overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${item.percentage}%`,
                        background: "linear-gradient(90deg, var(--iridescent-1), var(--iridescent-2))"
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-glass-border">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">Total This Period</span>
                <span className="text-lg font-semibold text-foreground">${billingData.monthlySpend.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="rounded-2xl border border-glass-border bg-glass/80 backdrop-blur-xl p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">Payment Methods</h2>
            <p className="text-sm text-muted-foreground mb-6">Manage your payment options</p>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 rounded-xl border border-glass-border bg-secondary/20">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[#1a1f71]/20">
                    <CreditCard className="w-5 h-5 text-[#1a1f71] dark:text-blue-400" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Visa ending in 4242</p>
                    <p className="text-xs text-muted-foreground">Expires 12/2027</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-accent/10 text-accent">Default</span>
              </div>

              <button className="w-full flex items-center justify-center gap-2 p-4 rounded-xl border border-dashed border-glass-border text-muted-foreground hover:text-foreground hover:bg-secondary/20 transition-colors">
                <Plus className="w-4 h-4" />
                <span className="text-sm">Add Payment Method</span>
              </button>
            </div>

            <div className="mt-6 pt-4 border-t border-glass-border">
              <h3 className="text-sm font-medium text-foreground mb-3">Billing Address</h3>
              <p className="text-sm text-muted-foreground">
                John Doe<br />
                123 Tech Street<br />
                San Francisco, CA 94105<br />
                United States
              </p>
              <button className="mt-3 text-sm text-accent hover:underline">Edit address</button>
            </div>
          </div>
        </div>
      )}

      {activeTab === "transactions" && (
        <div className="rounded-2xl border border-glass-border bg-glass/80 backdrop-blur-xl overflow-hidden">
          <div className="p-6 border-b border-glass-border">
            <h2 className="text-lg font-semibold text-foreground">Transaction History</h2>
            <p className="text-sm text-muted-foreground mt-1">All charges and credits to your account</p>
          </div>
          
          <table className="w-full">
            <thead>
              <tr className="border-b border-glass-border">
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-6 py-4">Description</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-6 py-4">Date</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-6 py-4">Status</th>
                <th className="text-right text-xs font-medium text-muted-foreground uppercase tracking-wider px-6 py-4">Amount</th>
              </tr>
            </thead>
            <tbody>
              {recentTransactions.map((txn) => (
                <tr key={txn.id} className="border-b border-glass-border/50 hover:bg-secondary/20 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${txn.type === "credit" ? "bg-green-400/10" : "bg-secondary/60"}`}>
                        {txn.type === "credit" ? (
                          <ArrowUpRight className="w-4 h-4 text-green-400" />
                        ) : (
                          <Zap className="w-4 h-4 text-muted-foreground" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{txn.description}</p>
                        <p className="text-xs text-muted-foreground">{txn.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-muted-foreground">{txn.date}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-400/10 text-green-400">
                      <CheckCircle className="w-3 h-3" />
                      Completed
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className={`text-sm font-medium ${txn.amount > 0 ? "text-green-400" : "text-foreground"}`}>
                      {txn.amount > 0 ? "+" : ""}{txn.amount < 0 ? "-" : ""}${Math.abs(txn.amount).toFixed(2)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="p-4 text-center border-t border-glass-border">
            <button className="text-sm text-accent hover:underline">Load more transactions</button>
          </div>
        </div>
      )}

      {activeTab === "invoices" && (
        <div className="rounded-2xl border border-glass-border bg-glass/80 backdrop-blur-xl overflow-hidden">
          <div className="p-6 border-b border-glass-border">
            <h2 className="text-lg font-semibold text-foreground">Invoices</h2>
            <p className="text-sm text-muted-foreground mt-1">Download past invoices for your records</p>
          </div>
          
          <table className="w-full">
            <thead>
              <tr className="border-b border-glass-border">
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-6 py-4">Invoice</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-6 py-4">Period</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-6 py-4">Date</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-6 py-4">Status</th>
                <th className="text-right text-xs font-medium text-muted-foreground uppercase tracking-wider px-6 py-4">Amount</th>
                <th className="text-right text-xs font-medium text-muted-foreground uppercase tracking-wider px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((invoice) => (
                <tr key={invoice.id} className="border-b border-glass-border/50 hover:bg-secondary/20 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-secondary/60">
                        <FileText className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <span className="text-sm font-medium text-foreground">{invoice.id}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-foreground">{invoice.period}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-muted-foreground">{invoice.date}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-400/10 text-green-400 capitalize">
                      <CheckCircle className="w-3 h-3" />
                      {invoice.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-sm font-medium text-foreground">${invoice.amount.toFixed(2)}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary/40 transition-colors">
                      <Download className="w-4 h-4" />
                      PDF
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
