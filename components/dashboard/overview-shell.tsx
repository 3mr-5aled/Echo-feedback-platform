"use client"

import * as React from "react"
import {
  CheckCircle,
  Clock,
  Inbox,
  Sparkles,
  ThumbsUp,
  Users,
} from "lucide-react"
import { DashboardKpiCard } from "@/components/dashboard/dashboard-kpi-card"
import { FeedbackGrowthChart, GrowthDataPoint } from "@/components/dashboard/feedback-growth-chart"
import {
  StatusDistributionChart,
  StatusDistributionItem,
} from "@/components/dashboard/status-distribution-chart"
import {
  PopularRequestsCard,
  PopularRequestItem,
} from "@/components/dashboard/popular-requests-card"
import {
  RecentActivityCard,
  ActivityItem,
} from "@/components/dashboard/recent-activity-card"
import { cn } from "@/lib/utils"

export type TimeRange = "7d" | "30d" | "90d" | "12m"

const TIME_RANGES: { id: TimeRange; label: string }[] = [
  { id: "7d", label: "7d" },
  { id: "30d", label: "30d" },
  { id: "90d", label: "90d" },
  { id: "12m", label: "12m" },
]

// Mock datasets mapped by time range for high fidelity and interactive preview
const DATA_BY_RANGE: Record<
  TimeRange,
  {
    kpis: {
      totalFeedback: { value: string; change: string; trend: "up" | "down" }
      newFeedback: { value: string; change: string; trend: "up" | "down" }
      pendingReview: { value: string; change: string; trend: "up" | "down" }
      completed: { value: string; change: string; trend: "up" | "down" }
      totalVotes: { value: string; change: string; trend: "up" | "down" }
      activeUsers: { value: string; change: string; trend: "up" | "down" }
    }
    growth: GrowthDataPoint[]
    timeframeLabel: string
    distribution: StatusDistributionItem[]
  }
> = {
  "7d": {
    kpis: {
      totalFeedback: { value: "312", change: "+14%", trend: "up" },
      newFeedback: { value: "78", change: "+28%", trend: "up" },
      pendingReview: { value: "12", change: "-8%", trend: "down" },
      completed: { value: "45", change: "+12%", trend: "up" },
      totalVotes: { value: "2,480", change: "+18%", trend: "up" },
      activeUsers: { value: "840", change: "+9%", trend: "up" },
    },
    growth: [
      { label: "Mon", value: 24 },
      { label: "Tue", value: 38 },
      { label: "Wed", value: 32 },
      { label: "Thu", value: 54 },
      { label: "Fri", value: 48 },
      { label: "Sat", value: 58 },
      { label: "Sun", value: 78 },
    ],
    timeframeLabel: "Last 7 days",
    distribution: [
      { id: "review", label: "Under Review", count: 12, colorVar: "var(--color-s-review)", softBgVar: "var(--color-s-review-soft)" },
      { id: "planned", label: "Planned", count: 28, colorVar: "var(--color-s-planned)", softBgVar: "var(--color-s-planned-soft)" },
      { id: "progress", label: "In Progress", count: 18, colorVar: "var(--color-s-progress)", softBgVar: "var(--color-s-progress-soft)" },
      { id: "done", label: "Completed", count: 45, colorVar: "var(--color-s-done)", softBgVar: "var(--color-s-done-soft)" },
    ],
  },
  "30d": {
    kpis: {
      totalFeedback: { value: "1,292", change: "+12%", trend: "up" },
      newFeedback: { value: "318", change: "+20%", trend: "up" },
      pendingReview: { value: "43", change: "-4%", trend: "down" },
      completed: { value: "198", change: "+8%", trend: "up" },
      totalVotes: { value: "11,095", change: "+24%", trend: "up" },
      activeUsers: { value: "2,431", change: "+6%", trend: "up" },
    },
    growth: [
      { label: "Week 1", value: 140 },
      { label: "Week 2", value: 185 },
      { label: "Week 3", value: 160 },
      { label: "Week 4", value: 240 },
      { label: "Current", value: 318 },
    ],
    timeframeLabel: "Last 30 days",
    distribution: [
      { id: "review", label: "Under Review", count: 43, colorVar: "var(--color-s-review)", softBgVar: "var(--color-s-review-soft)" },
      { id: "planned", label: "Planned", count: 85, colorVar: "var(--color-s-planned)", softBgVar: "var(--color-s-planned-soft)" },
      { id: "progress", label: "In Progress", count: 64, colorVar: "var(--color-s-progress)", softBgVar: "var(--color-s-progress-soft)" },
      { id: "done", label: "Completed", count: 198, colorVar: "var(--color-s-done)", softBgVar: "var(--color-s-done-soft)" },
    ],
  },
  "90d": {
    kpis: {
      totalFeedback: { value: "3,840", change: "+19%", trend: "up" },
      newFeedback: { value: "890", change: "+15%", trend: "up" },
      pendingReview: { value: "65", change: "-12%", trend: "down" },
      completed: { value: "540", change: "+16%", trend: "up" },
      totalVotes: { value: "28,450", change: "+31%", trend: "up" },
      activeUsers: { value: "5,820", change: "+14%", trend: "up" },
    },
    growth: [
      { label: "Month 1", value: 220 },
      { label: "Month 2", value: 290 },
      { label: "Month 3", value: 380 },
    ],
    timeframeLabel: "Last 90 days",
    distribution: [
      { id: "review", label: "Under Review", count: 65, colorVar: "var(--color-s-review)", softBgVar: "var(--color-s-review-soft)" },
      { id: "planned", label: "Planned", count: 180, colorVar: "var(--color-s-planned)", softBgVar: "var(--color-s-planned-soft)" },
      { id: "progress", label: "In Progress", count: 145, colorVar: "var(--color-s-progress)", softBgVar: "var(--color-s-progress-soft)" },
      { id: "done", label: "Completed", count: 540, colorVar: "var(--color-s-done)", softBgVar: "var(--color-s-done-soft)" },
    ],
  },
  "12m": {
    kpis: {
      totalFeedback: { value: "14,620", change: "+42%", trend: "up" },
      newFeedback: { value: "3,410", change: "+35%", trend: "up" },
      pendingReview: { value: "98", change: "-18%", trend: "down" },
      completed: { value: "2,150", change: "+29%", trend: "up" },
      totalVotes: { value: "94,100", change: "+54%", trend: "up" },
      activeUsers: { value: "18,900", change: "+38%", trend: "up" },
    },
    growth: [
      { label: "Jan", value: 120 },
      { label: "Mar", value: 180 },
      { label: "May", value: 165 },
      { label: "Jul", value: 240 },
      { label: "Sep", value: 280 },
      { label: "Nov", value: 340 },
    ],
    timeframeLabel: "Last 12 months",
    distribution: [
      { id: "review", label: "Under Review", count: 98, colorVar: "var(--color-s-review)", softBgVar: "var(--color-s-review-soft)" },
      { id: "planned", label: "Planned", count: 420, colorVar: "var(--color-s-planned)", softBgVar: "var(--color-s-planned-soft)" },
      { id: "progress", label: "In Progress", count: 310, colorVar: "var(--color-s-progress)", softBgVar: "var(--color-s-progress-soft)" },
      { id: "done", label: "Completed", count: 2150, colorVar: "var(--color-s-done)", softBgVar: "var(--color-s-done-soft)" },
    ],
  },
}

const POPULAR_REQUESTS: PopularRequestItem[] = [
  {
    id: "req-1",
    rank: 1,
    title: "Dark mode support across entire platform",
    category: "Design",
    status: "progress",
    votes: 482,
  },
  {
    id: "req-2",
    rank: 2,
    title: "Public API & Webhook notifications for Slack",
    category: "Integrations",
    status: "planned",
    votes: 395,
  },
  {
    id: "req-3",
    rank: 3,
    title: "Custom domains and brand whitelabeling",
    category: "Settings",
    status: "review",
    votes: 271,
  },
  {
    id: "req-4",
    rank: 4,
    title: "Export feedback data to CSV and JSON formats",
    category: "Data",
    status: "done",
    votes: 194,
  },
]

const RECENT_ACTIVITIES: ActivityItem[] = [
  {
    id: "act-1",
    userName: "Sarah Jenkins",
    action: "upvoted",
    featureTitle: "Dark mode support",
    timeAgo: "4m ago",
    type: "vote",
  },
  {
    id: "act-2",
    userName: "Alex Morgan",
    action: "moved to In Progress",
    featureTitle: "Public API & Webhooks",
    timeAgo: "18m ago",
    type: "status",
  },
  {
    id: "act-3",
    userName: "David Kim",
    action: "upvoted",
    featureTitle: "Custom domain CNAME mapping",
    timeAgo: "1h ago",
    type: "vote",
  },
  {
    id: "act-4",
    userName: "Elena Rostova",
    action: "submitted new idea",
    featureTitle: "Figma design token synchronization",
    timeAgo: "3h ago",
    type: "new",
  },
]

export function OverviewShell() {
  const [selectedRange, setSelectedRange] = React.useState<TimeRange>("30d")

  // Greeting dynamic calculation based on current hour
  const greeting = React.useMemo(() => {
    const hour = new Date().getHours()
    if (hour < 12) return "Good morning"
    if (hour < 18) return "Good afternoon"
    return "Good evening"
  }, [])

  const currentData = DATA_BY_RANGE[selectedRange]

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in-50 duration-200">
      {/* Top Header: Greeting & Time Filter Bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground font-sans">
            {greeting}, Admin
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Here&apos;s what your customers are saying and requesting.
          </p>
        </div>

        {/* Time Filter Pill Selector */}
        <div className="inline-flex items-center rounded-2xl border border-border bg-card p-1 shadow-card self-start sm:self-auto select-none">
          {TIME_RANGES.map((range) => {
            const isActive = selectedRange === range.id
            return (
              <button
                key={range.id}
                type="button"
                onClick={() => setSelectedRange(range.id)}
                className={cn(
                  "rounded-xl px-3 py-1.5 text-xs font-semibold transition-all duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer",
                  isActive
                    ? "bg-ink text-ink-foreground shadow-2xs font-bold"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                )}
              >
                {range.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* 6 KPI Metric Cards Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <DashboardKpiCard
          title="Total Feedback"
          value={currentData.kpis.totalFeedback.value}
          change={currentData.kpis.totalFeedback.change}
          trend={currentData.kpis.totalFeedback.trend}
          icon={Inbox}
        />
        <DashboardKpiCard
          title="New Feedback"
          value={currentData.kpis.newFeedback.value}
          change={currentData.kpis.newFeedback.change}
          trend={currentData.kpis.newFeedback.trend}
          icon={Sparkles}
        />
        <DashboardKpiCard
          title="Pending Review"
          value={currentData.kpis.pendingReview.value}
          change={currentData.kpis.pendingReview.change}
          trend={currentData.kpis.pendingReview.trend}
          icon={Clock}
        />
        <DashboardKpiCard
          title="Completed"
          value={currentData.kpis.completed.value}
          change={currentData.kpis.completed.change}
          trend={currentData.kpis.completed.trend}
          icon={CheckCircle}
        />
        <DashboardKpiCard
          title="Total Votes"
          value={currentData.kpis.totalVotes.value}
          change={currentData.kpis.totalVotes.change}
          trend={currentData.kpis.totalVotes.trend}
          icon={ThumbsUp}
        />
        <DashboardKpiCard
          title="Active Users"
          value={currentData.kpis.activeUsers.value}
          change={currentData.kpis.activeUsers.change}
          trend={currentData.kpis.activeUsers.trend}
          icon={Users}
        />
      </div>

      {/* Charts Bento Grid: 2 Columns on desktop (Growth Chart 2/3, Status Donut 1/3) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <FeedbackGrowthChart
            data={currentData.growth}
            timeframeLabel={currentData.timeframeLabel}
            className="h-full"
          />
        </div>
        <div className="lg:col-span-1">
          <StatusDistributionChart
            items={currentData.distribution}
            className="h-full"
          />
        </div>
      </div>

      {/* Bottom Bento Grid: Popular Requests (Leaderboard) & Recent Activity */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <PopularRequestsCard
          requests={POPULAR_REQUESTS}
          viewAllHref="/dashboard/boards"
          className="h-full"
        />
        <RecentActivityCard
          activities={RECENT_ACTIVITIES}
          className="h-full"
        />
      </div>
    </div>
  )
}
