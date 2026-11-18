"use client"

import * as React from "react"
import { ExternalLink, GitCommit, Plus, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export interface ReleaseItem {
  id: string
  version: string
  title: string
  date: string
  tags: string[]
  description: string
  highlights: string[]
  githubUrl?: string
}

const INITIAL_RELEASES: ReleaseItem[] = [
  {
    id: "rel-1",
    version: "v1.4.0",
    title: "Dark Mode & Enhanced Analytics Suite",
    date: "November 12, 2026",
    tags: ["Feature", "UI/UX", "Analytics"],
    description: "Full dark theme support across all boards, responsive SVG growth charts, and status breakdown metrics.",
    highlights: [
      "Added system-aware OKLCH dark mode toggle to dashboard and sidebar",
      "Interactive SVG area chart displaying vote trends and monthly volume",
      "Donut distribution chart with interactive stage highlighting",
    ],
    githubUrl: "https://github.com/echo/releases/tag/v1.4.0",
  },
  {
    id: "rel-2",
    version: "v1.3.2",
    title: "Performance Optimizations & Slack Webhooks",
    date: "October 24, 2026",
    tags: ["Improvement", "Integrations"],
    description: "Faster static page hydration, optimized Turbopack build pipelines, and automated Slack webhook notifications on feedback submission.",
    highlights: [
      "Reduced bundle size by 28% with zero-dependency native SVG charts",
      "Direct Slack channel alert webhook integration with test ping",
    ],
    githubUrl: "https://github.com/echo/releases/tag/v1.3.2",
  },
  {
    id: "rel-3",
    version: "v1.2.0",
    title: "Multi-Board Workspaces & Role Permissions",
    date: "October 02, 2026",
    tags: ["Feature", "Security"],
    description: "Create distinct feedback boards per application or project, with role-based member permissions.",
    highlights: [
      "Support for multiple boards per organization with custom slugs",
      "Admin, Moderator, and Reviewer role permissions",
    ],
    githubUrl: "https://github.com/echo/releases/tag/v1.2.0",
  },
]

export function ChangelogShell() {
  const [releases, setReleases] = React.useState<ReleaseItem[]>(INITIAL_RELEASES)
  const [isModalOpen, setIsModalOpen] = React.useState(false)

  // Form state
  const [version, setVersion] = React.useState("")
  const [title, setTitle] = React.useState("")
  const [tagInput, setTagInput] = React.useState("Feature, UI/UX")
  const [description, setDescription] = React.useState("")
  const [githubUrl, setGithubUrl] = React.useState("")

  const handleCreateRelease = (e: React.FormEvent) => {
    e.preventDefault()
    if (!version.trim() || !title.trim()) return

    const newRel: ReleaseItem = {
      id: `rel-${Date.now()}`,
      version: version.trim().startsWith("v") ? version.trim() : `v${version.trim()}`,
      title: title.trim(),
      date: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      tags: tagInput.split(",").map((t) => t.trim()).filter(Boolean),
      description: description.trim() || "Regular product updates and feature enhancements.",
      highlights: [
        "Improvements to customer feedback workflow",
        "Bug fixes and security updates",
      ],
      githubUrl: githubUrl.trim() || undefined,
    }

    setReleases((prev) => [newRel, ...prev])
    setVersion("")
    setTitle("")
    setDescription("")
    setGithubUrl("")
    setIsModalOpen(false)
  }

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in-50 duration-200">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground font-sans">
            Changelog & Releases
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Publish customer-facing updates, release notes, and version history.
          </p>
        </div>

        <Button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="rounded-xl shadow-xs self-start sm:self-auto gap-1.5 cursor-pointer font-bold"
        >
          <Plus className="size-4" aria-hidden="true" />
          <span>New Release</span>
        </Button>
      </div>

      {/* Release Timeline Cards */}
      <div className="space-y-6">
        {releases.map((rel) => (
          <div key={rel.id} className="bento p-6 transition-all duration-200 hover:shadow-lift">
            {/* Top row: Version, Title, Date & Link */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-border/60">
              <div className="flex items-center gap-3">
                <span className="rounded-xl bg-primary px-3 py-1 text-xs font-black text-primary-foreground font-mono shadow-xs">
                  {rel.version}
                </span>
                <h2 className="text-base sm:text-lg font-bold text-foreground font-sans">
                  {rel.title}
                </h2>
              </div>

              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span>{rel.date}</span>
                {rel.githubUrl && (
                  <a
                    href={rel.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                  >
                    <GitCommit className="size-3.5" />
                    <span>GitHub</span>
                    <ExternalLink className="size-2.5" />
                  </a>
                )}
              </div>
            </div>

            {/* Tags row */}
            <div className="flex flex-wrap items-center gap-1.5 mt-3">
              {rel.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-secondary px-2.5 py-0.5 text-[11px] font-semibold text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Description */}
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              {rel.description}
            </p>

            {/* Highlights bullets */}
            {rel.highlights && rel.highlights.length > 0 && (
              <div className="mt-4 pt-3 border-t border-border/40">
                <h3 className="text-xs font-semibold text-foreground mb-2">Key Highlights:</h3>
                <ul className="space-y-1.5 text-xs text-muted-foreground list-disc list-inside">
                  {rel.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* New Release Modal */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <div
            className="fixed inset-0 bg-background/80 backdrop-blur-xs transition-opacity animate-in fade-in-0 duration-200"
            onClick={() => setIsModalOpen(false)}
            aria-hidden="true"
          />

          <div className="relative w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-lift animate-in fade-in-0 zoom-in-95 duration-200 z-10">
            <div className="flex items-center justify-between pb-3 border-b border-border/60">
              <h3 className="text-base font-bold text-foreground">Publish New Release</h3>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setIsModalOpen(false)}
                className="size-8"
              >
                <X className="size-4" />
              </Button>
            </div>

            <form onSubmit={handleCreateRelease} className="mt-4 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">
                    Version Number
                  </label>
                  <input
                    type="text"
                    required
                    value={version}
                    onChange={(e) => setVersion(e.target.value)}
                    placeholder="e.g. v1.5.0"
                    className="w-full rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">
                    Tags (comma separated)
                  </label>
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    placeholder="Feature, Fix, UI"
                    className="w-full rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">
                  Release Title
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Interactive Roadmap & Customer Exports"
                  className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Summary of what changed in this version..."
                  className="w-full rounded-xl border border-input bg-background p-3 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">
                  GitHub Release URL (optional)
                </label>
                <input
                  type="url"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  placeholder="https://github.com/org/repo/releases/tag/v..."
                  className="w-full rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-border/60">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" size="sm" disabled={!version.trim() || !title.trim()}>
                  Publish Release
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
