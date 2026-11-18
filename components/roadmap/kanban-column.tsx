"use client"

import * as React from "react"
import { KanbanCard, KanbanItem, KanbanStatus } from "@/components/roadmap/kanban-card"
import { cn } from "@/lib/utils"

interface KanbanColumnProps {
  status: KanbanStatus
  title: string
  dotClass: string
  items: KanbanItem[]
  onMoveStatus: (id: string, newStatus: KanbanStatus) => void
  onVote?: (id: string) => void
  className?: string
}

export function KanbanColumn({
  status,
  title,
  dotClass,
  items,
  onMoveStatus,
  onVote,
  className,
}: KanbanColumnProps) {
  const [isOver, setIsOver] = React.useState(false)

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = "move"
    if (!isOver) {
      setIsOver(true)
    }
  }

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    // Only turn off if leaving column container itself
    if (e.currentTarget.contains(e.relatedTarget as Node)) return
    setIsOver(false)
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsOver(false)
    const itemId = e.dataTransfer.getData("text/plain")
    if (itemId) {
      onMoveStatus(itemId, status)
    }
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={cn(
        "flex flex-col rounded-3xl bg-secondary/40 border border-border/50 p-4 sm:p-5 transition-all duration-200 min-h-[500px]",
        isOver && "ring-2 ring-primary/60 bg-primary/5 border-primary/40",
        className
      )}
    >
      {/* Column Header */}
      <div className="flex items-center justify-between pb-3.5 mb-2 px-1">
        <div className="flex items-center gap-2.5">
          <span className={cn("size-2 rounded-full shrink-0", dotClass)} />
          <h3 className="text-sm font-bold text-foreground font-sans tracking-tight">
            {title}
          </h3>
        </div>

        <span className="text-xs font-semibold text-muted-foreground select-none">
          {items.length}
        </span>
      </div>

      {/* Cards List */}
      <div className="flex flex-col gap-3.5 flex-1">
        {items.map((item) => (
          <KanbanCard
            key={item.id}
            item={item}
            onMoveStatus={onMoveStatus}
            onVote={onVote}
          />
        ))}

        {items.length === 0 && (
          <div
            className={cn(
              "flex flex-1 items-center justify-center rounded-2xl border border-dashed border-border/70 p-6 text-center text-xs text-muted-foreground transition-colors",
              isOver && "border-primary/60 bg-primary/5 text-primary"
            )}
          >
            {isOver ? "Drop card here" : "No features in this stage"}
          </div>
        )}
      </div>
    </div>
  )
}
