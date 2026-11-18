"use client"

import * as React from "react"
import { AlertCircle, Globe, Layers } from "lucide-react"

interface BoardSummaryStripProps {
  totalBoards: number
  activeBoards: number
  totalPendingReview: number
}

export function BoardSummaryStrip({
  totalBoards,
  activeBoards,
  totalPendingReview,
}: BoardSummaryStripProps) {
  return (
    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
      {/* Total Boards */}
      <div className="flex items-center gap-2 rounded-xl border border-border/80 bg-card px-3 py-1.5 shadow-2xs">
        <Layers className="size-4 text-primary shrink-0" aria-hidden="true" />
        <div className="flex items-baseline gap-1 text-xs">
          <span className="font-bold text-foreground font-sans">{totalBoards}</span>
          <span className="text-muted-foreground">{totalBoards === 1 ? "Board" : "Boards"}</span>
        </div>
      </div>

      {/* Active Public Boards */}
      <div className="flex items-center gap-2 rounded-xl border border-border/80 bg-card px-3 py-1.5 shadow-2xs">
        <Globe className="size-4 text-s-done shrink-0" aria-hidden="true" />
        <div className="flex items-baseline gap-1 text-xs">
          <span className="font-bold text-foreground font-sans">{activeBoards}</span>
          <span className="text-muted-foreground">Active Public</span>
        </div>
      </div>

      {/* Pending Reviews Across All Boards */}
      <div className="flex items-center gap-2 rounded-xl border border-border/80 bg-card px-3 py-1.5 shadow-2xs">
        <AlertCircle
          className={
            totalPendingReview > 0
              ? "size-4 text-s-review shrink-0"
              : "size-4 text-muted-foreground shrink-0"
          }
          aria-hidden="true"
        />
        <div className="flex items-baseline gap-1 text-xs">
          <span className="font-bold text-foreground font-sans">
            {totalPendingReview}
          </span>
          <span className="text-muted-foreground">Pending Review</span>
        </div>
      </div>
    </div>
  )
}
