"use client"

import * as React from "react"
import { StatusBadge } from "@/components/feedback/status-badge"
import { FeedbackCard } from "@/components/feedback/feedback-card"
import { FEEDBACK } from "@/data/FeedbacksData"
import type { Status, Feedback } from "@/types/Feedback"
import { Sparkles, MapPin } from "lucide-react"

const COLUMNS: { status: Status; title: string; description: string }[] = [
  {
    status: "review",
    title: "Under Review",
    description: "Gathering scope & community interest",
  },
  {
    status: "planned",
    title: "Planned",
    description: "Committed to our product roadmap",
  },
  {
    status: "progress",
    title: "In Progress",
    description: "Actively being designed & coded",
  },
  {
    status: "done",
    title: "Completed",
    description: "Shipped & live in production",
  },
]

export function RoadmapPreview() {
  const [activeTab, setActiveTab] = React.useState<Status>("progress")

  const feedbackByStatus: Record<Status, Feedback[]> = React.useMemo(() => {
    return {
      review: FEEDBACK.filter((f) => f.status === "review"),
      planned: FEEDBACK.filter((f) => f.status === "planned"),
      progress: FEEDBACK.filter((f) => f.status === "progress"),
      done: FEEDBACK.filter((f) => f.status === "done"),
    }
  }, [])

  return (
    <section id="roadmap" className="py-20 scroll-mt-20">
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary bg-primary-soft">
          <MapPin className="size-3.5" />
          Public Product Roadmap
        </div>
        <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
          See what we are building in real-time
        </h2>
        <p className="mt-4 text-base sm:text-lg text-muted-foreground">
          Give your users clarity into your future direction. Here is a live, interactive preview
          of how an Echo roadmap looks and works. Upvote cards to test it!
        </p>
      </div>

      {/* Mobile Tab Selectors */}
      <div className="mt-8 flex lg:hidden items-center justify-center">
        <div className="inline-flex rounded-xl bg-secondary/80 p-1 border border-border">
          {COLUMNS.map((col) => {
            const count = feedbackByStatus[col.status].length
            const isActive = activeTab === col.status
            return (
              <button
                key={col.status}
                type="button"
                onClick={() => setActiveTab(col.status)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-card text-foreground shadow-xs border border-border"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {col.title} ({count})
              </button>
            )
          })}
        </div>
      </div>

      {/* Desktop 4-Column Grid / Mobile Single Column */}
      <div className="mt-10">
        {/* Desktop View: All 4 columns */}
        <div className="hidden lg:grid grid-cols-4 gap-5 items-start">
          {COLUMNS.map((col) => {
            const items = feedbackByStatus[col.status]
            return (
              <div
                key={col.status}
                className="rounded-2xl border border-border bg-card/50 p-4 flex flex-col gap-4 min-h-[500px]"
              >
                {/* Column Header */}
                <div className="flex items-center justify-between pb-3 border-b border-border/80">
                  <div className="flex items-center gap-2">
                    <StatusBadge status={col.status} />
                  </div>
                  <span className="font-mono text-xs font-bold text-muted-foreground bg-secondary px-2 py-0.5 rounded-md">
                    {items.length}
                  </span>
                </div>

                {/* Column Items */}
                <div className="flex flex-col gap-3.5">
                  {items.map((feedback) => (
                    <FeedbackCard
                      key={feedback.id}
                      feedback={feedback}
                      compact={true}
                      interactive={true}
                    />
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Mobile & Tablet Tabbed View */}
        <div className="lg:hidden mt-4">
          <div className="rounded-2xl border border-border bg-card/50 p-4 flex flex-col gap-4">
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <StatusBadge status={activeTab} />
              <span className="font-mono text-xs font-bold text-muted-foreground bg-secondary px-2 py-0.5 rounded-md">
                {feedbackByStatus[activeTab].length} items
              </span>
            </div>

            <div className="flex flex-col gap-3.5">
              {feedbackByStatus[activeTab].map((feedback) => (
                <FeedbackCard
                  key={feedback.id}
                  feedback={feedback}
                  compact={false}
                  interactive={true}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Helpful Hint */}
      <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground">
        <Sparkles className="size-3.5 text-primary" />
        <span>Click the upvote counters to test the live micro-interaction bounce.</span>
      </div>
    </section>
  )
}
