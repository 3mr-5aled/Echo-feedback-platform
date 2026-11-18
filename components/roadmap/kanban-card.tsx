"use client"

import * as React from "react"
import { GripVertical, MessageSquare } from "lucide-react"
import { cn } from "@/lib/utils"

export type KanbanStatus = "planned" | "progress" | "done"
export type KanbanPriority = "Low" | "Medium" | "High"

export interface KanbanItem {
  id: string
  title: string
  priority: KanbanPriority
  progress: number // percentage 0 - 100
  votes: number
  commentsCount: number
  status: KanbanStatus
}

interface KanbanCardProps {
  item: KanbanItem
  onMoveStatus: (id: string, newStatus: KanbanStatus) => void
  onVote?: (id: string) => void
  className?: string
}

const PRIORITY_STYLES: Record<KanbanPriority, { text: string; bg: string }> = {
  High: {
    text: "text-[#EF4444] dark:text-rose-400",
    bg: "bg-[#FEE2E2] dark:bg-rose-950/40",
  },
  Medium: {
    text: "text-[#D97706] dark:text-amber-400",
    bg: "bg-[#FEF3C7] dark:bg-amber-950/40",
  },
  Low: {
    text: "text-primary dark:text-blue-400",
    bg: "bg-primary-soft dark:bg-blue-950/40",
  },
}

export function KanbanCard({ item, onMoveStatus, onVote, className }: KanbanCardProps) {
  const [showMoveMenu, setShowMoveMenu] = React.useState(false)
  const [isDragging, setIsDragging] = React.useState(false)
  const [hasVoted, setHasVoted] = React.useState(false)
  const [voteCount, setVoteCount] = React.useState(item.votes)
  const menuRef = React.useRef<HTMLDivElement>(null)

  const priorityStyle = PRIORITY_STYLES[item.priority] || PRIORITY_STYLES.Medium

  // Close move menu on outside click
  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMoveMenu(false)
      }
    }
    if (showMoveMenu) {
      document.addEventListener("mousedown", handleClickOutside)
    }
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [showMoveMenu])

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    e.dataTransfer.setData("text/plain", item.id)
    e.dataTransfer.effectAllowed = "move"
    setIsDragging(true)
  }

  const handleDragEnd = () => {
    setIsDragging(false)
  }

  const handleVoteToggle = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (hasVoted) {
      setVoteCount((prev) => prev - 1)
      setHasVoted(false)
    } else {
      setVoteCount((prev) => prev + 1)
      setHasVoted(true)
    }
    onVote?.(item.id)
  }

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      className={cn(
        "group relative select-none rounded-2xl border border-border/80 bg-card p-4 sm:p-5 shadow-card transition-all duration-200 hover:shadow-lift hover:border-foreground/15 cursor-grab active:cursor-grabbing",
        isDragging && "opacity-40 scale-[0.98] ring-2 ring-primary border-primary border-dashed",
        className
      )}
    >
      {/* Top Header: Title & 6-dot Drag Handle */}
      <div className="flex items-start justify-between gap-3">
        <h4 className="text-[15px] font-bold text-foreground font-sans leading-snug line-clamp-2">
          {item.title}
        </h4>

        <div className="relative shrink-0" ref={menuRef}>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setShowMoveMenu((prev) => !prev)
            }}
            aria-label="Drag handle or change status"
            className="flex size-7 items-center justify-center rounded-lg text-muted-foreground/70 hover:bg-secondary hover:text-foreground cursor-pointer transition-colors"
          >
            <GripVertical className="size-4" aria-hidden="true" />
          </button>

          {/* Quick status switch popup */}
          {showMoveMenu && (
            <div className="absolute right-0 top-full mt-1.5 z-40 w-40 rounded-xl border border-border bg-popover p-1.5 shadow-lift text-popover-foreground text-xs animate-in fade-in-50 zoom-in-95">
              <span className="block px-2.5 py-1 text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                Move to:
              </span>
              {item.status !== "planned" && (
                <button
                  type="button"
                  onClick={() => {
                    onMoveStatus(item.id, "planned")
                    setShowMoveMenu(false)
                  }}
                  className="w-full text-left rounded-lg px-2.5 py-1.5 font-medium hover:bg-accent cursor-pointer transition-colors flex items-center gap-2"
                >
                  <span className="size-2 rounded-full bg-primary" />
                  Planned
                </button>
              )}
              {item.status !== "progress" && (
                <button
                  type="button"
                  onClick={() => {
                    onMoveStatus(item.id, "progress")
                    setShowMoveMenu(false)
                  }}
                  className="w-full text-left rounded-lg px-2.5 py-1.5 font-medium hover:bg-accent cursor-pointer transition-colors flex items-center gap-2"
                >
                  <span className="size-2 rounded-full bg-s-progress" />
                  In Progress
                </button>
              )}
              {item.status !== "done" && (
                <button
                  type="button"
                  onClick={() => {
                    onMoveStatus(item.id, "done")
                    setShowMoveMenu(false)
                  }}
                  className="w-full text-left rounded-lg px-2.5 py-1.5 font-medium hover:bg-accent cursor-pointer transition-colors flex items-center gap-2"
                >
                  <span className="size-2 rounded-full bg-s-done" />
                  Completed
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Priority Badge */}
      <div className="mt-2.5">
        <span
          className={cn(
            "inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-bold tracking-tight",
            priorityStyle.bg,
            priorityStyle.text
          )}
        >
          {item.priority}
        </span>
      </div>

      {/* Progress Bar (Exact blue pill line) */}
      <div className="mt-3.5">
        <div className="h-1.5 w-full rounded-full bg-secondary/80 overflow-hidden">
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${item.progress}%` }}
          />
        </div>
      </div>

      {/* Bottom Row: Upvotes (▲), Comments (💬), and Percentage (e.g. 65%) */}
      <div className="mt-3.5 flex items-center justify-between text-xs pt-0.5">
        <div className="flex items-center gap-3.5">
          {/* Upvotes (▲ Count) */}
          <button
            type="button"
            onClick={handleVoteToggle}
            aria-label={`Upvote. Current count: ${voteCount}`}
            className={cn(
              "flex items-center gap-1 font-bold text-[12px] text-primary transition-transform active:scale-95 cursor-pointer",
              hasVoted && "text-primary drop-shadow-xs"
            )}
          >
            <span className="text-[11px] leading-none select-none">▲</span>
            <span>{voteCount}</span>
          </button>

          {/* Comments Count */}
          <div className="flex items-center gap-1 text-muted-foreground font-medium text-[12px]">
            <MessageSquare className="size-3.5 shrink-0 opacity-80" aria-hidden="true" />
            <span>{item.commentsCount}</span>
          </div>
        </div>

        {/* Progression Percentage */}
        <span className="text-[12px] font-medium text-muted-foreground select-none">
          {item.progress}%
        </span>
      </div>
    </div>
  )
}
