import * as React from "react"
import {
  ChevronUp,
  Sparkles,
  Star,
  CheckCircle2,
} from "lucide-react"
import { cn } from "@/lib/utils"

export type AuthSidePanelProps = React.HTMLAttributes<HTMLDivElement>

interface RoadmapPreviewItem {
  id: string
  title: string
  votes: number
  category: string
  statusLabel: string
  statusTextClass: string
  statusBgClass: string
  statusDotClass: string
}

const PREVIEW_ITEMS: RoadmapPreviewItem[] = [
  {
    id: "1",
    title: "AI-powered feedback clustering",
    votes: 142,
    category: "AI & Insights",
    statusLabel: "Under Review",
    statusTextClass: "text-s-review",
    statusBgClass: "bg-s-review-soft",
    statusDotClass: "bg-s-review",
  },
  {
    id: "2",
    title: "Linear & GitHub bidirectional sync",
    votes: 328,
    category: "Integrations",
    statusLabel: "In Progress",
    statusTextClass: "text-s-progress",
    statusBgClass: "bg-s-progress-soft",
    statusDotClass: "bg-s-progress",
  },
  {
    id: "3",
    title: "Slack & Discord instant alerts",
    votes: 215,
    category: "Workflows",
    statusLabel: "Planned",
    statusTextClass: "text-s-planned",
    statusBgClass: "bg-s-planned-soft",
    statusDotClass: "bg-s-planned",
  },
  {
    id: "4",
    title: "Custom domains & white-label",
    votes: 512,
    category: "Branding",
    statusLabel: "Completed",
    statusTextClass: "text-s-done",
    statusBgClass: "bg-s-done-soft",
    statusDotClass: "bg-s-done",
  },
]

export function AuthSidePanel({ className, ...props }: AuthSidePanelProps) {
  return (
    <div
      className={cn(
        "relative flex h-full min-h-[640px] flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card/60 p-8 lg:p-10 shadow-card backdrop-blur-md",
        className
      )}
      {...props}
    >
      {/* Ambient background glows */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-primary/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 size-80 rounded-full bg-s-planned/10 blur-3xl"
        aria-hidden="true"
      />

      {/* Top Section: Badge & Value Proposition */}
      <div className="relative z-10 space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-soft px-3 py-1 text-xs font-semibold text-primary">
          <Sparkles className="size-3.5" aria-hidden="true" />
          <span>Customer-Led Product Growth</span>
        </div>

        <h2 className="text-2xl font-bold tracking-tight text-foreground lg:text-3xl">
          Build what your users{" "}
          <span className="text-primary">actually love.</span>
        </h2>

        <p className="text-sm leading-relaxed text-muted-foreground">
          Centralize customer requests, prioritize your public roadmap with
          data-driven votes, and close the feedback loop effortlessly.
        </p>
      </div>

      {/* Middle Section: Mini Roadmap Status Preview */}
      <div className="relative z-10 my-6 space-y-3">
        <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
          <div className="flex items-center gap-2">
            <span
              className="size-2 rounded-full bg-s-done animate-pulse"
              aria-hidden="true"
            />
            <span className="font-semibold text-foreground">Live Public Roadmap</span>
          </div>
          <span className="text-[11px] text-muted-foreground">
            Updated in real-time
          </span>
        </div>

        <div className="space-y-2">
          {PREVIEW_ITEMS.map((item) => (
            <div
              key={item.id}
              className="group flex items-center justify-between gap-3 rounded-2xl border border-border/80 bg-background/80 p-3 shadow-xs transition-all duration-200 hover:border-foreground/20 hover:shadow-lift"
            >
              <div className="flex items-center gap-3 min-w-0">
                {/* Simulated Vote Pill */}
                <div className="flex shrink-0 flex-col items-center justify-center rounded-xl border border-border bg-card px-2.5 py-1 text-center shadow-xs">
                  <ChevronUp
                    className="size-3.5 text-primary"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-bold text-foreground">
                    {item.votes}
                  </span>
                </div>

                {/* Title & Category */}
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground">
                    {item.title}
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    {item.category}
                  </p>
                </div>
              </div>

              {/* Semantic Status Badge */}
              <div
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide",
                  item.statusBgClass,
                  item.statusTextClass
                )}
              >
                <span
                  className={cn("size-1.5 rounded-full", item.statusDotClass)}
                  aria-hidden="true"
                />
                <span>{item.statusLabel}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Section: Customer Testimonial & Social Trust Stats */}
      <div className="relative z-10 space-y-6">
        {/* Testimonial Quote Bento */}
        <div className="rounded-2xl border border-border bg-secondary/50 p-5 shadow-xs">
          <div className="mb-2 flex items-center gap-1 text-s-review">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className="size-3.5 fill-current"
                aria-hidden="true"
              />
            ))}
          </div>

          <blockquote className="text-xs leading-relaxed text-foreground/90 font-medium italic">
            &ldquo;Echo transformed how our product team collects, prioritizes,
            and ships what users actually want. We went from chaotic spreadsheets
            to a clear, public roadmap in days.&rdquo;
          </blockquote>

          <div className="mt-3 flex items-center gap-3">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-xs text-primary-foreground">
              SL
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="truncate text-xs font-bold text-foreground">
                  Sarah Lin
                </span>
                <CheckCircle2
                  className="size-3 text-primary shrink-0"
                  aria-hidden="true"
                />
              </div>
              <p className="truncate text-[11px] text-muted-foreground">
                VP of Product at Craftware
              </p>
            </div>
          </div>
        </div>

        {/* Social Proof Stats */}
        <div className="grid grid-cols-3 gap-2 border-t border-border/80 pt-4">
          <div className="text-center">
            <p className="text-base font-bold text-foreground">2,400+</p>
            <p className="text-[11px] text-muted-foreground">Product Teams</p>
          </div>
          <div className="text-center border-x border-border/60">
            <p className="text-base font-bold text-foreground">120k+</p>
            <p className="text-[11px] text-muted-foreground">Votes Cast</p>
          </div>
          <div className="text-center">
            <p className="text-base font-bold text-foreground">4.9 / 5</p>
            <p className="text-[11px] text-muted-foreground">User Rating</p>
          </div>
        </div>
      </div>
    </div>
  )
}
