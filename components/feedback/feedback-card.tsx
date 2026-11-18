"use client"

import * as React from "react"
import { MessageSquare, Clock } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Feedback } from "@/types/Feedback"
import { VoteButton } from "@/components/feedback/vote-button"
import { StatusBadge } from "@/components/feedback/status-badge"
import { CategoryTag } from "@/components/feedback/category-tag"

export interface FeedbackCardProps {
  feedback: Feedback
  interactive?: boolean
  compact?: boolean
  className?: string
}

export function FeedbackCard({
  feedback,
  interactive = true,
  compact = false,
  className,
}: FeedbackCardProps) {
  const [currentVotes, setCurrentVotes] = React.useState(feedback.votes)
  const [hasVoted, setHasVoted] = React.useState(false)

  return (
    <div
      className={cn(
        "bento relative flex flex-col justify-between p-5 transition-all duration-200 hover:border-foreground/15 hover:shadow-lift",
        compact ? "p-4 gap-3" : "gap-4",
        className
      )}
    >
      <div className="flex items-start gap-3.5">
        {/* Left: Upvote button */}
        <div className="shrink-0 pt-0.5">
          {interactive ? (
            <VoteButton
              initialVotes={feedback.votes}
              initialVoted={hasVoted}
              onVoteChange={(nextVotes, nextVoted) => {
                setCurrentVotes(nextVotes)
                setHasVoted(nextVoted)
              }}
              size={compact ? "sm" : "default"}
              ariaLabel={`Upvote ${feedback.title}`}
            />
          ) : (
            <div className="flex flex-col items-center justify-center w-12 py-1.5 rounded-xl border border-border bg-muted/60 text-muted-foreground text-xs font-semibold">
              <span className="font-mono font-bold">{currentVotes}</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <StatusBadge status={feedback.status} />
            <CategoryTag category={feedback.category} />
          </div>

          <h3 className="text-base font-bold text-foreground tracking-tight leading-snug line-clamp-1">
            {feedback.title}
          </h3>

          <p className="mt-1 text-sm text-muted-foreground leading-relaxed line-clamp-2">
            {feedback.description}
          </p>

          {feedback.adminResponse && !compact && (
            <div className="mt-3 rounded-xl border border-border/70 bg-secondary/50 p-3 text-xs text-foreground/90">
              <span className="font-semibold text-primary block mb-0.5">
                Echo Team Response:
              </span>
              <p className="text-muted-foreground leading-normal line-clamp-2">
                {feedback.adminResponse}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Card Footer */}
      <div className="flex items-center justify-between border-t border-border/60 pt-3 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <span className="font-medium text-foreground/80">@{feedback.author}</span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Clock className="size-3" aria-hidden="true" />
            {feedback.updated}
          </span>
        </div>

        <div className="flex items-center gap-1 font-medium">
          <MessageSquare className="size-3.5" aria-hidden="true" />
          <span>{feedback.tags?.length || 2} comments</span>
        </div>
      </div>
    </div>
  )
}
