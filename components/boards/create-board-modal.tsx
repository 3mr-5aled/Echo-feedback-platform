"use client"

import * as React from "react"
import {
  Cloud,
  Globe,
  Layers,
  Smartphone,
  Sparkles,
  Terminal,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export type BoardIconType = "web" | "mobile" | "terminal" | "cloud" | "layers" | "sparkles"

export interface NewBoardPayload {
  title: string
  slug: string
  description: string
  icon: BoardIconType
  isPublic: boolean
}

interface CreateBoardModalProps {
  isOpen: boolean
  onClose: () => void
  onCreateBoard: (board: NewBoardPayload) => void
}

const ICON_OPTIONS: { id: BoardIconType; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "web", label: "Web App", icon: Globe },
  { id: "mobile", label: "Mobile", icon: Smartphone },
  { id: "terminal", label: "CLI / API", icon: Terminal },
  { id: "cloud", label: "Cloud / SaaS", icon: Cloud },
  { id: "layers", label: "Platform", icon: Layers },
  { id: "sparkles", label: "AI / Product", icon: Sparkles },
]

export function CreateBoardModal({
  isOpen,
  onClose,
  onCreateBoard,
}: CreateBoardModalProps) {
  const [title, setTitle] = React.useState("")
  const [slug, setSlug] = React.useState("")
  const [description, setDescription] = React.useState("")
  const [selectedIcon, setSelectedIcon] = React.useState<BoardIconType>("web")
  const [isPublic, setIsPublic] = React.useState(true)
  const [isSlugEdited, setIsSlugEdited] = React.useState(false)

  // Auto-slugify title if slug wasn't manually customized
  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    setTitle(val)
    if (!isSlugEdited) {
      setSlug(
        val
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "")
      )
    }
  }

  const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsSlugEdited(true)
    setSlug(
      e.target.value
        .toLowerCase()
        .replace(/[^a-z0-9-]/g, "")
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return

    onCreateBoard({
      title: title.trim(),
      slug: slug.trim() || "my-board",
      description: description.trim() || "Collect customer feedback and suggestions.",
      icon: selectedIcon,
      isPublic,
    })

    // Reset & close
    setTitle("")
    setSlug("")
    setDescription("")
    setIsSlugEdited(false)
    setSelectedIcon("web")
    setIsPublic(true)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-board-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-background/80 backdrop-blur-xs transition-opacity animate-in fade-in-0 duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-lift animate-in fade-in-0 zoom-in-95 duration-200 z-10">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-border/60">
          <div>
            <h2 id="create-board-title" className="text-lg font-bold text-foreground font-sans">
              Create Feedback Board
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Set up a public or private feedback destination for your app.
            </p>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onClose}
            aria-label="Close dialog"
            className="size-8 rounded-lg text-muted-foreground hover:text-foreground"
          >
            <X className="size-4" aria-hidden="true" />
          </Button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          {/* Board Title */}
          <div>
            <label htmlFor="board-title" className="block text-xs font-semibold text-foreground mb-1.5">
              Board / App Name <span className="text-destructive">*</span>
            </label>
            <input
              id="board-title"
              type="text"
              required
              value={title}
              onChange={handleTitleChange}
              placeholder="e.g. Echo Web App, Mobile Client"
              className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>

          {/* Public URL Slug */}
          <div>
            <label htmlFor="board-slug" className="block text-xs font-semibold text-foreground mb-1.5">
              Public URL Slug
            </label>
            <div className="flex items-center rounded-xl border border-input bg-background overflow-hidden focus-within:ring-2 focus-within:ring-ring">
              <span className="bg-secondary/60 px-3 py-2 text-xs font-mono text-muted-foreground border-r border-border/50 select-none">
                /board/
              </span>
              <input
                id="board-slug"
                type="text"
                required
                value={slug}
                onChange={handleSlugChange}
                placeholder="my-app"
                className="flex-1 bg-transparent px-3 py-2 text-xs font-mono text-foreground focus:outline-none"
              />
            </div>
          </div>

          {/* Icon Picker */}
          <div>
            <span className="block text-xs font-semibold text-foreground mb-1.5">
              App Icon
            </span>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {ICON_OPTIONS.map((opt) => {
                const Icon = opt.icon
                const isSelected = selectedIcon === opt.id
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedIcon(opt.id)}
                    className={cn(
                      "flex flex-col items-center justify-center gap-1 rounded-xl p-2.5 border transition-all text-center cursor-pointer",
                      isSelected
                        ? "border-primary bg-primary-soft text-primary font-bold shadow-2xs"
                        : "border-border/60 bg-secondary/40 text-muted-foreground hover:bg-secondary hover:text-foreground"
                    )}
                  >
                    <Icon className="size-4" aria-hidden="true" />
                    <span className="text-[10px] leading-tight truncate w-full">{opt.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Description */}
          <div>
            <label htmlFor="board-desc" className="block text-xs font-semibold text-foreground mb-1.5">
              Description / Tagline
            </label>
            <textarea
              id="board-desc"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Give your customers brief context on what feedback to share here..."
              className="w-full rounded-xl border border-input bg-background p-3 text-xs text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring resize-none"
            />
          </div>

          {/* Privacy Toggle */}
          <div className="flex items-center justify-between rounded-xl border border-border/60 bg-secondary/30 p-3">
            <div>
              <p className="text-xs font-semibold text-foreground">Make Board Public</p>
              <p className="text-[11px] text-muted-foreground">
                Public boards allow all customers to submit and upvote ideas.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={isPublic}
              onClick={() => setIsPublic((prev) => !prev)}
              className={cn(
                "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                isPublic ? "bg-primary" : "bg-muted-foreground/30"
              )}
            >
              <span
                className={cn(
                  "pointer-events-none inline-block size-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out",
                  isPublic ? "translate-x-5" : "translate-x-0"
                )}
              />
            </button>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2 pt-2 border-t border-border/60">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onClose}
              className="rounded-xl"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              size="sm"
              disabled={!title.trim()}
              className="rounded-xl shadow-xs"
            >
              Create Board
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
