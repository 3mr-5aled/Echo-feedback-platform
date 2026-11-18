import * as React from "react"
import { cn } from "@/lib/utils"
import type { Status } from "@/types/Feedback"

interface StatusBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  status: Status
  showDot?: boolean
}

const STATUS_CONFIG: Record<
  Status,
  { label: string; textClass: string; bgSoftClass: string; dotClass: string }
> = {
  review: {
    label: "Under Review",
    textClass: "text-s-review",
    bgSoftClass: "bg-s-review-soft",
    dotClass: "bg-s-review",
  },
  planned: {
    label: "Planned",
    textClass: "text-s-planned",
    bgSoftClass: "bg-s-planned-soft",
    dotClass: "bg-s-planned",
  },
  progress: {
    label: "In Progress",
    textClass: "text-s-progress",
    bgSoftClass: "bg-s-progress-soft",
    dotClass: "bg-s-progress",
  },
  done: {
    label: "Completed",
    textClass: "text-s-done",
    bgSoftClass: "bg-s-done-soft",
    dotClass: "bg-s-done",
  },
}

export function StatusBadge({
  status,
  showDot = true,
  className,
  ...props
}: StatusBadgeProps) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.review

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide border border-transparent transition-colors",
        config.bgSoftClass,
        config.textClass,
        className
      )}
      {...props}
    >
      {showDot && (
        <span
          className={cn("size-1.5 rounded-full shrink-0", config.dotClass)}
          aria-hidden="true"
        />
      )}
      <span>{config.label}</span>
    </span>
  )
}
