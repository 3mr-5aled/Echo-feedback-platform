"use client"

import * as React from "react"
import { LucideIcon, TrendingDown, TrendingUp } from "lucide-react"
import { cn } from "@/lib/utils"

export interface DashboardKpiCardProps {
  title: string
  value: string | number
  change: string
  trend?: "up" | "down" | "neutral"
  icon: LucideIcon
  className?: string
}

export function DashboardKpiCard({
  title,
  value,
  change,
  trend = "up",
  icon: Icon,
  className,
}: DashboardKpiCardProps) {
  const isPositive = trend === "up"
  const isNegative = trend === "down"

  return (
    <div
      className={cn(
        "bento relative flex flex-col justify-between p-5 transition-all duration-200 hover:shadow-lift hover:border-foreground/15",
        className
      )}
    >
      {/* Top row: Icon and Trend Pill */}
      <div className="flex items-center justify-between">
        <div className="flex size-9 items-center justify-center rounded-xl bg-secondary/80 text-foreground/80 border border-border/40">
          <Icon className="size-4.5" aria-hidden="true" />
        </div>

        <div
          className={cn(
            "flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full transition-colors",
            isPositive && "bg-s-done-soft text-s-done",
            isNegative && "bg-destructive/10 text-destructive",
            !isPositive && !isNegative && "bg-secondary text-muted-foreground"
          )}
        >
          {isPositive && <TrendingUp className="size-3 shrink-0" aria-hidden="true" />}
          {isNegative && <TrendingDown className="size-3 shrink-0" aria-hidden="true" />}
          <span>{change}</span>
        </div>
      </div>

      {/* Metric Value & Label */}
      <div className="mt-4">
        <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground font-sans">
          {value}
        </h3>
        <p className="mt-1 text-xs font-medium text-muted-foreground truncate">
          {title}
        </p>
      </div>
    </div>
  )
}
