import * as React from "react"
import { cn } from "@/lib/utils"
import type { Category } from "@/types/Feedback"

interface CategoryTagProps extends React.HTMLAttributes<HTMLSpanElement> {
  category: Category | string
}

export function CategoryTag({ category, className, ...props }: CategoryTagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-secondary text-secondary-foreground border border-border/60 transition-colors hover:bg-accent hover:text-accent-foreground",
        className
      )}
      {...props}
    >
      #{category}
    </span>
  )
}
