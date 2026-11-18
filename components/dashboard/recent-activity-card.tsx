"use client"

import * as React from "react"
import { CheckCircle2, Clock, MessageSquare, ThumbsUp } from "lucide-react"
import { cn } from "@/lib/utils"

export type ActivityType = "vote" | "status" | "comment" | "new"

export interface ActivityItem {
  id: string
  userName: string
  userAvatar?: string
  action: string
  featureTitle: string
  timeAgo: string
  type: ActivityType
}

interface RecentActivityCardProps {
  activities: ActivityItem[]
  className?: string
}

export function RecentActivityCard({
  activities,
  className,
}: RecentActivityCardProps) {
  const getActionIcon = (type: ActivityType) => {
    switch (type) {
      case "vote":
        return <ThumbsUp className="size-3 text-primary" aria-hidden="true" />
      case "status":
        return <CheckCircle2 className="size-3 text-s-done" aria-hidden="true" />
      case "comment":
        return <MessageSquare className="size-3 text-s-progress" aria-hidden="true" />
      case "new":
      default:
        return <Clock className="size-3 text-s-review" aria-hidden="true" />
    }
  }

  return (
    <div
      className={cn(
        "bento flex flex-col justify-between p-6 transition-all duration-200 hover:shadow-lift",
        className
      )}
    >
      {/* Header */}
      <div className="pb-4 border-b border-border/60">
        <h2 className="text-base sm:text-lg font-bold text-foreground">
          Recent activity
        </h2>
        <p className="text-xs text-muted-foreground">
          Live stream of community actions and updates
        </p>
      </div>

      {/* Activity Timeline List */}
      <div className="divide-y divide-border/50">
        {activities.map((item) => {
          const initials = item.userName
            .split(" ")
            .map((n) => n[0])
            .join("")
            .slice(0, 2)
            .toUpperCase()

          return (
            <div
              key={item.id}
              className="flex items-start justify-between gap-3 py-3 transition-colors hover:bg-secondary/30 rounded-xl px-2.5 -mx-2.5"
            >
              {/* Left: Avatar with type mini-badge */}
              <div className="flex items-start gap-3 min-w-0">
                <div className="relative size-8 shrink-0">
                  <div className="flex size-full items-center justify-center rounded-full bg-primary-soft text-xs font-bold text-primary select-none border border-border/40">
                    {item.userAvatar ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.userAvatar}
                        alt={item.userName}
                        className="size-full rounded-full object-cover"
                      />
                    ) : (
                      <span>{initials}</span>
                    )}
                  </div>
                  {/* Action badge overlay */}
                  <div className="absolute -bottom-1 -right-1 flex size-4 items-center justify-center rounded-full bg-card border border-border/80 shadow-2xs">
                    {getActionIcon(item.type)}
                  </div>
                </div>

                {/* Text summary */}
                <div className="min-w-0">
                  <p className="text-xs text-foreground leading-snug">
                    <span className="font-semibold">{item.userName}</span>{" "}
                    <span className="text-muted-foreground">{item.action}</span>{" "}
                    <span className="font-semibold text-primary underline decoration-primary/30 underline-offset-2">
                      {item.featureTitle}
                    </span>
                  </p>
                </div>
              </div>

              {/* Relative Timestamp */}
              <span className="text-[11px] font-medium text-muted-foreground shrink-0 whitespace-nowrap pl-2">
                {item.timeAgo}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
