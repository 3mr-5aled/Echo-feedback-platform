"use client"

import * as React from "react"
import { Plus, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { KanbanColumn } from "@/components/roadmap/kanban-column"
import { KanbanItem, KanbanPriority, KanbanStatus } from "@/components/roadmap/kanban-card"

const INITIAL_ROADMAP: KanbanItem[] = [
  // Planned (2 items)
  {
    id: "kb-1",
    title: "Add dark mode",
    priority: "High",
    progress: 65,
    votes: 482,
    commentsCount: 3,
    status: "planned",
  },
  {
    id: "kb-2",
    title: "Integrate Slack notifications",
    priority: "High",
    progress: 15,
    votes: 356,
    commentsCount: 1,
    status: "planned",
  },

  // In Progress (2 items)
  {
    id: "kb-3",
    title: "Improve mobile experience",
    priority: "Medium",
    progress: 40,
    votes: 298,
    commentsCount: 1,
    status: "progress",
  },
  {
    id: "kb-4",
    title: "Add custom branding",
    priority: "Medium",
    progress: 10,
    votes: 187,
    commentsCount: 1,
    status: "progress",
  },

  // Completed (2 items)
  {
    id: "kb-5",
    title: "Export feedback to CSV",
    priority: "Medium",
    progress: 100,
    votes: 214,
    commentsCount: 0,
    status: "done",
  },
  {
    id: "kb-6",
    title: "Duplicate notifications on mention",
    priority: "High",
    progress: 100,
    votes: 74,
    commentsCount: 0,
    status: "done",
  },
]

export function RoadmapShell() {
  const [items, setItems] = React.useState<KanbanItem[]>(INITIAL_ROADMAP)
  const [isQuickAddOpen, setIsQuickAddOpen] = React.useState(false)

  // Quick Add Form state
  const [newTitle, setNewTitle] = React.useState("")
  const [newPriority, setNewPriority] = React.useState<KanbanPriority>("Medium")
  const [newStatus, setNewStatus] = React.useState<KanbanStatus>("planned")
  const [newProgress, setNewProgress] = React.useState<number>(25)

  const handleMoveStatus = (id: string, newStatus: KanbanStatus) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item
        // Auto-update progress if moved to Completed or keep reasonable baseline
        let updatedProgress = item.progress
        if (newStatus === "done") updatedProgress = 100
        else if (newStatus === "planned" && updatedProgress === 100) updatedProgress = 30
        else if (newStatus === "progress" && updatedProgress === 100) updatedProgress = 50

        return {
          ...item,
          status: newStatus,
          progress: updatedProgress,
        }
      })
    )
  }

  const handleQuickAdd = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTitle.trim()) return

    const newItem: KanbanItem = {
      id: `kb-${Date.now()}`,
      title: newTitle.trim(),
      priority: newPriority,
      progress: newStatus === "done" ? 100 : newProgress,
      votes: 1,
      commentsCount: 0,
      status: newStatus,
    }

    setItems((prev) => [newItem, ...prev])
    setNewTitle("")
    setNewProgress(25)
    setIsQuickAddOpen(false)
  }

  const plannedItems = items.filter((item) => item.status === "planned")
  const progressItems = items.filter((item) => item.status === "progress")
  const doneItems = items.filter((item) => item.status === "done")

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in-50 duration-200">
      {/* Top Header: Title, Subtitle & "+ Quick add" Button matching photo */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground font-sans">
            Roadmap
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Drag cards between columns to update their status.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsQuickAddOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-xs hover:bg-primary/90 transition-all active:scale-[0.98] cursor-pointer self-start sm:self-auto"
        >
          <Plus className="size-4 stroke-[2.5]" aria-hidden="true" />
          <span>Quick add</span>
        </button>
      </div>

      {/* 3 Kanban Columns Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
        <KanbanColumn
          status="planned"
          title="Planned"
          dotClass="bg-primary"
          items={plannedItems}
          onMoveStatus={handleMoveStatus}
        />

        <KanbanColumn
          status="progress"
          title="In Progress"
          dotClass="bg-[#EA580C]"
          items={progressItems}
          onMoveStatus={handleMoveStatus}
        />

        <KanbanColumn
          status="done"
          title="Completed"
          dotClass="bg-[#10B981]"
          items={doneItems}
          onMoveStatus={handleMoveStatus}
        />
      </div>

      {/* Quick Add Modal */}
      {isQuickAddOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <div
            className="fixed inset-0 bg-background/80 backdrop-blur-xs transition-opacity animate-in fade-in-0 duration-200"
            onClick={() => setIsQuickAddOpen(false)}
            aria-hidden="true"
          />

          <div className="relative w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-lift animate-in fade-in-0 zoom-in-95 duration-200 z-10">
            <div className="flex items-center justify-between pb-3 border-b border-border/60">
              <h3 className="text-base font-bold text-foreground font-sans">Add to Roadmap</h3>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setIsQuickAddOpen(false)}
                className="size-8"
              >
                <X className="size-4" />
              </Button>
            </div>

            <form onSubmit={handleQuickAdd} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-foreground mb-1.5">
                  Feature Title
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Export feedback to CSV"
                  className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1.5">
                    Priority
                  </label>
                  <select
                    value={newPriority}
                    onChange={(e) => setNewPriority(e.target.value as KanbanPriority)}
                    className="w-full rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none"
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1.5">
                    Column
                  </label>
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value as KanbanStatus)}
                    className="w-full rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none"
                  >
                    <option value="planned">Planned</option>
                    <option value="progress">In Progress</option>
                    <option value="done">Completed</option>
                  </select>
                </div>
              </div>

              {newStatus !== "done" && (
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-semibold text-foreground">
                      Initial Progress
                    </label>
                    <span className="text-xs text-muted-foreground font-mono">{newProgress}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="95"
                    step="5"
                    value={newProgress}
                    onChange={(e) => setNewProgress(Number(e.target.value))}
                    className="w-full cursor-pointer accent-primary"
                  />
                </div>
              )}

              <div className="flex justify-end gap-2 pt-2 border-t border-border/60">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setIsQuickAddOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" size="sm" disabled={!newTitle.trim()}>
                  Add Feature
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
