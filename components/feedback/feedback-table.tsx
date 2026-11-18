"use client"

import * as React from "react"
import {
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  Search,
  ThumbsUp,
  Trash2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export type TableStatus = "review" | "planned" | "progress" | "done"
export type TableCategory = "UI/UX" | "Integrations" | "Performance" | "Feature Request" | "Bug" | "Mobile"

export interface FeedbackTableRow {
  id: string
  title: string
  description: string
  author: string
  authorEmail: string
  category: TableCategory
  status: TableStatus
  votes: number
  commentsCount: number
  createdAt: string
  boardName?: string
}

const INITIAL_FEEDBACK_ROWS: FeedbackTableRow[] = [
  {
    id: "fb-1",
    title: "Add dark mode support across entire platform",
    description: "Support system default preference and manual toggle in user settings.",
    author: "Alex Rivera",
    authorEmail: "alex@example.com",
    category: "UI/UX",
    status: "progress",
    votes: 482,
    commentsCount: 3,
    createdAt: "2d ago",
    boardName: "Echo Web Platform",
  },
  {
    id: "fb-2",
    title: "Integrate Slack notifications for new votes",
    description: "Post automated notifications into customer-specified Slack channels.",
    author: "Elena Rostova",
    authorEmail: "elena@acme.co",
    category: "Integrations",
    status: "planned",
    votes: 356,
    commentsCount: 1,
    createdAt: "4d ago",
    boardName: "Echo Web Platform",
  },
  {
    id: "fb-3",
    title: "Improve mobile navigation and touch targets",
    description: "Certain submenus are hard to tap on compact iOS screens.",
    author: "Marcus Chen",
    authorEmail: "mchen@tech.io",
    category: "Mobile",
    status: "progress",
    votes: 298,
    commentsCount: 1,
    createdAt: "1w ago",
    boardName: "Echo Mobile",
  },
  {
    id: "fb-4",
    title: "Export feedback to CSV and JSON formats",
    description: "Allow workspace owners to download raw voting data and customer emails.",
    author: "Sarah Jenkins",
    authorEmail: "sarah@startup.dev",
    category: "Performance",
    status: "done",
    votes: 214,
    commentsCount: 0,
    createdAt: "2w ago",
    boardName: "Echo Web Platform",
  },
  {
    id: "fb-5",
    title: "Add custom branding & CNAME custom domains",
    description: "Allow running feedback.mycompany.com with custom brand colors.",
    author: "David Kim",
    authorEmail: "dkim@corp.com",
    category: "Feature Request",
    status: "progress",
    votes: 187,
    commentsCount: 1,
    createdAt: "2w ago",
    boardName: "Echo Web Platform",
  },
  {
    id: "fb-6",
    title: "Duplicate notifications trigger on mention",
    description: "Email notifications trigger twice when user is mentioned in comment.",
    author: "Sophia Laurent",
    authorEmail: "sophia@design.fr",
    category: "Bug",
    status: "done",
    votes: 74,
    commentsCount: 2,
    createdAt: "3w ago",
    boardName: "Developer API",
  },
  {
    id: "fb-7",
    title: "Figma design token synchronization webhook",
    description: "Sync design variables and roadmap states with Figma components.",
    author: "Liam O'Connor",
    authorEmail: "liam@irish.design",
    category: "Integrations",
    status: "review",
    votes: 45,
    commentsCount: 0,
    createdAt: "3d ago",
    boardName: "Echo Web Platform",
  },
]

const STATUS_CONFIG: Record<TableStatus, { label: string; textClass: string; bgSoftClass: string }> = {
  review: { label: "Under Review", textClass: "text-s-review", bgSoftClass: "bg-s-review-soft" },
  planned: { label: "Planned", textClass: "text-s-planned", bgSoftClass: "bg-s-planned-soft" },
  progress: { label: "In Progress", textClass: "text-s-progress", bgSoftClass: "bg-s-progress-soft" },
  done: { label: "Completed", textClass: "text-s-done", bgSoftClass: "bg-s-done-soft" },
}

interface FeedbackTableProps {
  boardId?: string
  boardTitle?: string
}

export function FeedbackTable({ boardId, boardTitle }: FeedbackTableProps) {
  const [data, setData] = React.useState<FeedbackTableRow[]>(INITIAL_FEEDBACK_ROWS)
  const [searchQuery, setSearchQuery] = React.useState("")
  const [selectedStatus, setSelectedStatus] = React.useState<string>("all")
  const [selectedCategory, setSelectedCategory] = React.useState<string>("all")
  const [selectedIds, setSelectedIds] = React.useState<Set<string>>(new Set())

  // Toggle single row selection
  const toggleSelectRow = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  // Filtered rows
  const filteredRows = React.useMemo(() => {
    return data.filter((row) => {
      if (selectedStatus !== "all" && row.status !== selectedStatus) return false
      if (selectedCategory !== "all" && row.category !== selectedCategory) return false
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim()
        const matchTitle = row.title.toLowerCase().includes(query)
        const matchAuthor = row.author.toLowerCase().includes(query)
        const matchDesc = row.description.toLowerCase().includes(query)
        return matchTitle || matchAuthor || matchDesc
      }
      return true
    })
  }, [data, selectedStatus, selectedCategory, searchQuery])

  // Select all visible
  const isAllSelected = filteredRows.length > 0 && filteredRows.every((r) => selectedIds.has(r.id))
  const toggleSelectAll = () => {
    if (isAllSelected) {
      setSelectedIds(new Set())
    } else {
      setSelectedIds(new Set(filteredRows.map((r) => r.id)))
    }
  }

  // Bulk status update
  const handleBulkStatusChange = (status: TableStatus) => {
    setData((prev) =>
      prev.map((r) => (selectedIds.has(r.id) ? { ...r, status } : r))
    )
    setSelectedIds(new Set())
  }

  // Bulk delete
  const handleBulkDelete = () => {
    setData((prev) => prev.filter((r) => !selectedIds.has(r.id)))
    setSelectedIds(new Set())
  }

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-200">
      {/* Top Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground font-sans">
          {boardTitle ? `${boardTitle} Feedback` : "All Customer Feedback"}
        </h1>
        <p className="text-sm text-muted-foreground">
          Browse, filter, and batch-triage incoming community feedback.
        </p>
      </div>

      {/* Filter and Search Controls Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Search */}
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search feedback, authors..."
            className="w-full rounded-xl border border-input bg-card pl-9 pr-3 py-2 text-xs text-foreground placeholder:text-muted-foreground shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>

        {/* Dropdown Filters */}
        <div className="flex items-center gap-2">
          {/* Status Select */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="rounded-xl border border-input bg-card px-3 py-2 text-xs font-medium text-foreground shadow-2xs focus:outline-none"
          >
            <option value="all">All Statuses</option>
            <option value="review">Under Review</option>
            <option value="planned">Planned</option>
            <option value="progress">In Progress</option>
            <option value="done">Completed</option>
          </select>

          {/* Category Select */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="rounded-xl border border-input bg-card px-3 py-2 text-xs font-medium text-foreground shadow-2xs focus:outline-none"
          >
            <option value="all">All Categories</option>
            <option value="UI/UX">UI/UX</option>
            <option value="Integrations">Integrations</option>
            <option value="Performance">Performance</option>
            <option value="Feature Request">Feature Request</option>
            <option value="Bug">Bug</option>
            <option value="Mobile">Mobile</option>
          </select>
        </div>
      </div>

      {/* Floating Bulk Action Bar */}
      {selectedIds.size > 0 && (
        <div className="flex items-center justify-between rounded-2xl border border-border bg-ink px-4 py-2.5 text-ink-foreground shadow-lift animate-in fade-in duration-150">
          <span className="text-xs font-semibold">
            {selectedIds.size} {selectedIds.size === 1 ? "item" : "items"} selected
          </span>

          <div className="flex items-center gap-2">
            <span className="text-xs opacity-75 hidden sm:inline">Set status:</span>
            <Button
              type="button"
              size="xs"
              variant="outline"
              onClick={() => handleBulkStatusChange("review")}
              className="bg-transparent border-white/20 text-white hover:bg-white/10"
            >
              Review
            </Button>
            <Button
              type="button"
              size="xs"
              variant="outline"
              onClick={() => handleBulkStatusChange("planned")}
              className="bg-transparent border-white/20 text-white hover:bg-white/10"
            >
              Planned
            </Button>
            <Button
              type="button"
              size="xs"
              variant="outline"
              onClick={() => handleBulkStatusChange("progress")}
              className="bg-transparent border-white/20 text-white hover:bg-white/10"
            >
              Progress
            </Button>
            <Button
              type="button"
              size="xs"
              variant="outline"
              onClick={() => handleBulkStatusChange("done")}
              className="bg-transparent border-white/20 text-white hover:bg-white/10"
            >
              Done
            </Button>

            <div className="h-4 w-px bg-white/20 mx-1" />

            <Button
              type="button"
              size="xs"
              variant="destructive"
              onClick={handleBulkDelete}
              className="gap-1"
            >
              <Trash2 className="size-3" />
              <span className="hidden sm:inline">Delete</span>
            </Button>
          </div>
        </div>
      )}

      {/* Table Surface */}
      <div className="bento overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-border bg-secondary/50 font-semibold text-muted-foreground uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-3.5 w-10 text-center">
                  <input
                    type="checkbox"
                    checked={isAllSelected}
                    onChange={toggleSelectAll}
                    aria-label="Select all rows"
                    className="size-4 rounded border-input cursor-pointer"
                  />
                </th>
                <th className="p-3.5">Title & Description</th>
                <th className="p-3.5">Author</th>
                <th className="p-3.5">Category</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-center">Votes</th>
                <th className="p-3.5 text-center">Comments</th>
                <th className="p-3.5">Created</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-border/60">
              {filteredRows.map((row) => {
                const isSelected = selectedIds.has(row.id)
                const statusInfo = STATUS_CONFIG[row.status] || STATUS_CONFIG.review

                return (
                  <tr
                    key={row.id}
                    className={cn(
                      "transition-colors hover:bg-secondary/40",
                      isSelected && "bg-primary-soft/40"
                    )}
                  >
                    <td className="p-3.5 text-center">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleSelectRow(row.id)}
                        aria-label={`Select ${row.title}`}
                        className="size-4 rounded border-input cursor-pointer"
                      />
                    </td>

                    <td className="p-3.5 max-w-sm">
                      <p className="font-bold text-foreground truncate">{row.title}</p>
                      <p className="text-muted-foreground truncate text-[11px] mt-0.5">
                        {row.description}
                      </p>
                    </td>

                    <td className="p-3.5 whitespace-nowrap">
                      <p className="font-semibold text-foreground">{row.author}</p>
                      <p className="text-[10px] text-muted-foreground">{row.authorEmail}</p>
                    </td>

                    <td className="p-3.5 whitespace-nowrap">
                      <span className="rounded-md bg-secondary px-2 py-0.5 text-[11px] font-medium text-foreground">
                        {row.category}
                      </span>
                    </td>

                    <td className="p-3.5 whitespace-nowrap">
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                          statusInfo.bgSoftClass,
                          statusInfo.textClass
                        )}
                      >
                        {statusInfo.label}
                      </span>
                    </td>

                    <td className="p-3.5 text-center font-bold text-primary whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        <ThumbsUp className="size-3" />
                        <span>{row.votes}</span>
                      </div>
                    </td>

                    <td className="p-3.5 text-center text-muted-foreground whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        <MessageSquare className="size-3" />
                        <span>{row.commentsCount}</span>
                      </div>
                    </td>

                    <td className="p-3.5 text-muted-foreground whitespace-nowrap">
                      {row.createdAt}
                    </td>
                  </tr>
                )
              })}

              {filteredRows.length === 0 && (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-muted-foreground text-xs">
                    No feedback matches your filter criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer with Pagination */}
        <div className="flex items-center justify-between p-3.5 border-t border-border/60 text-xs text-muted-foreground">
          <span>Showing {filteredRows.length} items</span>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="xs" disabled className="gap-1 rounded-lg">
              <ChevronLeft className="size-3" />
              <span>Previous</span>
            </Button>
            <span className="px-2 font-mono text-[11px]">1 / 1</span>
            <Button variant="outline" size="xs" disabled className="gap-1 rounded-lg">
              <span>Next</span>
              <ChevronRight className="size-3" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
