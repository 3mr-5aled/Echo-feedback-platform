"use client"

import * as React from "react"
import {
  Check,
  Filter,
  Plus,
  RotateCcw,
  Search,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { BoardCard, BoardItemData } from "@/components/boards/board-card"
import { BoardSummaryStrip } from "@/components/boards/board-summary-strip"
import {
  CreateBoardModal,
  NewBoardPayload,
} from "@/components/boards/create-board-modal"
import { cn } from "@/lib/utils"

export type FilterTab = "all" | "active" | "review" | "archived"

const INITIAL_BOARDS: BoardItemData[] = [
  {
    id: "board-1",
    title: "Echo Web Platform",
    slug: "web-app",
    description: "Main customer-facing web application, feedback boards, customer roadmap, and user settings.",
    icon: "web",
    isPublic: true,
    status: "active",
    totalFeedback: 48,
    pendingReviewCount: 5,
    totalVotes: 890,
    inProgressCount: 6,
    updatedAt: "10m ago",
  },
  {
    id: "board-2",
    title: "Echo Mobile (iOS & Android)",
    slug: "mobile-app",
    description: "Native companion apps for mobile feedback submissions, push notifications, and roadmaps.",
    icon: "mobile",
    isPublic: true,
    status: "active",
    totalFeedback: 32,
    pendingReviewCount: 0,
    totalVotes: 640,
    inProgressCount: 4,
    updatedAt: "2h ago",
  },
  {
    id: "board-3",
    title: "Developer API & Webhooks",
    slug: "developer-api",
    description: "REST API endpoints, webhook subscriptions, documentation, and external SDK integrations.",
    icon: "terminal",
    isPublic: true,
    status: "active",
    totalFeedback: 19,
    pendingReviewCount: 3,
    totalVotes: 412,
    inProgressCount: 2,
    updatedAt: "1d ago",
  },
]

export function BoardsHub() {
  const [boards, setBoards] = React.useState<BoardItemData[]>(INITIAL_BOARDS)
  const [searchQuery, setSearchQuery] = React.useState("")
  const [activeTab, setActiveTab] = React.useState<FilterTab>("all")
  const [isModalOpen, setIsModalOpen] = React.useState(false)
  const [toastMessage, setToastMessage] = React.useState<string | null>(null)

  // Calculations for summary stats
  const totalBoards = boards.filter((b) => b.status !== "archived").length
  const activeBoards = boards.filter((b) => b.status === "active" && b.isPublic).length
  const totalPendingReview = boards
    .filter((b) => b.status !== "archived")
    .reduce((acc, b) => acc + b.pendingReviewCount, 0)

  // Clipboard copy handler with toast feedback
  const handleCopyLink = (slug: string) => {
    const url = `${typeof window !== "undefined" ? window.location.origin : ""}/board/${slug}`
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(url)
    }
    setToastMessage(`Public link copied: /board/${slug}`)
    setTimeout(() => setToastMessage(null), 3000)
  }

  // Toggle archive status
  const handleToggleArchive = (id: string) => {
    setBoards((prev) =>
      prev.map((b) => {
        if (b.id !== id) return b
        const isArchived = b.status === "archived"
        return {
          ...b,
          status: isArchived ? "active" : "archived",
        }
      })
    )
  }

  // Add new board to state
  const handleCreateBoard = (payload: NewBoardPayload) => {
    const newBoard: BoardItemData = {
      id: `board-${Date.now()}`,
      title: payload.title,
      slug: payload.slug,
      description: payload.description,
      icon: payload.icon,
      isPublic: payload.isPublic,
      status: "active",
      totalFeedback: 0,
      pendingReviewCount: 0,
      totalVotes: 0,
      inProgressCount: 0,
      updatedAt: "Just now",
    }
    setBoards((prev) => [newBoard, ...prev])
    setToastMessage(`Board "${payload.title}" created successfully!`)
    setTimeout(() => setToastMessage(null), 3000)
  }

  // Filter logic
  const filteredBoards = React.useMemo(() => {
    return boards.filter((board) => {
      // Status tab filter
      if (activeTab === "active" && board.status !== "active") return false
      if (activeTab === "review" && (board.pendingReviewCount === 0 || board.status === "archived")) return false
      if (activeTab === "archived" && board.status !== "archived") return false
      if (activeTab === "all" && board.status === "archived") return false

      // Text search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim()
        const matchesTitle = board.title.toLowerCase().includes(query)
        const matchesSlug = board.slug.toLowerCase().includes(query)
        const matchesDesc = board.description.toLowerCase().includes(query)
        return matchesTitle || matchesSlug || matchesDesc
      }

      return true
    })
  }, [boards, activeTab, searchQuery])

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in-50 duration-200">
      {/* Top Header: Title, Description & Action */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground font-sans">
            Feedback Boards
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Manage your customer feedback destinations, public roadmaps, and triage incoming requests.
          </p>
        </div>

        {/* Create Board CTA Button */}
        <Button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="rounded-xl shadow-xs self-start sm:self-auto gap-1.5 cursor-pointer font-bold"
        >
          <Plus className="size-4" aria-hidden="true" />
          <span>New Board</span>
        </Button>
      </div>

      {/* Summary Counters Strip */}
      <BoardSummaryStrip
        totalBoards={totalBoards}
        activeBoards={activeBoards}
        totalPendingReview={totalPendingReview}
      />

      {/* Filter and Search Controls Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Search input */}
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search boards or slugs..."
            className="w-full rounded-xl border border-input bg-card pl-9 pr-3 py-2 text-xs text-foreground placeholder:text-muted-foreground shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>

        {/* Segmented Filter Tabs */}
        <div className="inline-flex items-center rounded-xl border border-border bg-card p-1 shadow-2xs self-start sm:self-auto select-none">
          <button
            type="button"
            onClick={() => setActiveTab("all")}
            className={cn(
              "rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer",
              activeTab === "all"
                ? "bg-ink text-ink-foreground shadow-2xs font-bold"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
            )}
          >
            All Boards
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("active")}
            className={cn(
              "rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer",
              activeTab === "active"
                ? "bg-ink text-ink-foreground shadow-2xs font-bold"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
            )}
          >
            Active
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("review")}
            className={cn(
              "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer",
              activeTab === "review"
                ? "bg-ink text-ink-foreground shadow-2xs font-bold"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
            )}
          >
            <span>Review Needed</span>
            {totalPendingReview > 0 && (
              <span className="flex size-2 rounded-full bg-s-review" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("archived")}
            className={cn(
              "rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer",
              activeTab === "archived"
                ? "bg-ink text-ink-foreground shadow-2xs font-bold"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
            )}
          >
            Archived
          </button>
        </div>
      </div>

      {/* Bento Board Cards Grid */}
      {filteredBoards.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredBoards.map((board) => (
            <BoardCard
              key={board.id}
              board={board}
              onCopyLink={handleCopyLink}
              onToggleArchive={handleToggleArchive}
            />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="bento flex flex-col items-center justify-center p-10 text-center">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-muted-foreground mb-3">
            <Filter className="size-5" aria-hidden="true" />
          </div>
          <h3 className="text-base font-bold text-foreground">No matching boards found</h3>
          <p className="mt-1 text-xs text-muted-foreground max-w-sm">
            {searchQuery
              ? `No boards match your search query "${searchQuery}".`
              : "There are currently no boards in this filter view."}
          </p>
          <div className="mt-4 flex items-center gap-2">
            {(searchQuery || activeTab !== "all") && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearchQuery("")
                  setActiveTab("all")
                }}
                className="rounded-xl gap-1.5"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                Reset filters
              </Button>
            )}
            <Button
              type="button"
              size="sm"
              onClick={() => setIsModalOpen(true)}
              className="rounded-xl gap-1.5"
            >
              <Plus className="size-3.5" aria-hidden="true" />
              Create new board
            </Button>
          </div>
        </div>
      )}

      {/* Creation Modal */}
      <CreateBoardModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreateBoard={handleCreateBoard}
      />

      {/* Feedback Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl border border-border bg-ink px-4 py-2.5 text-xs font-semibold text-ink-foreground shadow-lift animate-in fade-in slide-in-from-bottom-3 duration-200">
          <Check className="size-4 text-s-done shrink-0" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  )
}
