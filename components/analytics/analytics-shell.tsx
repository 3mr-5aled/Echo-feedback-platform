"use client"

import * as React from "react"
import { CheckCircle2, Clock, ThumbsUp, TrendingDown, TrendingUp } from "lucide-react"
import { VoteTrendsChart, VoteTrendsPoint } from "@/components/analytics/vote-trends-chart"
import { VotersEngagementChart, DailyVotersPoint } from "@/components/analytics/voters-engagement-chart"

const TRENDS_DATA: VoteTrendsPoint[] = [
  { month: "Apr", votes: 95, feedback: 40 },
  { month: "May", votes: 165, feedback: 75 },
  { month: "Jun", votes: 148, feedback: 62 },
  { month: "Jul", votes: 210, feedback: 98 },
  { month: "Aug", votes: 265, feedback: 140 },
  { month: "Sep", votes: 320, feedback: 185 },
]

const DAILY_VOTERS: DailyVotersPoint[] = [
  { day: "Mon", voters: 210 },
  { day: "Tue", voters: 340 },
  { day: "Wed", voters: 420 },
  { day: "Thu", voters: 530 },
  { day: "Fri", voters: 490 },
  { day: "Sat", voters: 380 },
  { day: "Sun", voters: 290 },
]

const CATEGORIES_DATA = [
  { label: "UI/UX", count: 2, share: "25%" },
  { label: "Integrations", count: 2, share: "25%" },
  { label: "Performance", count: 1, share: "12.5%" },
  { label: "Feature Request", count: 1, share: "12.5%" },
  { label: "Bug", count: 1, share: "12.5%" },
  { label: "Mobile", count: 1, share: "12.5%" },
]

const MOST_REQUESTED = [
  { rank: 1, title: "Add dark mode", votes: 482 },
  { rank: 2, title: "Integrate Slack notifications", votes: 356 },
  { rank: 3, title: "Improve mobile experience", votes: 298 },
  { rank: 4, title: "Export feedback to CSV", votes: 214 },
  { rank: 5, title: "Add custom branding", votes: 187 },
]

export function AnalyticsShell() {
  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in-50 duration-200">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground font-sans">
          Analytics
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          How customers engage with your board, vote, and request features.
        </p>
      </div>

      {/* 2 Top Primary KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Avg Response Time */}
        <div className="bento p-5 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
              <Clock className="size-4 text-primary" aria-hidden="true" />
              <span>Avg. response time</span>
            </div>
            <h3 className="text-3xl font-extrabold text-foreground font-sans mt-2">
              4.2h
            </h3>
            <p className="text-xs text-muted-foreground mt-1">Average time to first review</p>
          </div>

          <div className="flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-s-done-soft text-s-done">
            <TrendingDown className="size-3.5" aria-hidden="true" />
            <span>−18% vs last month</span>
          </div>
        </div>

        {/* Completion Rate */}
        <div className="bento p-5 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
              <CheckCircle2 className="size-4 text-s-done" aria-hidden="true" />
              <span>Completion rate</span>
            </div>
            <h3 className="text-3xl font-extrabold text-foreground font-sans mt-2">
              25%
            </h3>
            <p className="text-xs text-muted-foreground mt-1">Implemented ideas to date</p>
          </div>

          <div className="flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-s-done-soft text-s-done">
            <TrendingUp className="size-3.5" aria-hidden="true" />
            <span>+5 pts</span>
          </div>
        </div>
      </div>

      {/* Vote trends area chart */}
      <VoteTrendsChart data={TRENDS_DATA} />

      {/* Middle Row: Categories breakdown (Left) & Most Requested leaderboard (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Categories Breakdown */}
        <div className="bento p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-foreground">
              Categories
            </h2>
            <p className="text-xs text-muted-foreground">
              Distribution of feedback topics
            </p>
          </div>

          <div className="divide-y divide-border/50 mt-4">
            {CATEGORIES_DATA.map((cat) => (
              <div key={cat.label} className="flex items-center justify-between py-2.5 text-xs">
                <span className="font-medium text-foreground">{cat.label}</span>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-foreground font-sans">{cat.count}</span>
                  <span className="text-[11px] text-muted-foreground font-normal">({cat.share})</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Most Requested Leaderboard */}
        <div className="bento p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-foreground">
              Most requested
            </h2>
            <p className="text-xs text-muted-foreground">
              Top ideas by total community upvotes
            </p>
          </div>

          <div className="divide-y divide-border/50 mt-4">
            {MOST_REQUESTED.map((req) => (
              <div key={req.rank} className="flex items-center justify-between py-2.5 text-xs gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-md bg-secondary text-[11px] font-bold text-muted-foreground">
                    {req.rank}
                  </span>
                  <span className="font-semibold text-foreground truncate">{req.title}</span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0 px-2 py-0.5 rounded-lg border border-border/80 bg-card font-bold text-foreground shadow-2xs">
                  <ThumbsUp className="size-3 text-primary shrink-0" aria-hidden="true" />
                  <span>{req.votes}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Daily active voters engagement chart */}
      <VotersEngagementChart data={DAILY_VOTERS} />
    </div>
  )
}
