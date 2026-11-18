"use client"

import * as React from "react"
import { ChevronUp } from "lucide-react"
import { cn } from "@/lib/utils"

export interface VoteButtonProps {
  initialVotes: number
  initialVoted?: boolean
  onVoteChange?: (votes: number, voted: boolean) => void
  orientation?: "vertical" | "horizontal"
  size?: "sm" | "default" | "lg"
  className?: string
  ariaLabel?: string
}

export function VoteButton({
  initialVotes,
  initialVoted = false,
  onVoteChange,
  orientation = "vertical",
  size = "default",
  className,
  ariaLabel,
}: VoteButtonProps) {
  const [voted, setVoted] = React.useState(initialVoted)
  const [votes, setVotes] = React.useState(initialVotes)
  const [isAnimating, setIsAnimating] = React.useState(false)

  const handleVote = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    e.stopPropagation()

    const nextVoted = !voted
    const nextVotes = nextVoted ? votes + 1 : votes - 1

    setVoted(nextVoted)
    setVotes(nextVotes)

    if (nextVoted) {
      setIsAnimating(true)
      setTimeout(() => setIsAnimating(false), 320)
    }

    if (onVoteChange) {
      onVoteChange(nextVotes, nextVoted)
    }
  }

  const isVertical = orientation === "vertical"

  const sizeClasses = {
    sm: isVertical ? "w-11 py-1.5 text-xs" : "px-2.5 py-1 text-xs gap-1",
    default: isVertical ? "w-13 py-2 text-xs" : "px-3 py-1.5 text-xs gap-1.5",
    lg: isVertical ? "w-16 py-2.5 text-sm" : "px-4 py-2 text-sm gap-2",
  }[size]

  return (
    <button
      type="button"
      onClick={handleVote}
      aria-label={ariaLabel || `Upvote (${votes} votes)`}
      aria-pressed={voted}
      className={cn(
        "group relative flex items-center justify-center font-semibold rounded-xl border transition-all duration-200 select-none",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        "active:scale-[0.96]",
        isVertical ? "flex-col" : "flex-row",
        voted
          ? "border-primary bg-primary text-primary-foreground shadow-xs"
          : "border-border bg-card hover:bg-accent hover:border-foreground/20 text-foreground hover:shadow-lift",
        sizeClasses,
        className
      )}
    >
      <ChevronUp
        className={cn(
          "transition-transform duration-200 shrink-0",
          size === "sm" ? "size-3.5" : size === "lg" ? "size-5" : "size-4",
          voted ? "translate-y-0" : "group-hover:-translate-y-0.5",
          isAnimating && "animate-vote"
        )}
        aria-hidden="true"
      />
      <span
        className={cn(
          "font-mono font-bold leading-none tracking-tight",
          isAnimating && "animate-vote"
        )}
      >
        {votes}
      </span>
    </button>
  )
}
