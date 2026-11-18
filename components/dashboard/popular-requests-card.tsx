"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowUpRight, ChevronRight, ThumbsUp } from "lucide-react"
import { cn } from "@/lib/utils"

export type FeedbackStatus = "review" | "planned" | "progress" | "done"

export interface PopularRequestItem {
  id: string
  rank: number
  title: string
  category: string
  status: FeedbackStatus
  votes: number
}

interface PopularRequestsCardProps {
  requests: PopularRequestItem[]
  viewAllHref?: string
  className?: string
}

const STATUS_CONFIG: Record<
  FeedbackStatus,
  { label: string; textClass: string; bgSoftClass: string; dotClass: string }
> = {
  review: {
    label: "Under Review",
    textClass: "text-s-review",
    bgSoftClass: "bg-s-review-soft",
    dotClass: "bg-s-review",
  },
  planned: {
    label: "Planned",
    textClass: "text-s-planned",
    bgSoftClass: "bg-s-planned-soft",
    dotClass: "bg-s-planned",
  },
  progress: {
    label: "In Progress",
    textClass: "text-s-progress",
    bgSoftClass: "bg-s-progress-soft",
    dotClass: "bg-s-progress",
  },
  done: {
    label: "Completed",
    textClass: "text-s-done",
    bgSoftClass: "bg-s-done-soft",
    dotClass: "bg-s-done",
  },
}

export function PopularRequestsCard({
  requests,
  viewAllHref = "/dashboard/boards",
  className,
}: PopularRequestsCardProps) {
  return (
    <div
      className={cn(
        "bento flex flex-col justify-between p-6 transition-all duration-200 hover:shadow-lift",
        className
      )}
    >
      {/* Header with Title and "View all" action */}
      <div className="flex items-center justify-between pb-4 border-b border-border/60">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-foreground">
            Most popular requests
          </h2>
          <p className="text-xs text-muted-foreground">
            Ideas with the highest community upvotes
          </p>
        </div>

        <Link
          href={viewAllHref}
          className="inline-flex items-center gap-1 text-xs font-semibold text-primary transition-colors hover:text-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md px-2 py-1"
        >
          <span>View all</span>
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>

      {/* Numbered List of Popular Requests */}
      <div className="divide-y divide-border/50">
        {requests.map((item) => {
          const statusInfo = STATUS_CONFIG[item.status] || STATUS_CONFIG.review

          return (
            <div
              key={item.id}
              className="group flex items-center justify-between gap-3 py-3 transition-colors hover:bg-secondary/30 rounded-xl px-2.5 -mx-2.5 cursor-pointer"
            >
              {/* Left: Number + Title + Category Tag */}
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-lg bg-secondary text-xs font-bold text-muted-foreground group-hover:bg-primary-soft group-hover:text-primary transition-colors">
                  {item.rank}
                </span>

                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                    {item.title}
                  </p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[11px] font-medium text-muted-foreground bg-secondary/80 px-2 py-0.5 rounded-md">
                      {item.category}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right: Status Pill & Upvote Count */}
              <div className="flex items-center gap-2.5 shrink-0">
                {/* Status Badge */}
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium",
                    statusInfo.bgSoftClass,
                    statusInfo.textClass
                  )}
                >
                  <span className={cn("size-1.5 rounded-full", statusInfo.dotClass)} />
                  <span className="hidden sm:inline">{statusInfo.label}</span>
                </span>

                {/* Upvotes Counter Badge */}
                <div className="flex items-center gap-1 rounded-xl border border-border/80 bg-card px-2.5 py-1 text-xs font-bold text-foreground shadow-2xs group-hover:border-primary/40 transition-colors">
                  <ThumbsUp className="size-3.5 text-primary shrink-0" aria-hidden="true" />
                  <span>{item.votes}</span>
                </div>

                <ChevronRight className="size-4 text-muted-foreground/60 group-hover:text-foreground transition-transform group-hover:translate-x-0.5" />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
