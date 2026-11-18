"use client"

import * as React from "react"
import Link from "next/link"
import {
  ExternalLink,
  Globe,
  Lock,
  MessageSquare,
  Milestone,
  MoreVertical,
  ThumbsUp,
  Check,
  Copy,
  Archive,
  RotateCcw,
  Sparkles,
  Smartphone,
  Terminal,
  Cloud,
  Layers,
} from "lucide-react"
import { cn } from "@/lib/utils"

export type BoardStatus = "active" | "review" | "archived"

export interface BoardItemData {
  id: string
  title: string
  slug: string
  description: string
  icon: "web" | "mobile" | "terminal" | "cloud" | "layers" | "sparkles"
  isPublic: boolean
  status: BoardStatus
  totalFeedback: number
  pendingReviewCount: number
  totalVotes: number
  inProgressCount: number
  updatedAt: string
}

interface BoardCardProps {
  board: BoardItemData
  onCopyLink: (slug: string) => void
  onToggleArchive: (id: string) => void
  className?: string
}

const ICON_MAP = {
  web: Globe,
  mobile: Smartphone,
  terminal: Terminal,
  cloud: Cloud,
  layers: Layers,
  sparkles: Sparkles,
}

export function BoardCard({
  board,
  onCopyLink,
  onToggleArchive,
  className,
}: BoardCardProps) {
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [copied, setCopied] = React.useState(false)
  const menuRef = React.useRef<HTMLDivElement>(null)

  const IconComponent = ICON_MAP[board.icon] || Layers
  const hasPendingReview = board.pendingReviewCount > 0
  const isArchived = board.status === "archived"

  // Close menu on click outside
  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false)
      }
    }
    if (menuOpen) {
      document.addEventListener("mousedown", handleClickOutside)
    }
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [menuOpen])

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation()
    onCopyLink(board.slug)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
    setMenuOpen(false)
  }

  return (
    <div
      className={cn(
        "bento relative flex flex-col justify-between p-5 sm:p-6 transition-all duration-200 hover:shadow-lift hover:border-foreground/15",
        isArchived && "opacity-75 bg-muted/40",
        className
      )}
    >
      <div>
        {/* Top Header: App Identity & Notifications */}
        <div className="flex items-start justify-between gap-3">
          {/* App Logo / Icon */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary border border-border/60 shadow-2xs">
              <IconComponent className="size-5" aria-hidden="true" />
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-bold text-foreground truncate">
                  {board.title}
                </h3>
                {board.isPublic ? (
                  <span
                    title="Public board"
                    className="inline-flex items-center gap-1 rounded-full bg-secondary/80 px-2 py-0.5 text-[10px] font-semibold text-muted-foreground"
                  >
                    <Globe className="size-2.5" aria-hidden="true" />
                    Public
                  </span>
                ) : (
                  <span
                    title="Private board"
                    className="inline-flex items-center gap-1 rounded-full bg-secondary/80 px-2 py-0.5 text-[10px] font-semibold text-muted-foreground"
                  >
                    <Lock className="size-2.5" aria-hidden="true" />
                    Private
                  </span>
                )}
              </div>

              {/* Public slug preview */}
              <p className="text-xs font-mono text-muted-foreground/80 truncate mt-0.5">
                /board/{board.slug}
              </p>
            </div>
          </div>

          {/* Contextual Action Menu (•••) */}
          <div className="relative shrink-0" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Board options"
              className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <MoreVertical className="size-4" aria-hidden="true" />
            </button>

            {menuOpen && (
              <div className="absolute right-0 top-full mt-1.5 z-30 w-44 rounded-xl border border-border bg-popover p-1.5 shadow-lift text-popover-foreground animate-in fade-in-0 zoom-in-95 duration-150">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground cursor-pointer"
                >
                  {copied ? (
                    <Check className="size-3.5 text-s-done" aria-hidden="true" />
                  ) : (
                    <Copy className="size-3.5 text-muted-foreground" aria-hidden="true" />
                  )}
                  <span>{copied ? "Copied!" : "Copy public link"}</span>
                </button>

                <Link
                  href={`/board/${board.slug}`}
                  target="_blank"
                  className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                  onClick={() => setMenuOpen(false)}
                >
                  <ExternalLink className="size-3.5 text-muted-foreground" aria-hidden="true" />
                  <span>Open public view</span>
                </Link>

                <div className="my-1 border-t border-border/60" />

                <button
                  type="button"
                  onClick={() => {
                    onToggleArchive(board.id)
                    setMenuOpen(false)
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground cursor-pointer"
                >
                  {isArchived ? (
                    <>
                      <RotateCcw className="size-3.5 text-primary" aria-hidden="true" />
                      <span>Restore board</span>
                    </>
                  ) : (
                    <>
                      <Archive className="size-3.5 text-destructive" aria-hidden="true" />
                      <span className="text-destructive">Archive board</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Board Description */}
        <p className="mt-3 text-xs sm:text-sm text-muted-foreground line-clamp-2 leading-relaxed">
          {board.description}
        </p>

        {/* Live Notification Pill */}
        <div className="mt-4">
          {isArchived ? (
            <div className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-muted-foreground">
              <Archive className="size-3" aria-hidden="true" />
              <span>Archived board</span>
            </div>
          ) : hasPendingReview ? (
            <div className="inline-flex items-center gap-1.5 rounded-full bg-s-review-soft px-3 py-1 text-xs font-semibold text-s-review border border-s-review/20">
              <span className="relative flex size-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-s-review opacity-75" />
                <span className="relative inline-flex rounded-full size-2 bg-s-review" />
              </span>
              <span>{board.pendingReviewCount} new awaiting review</span>
            </div>
          ) : (
            <div className="inline-flex items-center gap-1.5 rounded-full bg-s-done-soft px-2.5 py-1 text-xs font-medium text-s-done border border-s-done/20">
              <Check className="size-3" aria-hidden="true" />
              <span>All caught up</span>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Area: Metrics & Quick Actions */}
      <div className="mt-6 pt-4 border-t border-border/60">
        {/* Metric Chips */}
        <div className="grid grid-cols-3 gap-2 pb-4 text-center">
          <div className="rounded-lg bg-secondary/50 p-2 border border-border/40">
            <div className="flex items-center justify-center gap-1 text-[11px] font-medium text-muted-foreground">
              <MessageSquare className="size-3" aria-hidden="true" />
              <span>Ideas</span>
            </div>
            <p className="mt-1 text-base font-bold text-foreground font-sans">
              {board.totalFeedback}
            </p>
          </div>

          <div className="rounded-lg bg-secondary/50 p-2 border border-border/40">
            <div className="flex items-center justify-center gap-1 text-[11px] font-medium text-muted-foreground">
              <ThumbsUp className="size-3" aria-hidden="true" />
              <span>Votes</span>
            </div>
            <p className="mt-1 text-base font-bold text-foreground font-sans">
              {board.totalVotes}
            </p>
          </div>

          <div className="rounded-lg bg-secondary/50 p-2 border border-border/40">
            <div className="flex items-center justify-center gap-1 text-[11px] font-medium text-muted-foreground">
              <Milestone className="size-3" aria-hidden="true" />
              <span>Roadmap</span>
            </div>
            <p className="mt-1 text-base font-bold text-foreground font-sans">
              {board.inProgressCount}
            </p>
          </div>
        </div>

        {/* Buttons Row */}
        <div className="flex items-center gap-2">
          <Link
            href={`/dashboard/boards/${board.id}/feedback`}
            className="flex-1 inline-flex items-center justify-center rounded-xl bg-primary px-3 py-2 text-xs font-bold text-primary-foreground shadow-xs transition-all duration-150 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Manage Feedback
          </Link>

          <Link
            href={`/board/${board.slug}`}
            target="_blank"
            title="Open public board"
            aria-label="Open public board in new tab"
            className="inline-flex size-9 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ExternalLink className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  )
}
