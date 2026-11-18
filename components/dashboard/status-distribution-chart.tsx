"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface StatusDistributionItem {
  id: "review" | "planned" | "progress" | "done"
  label: string
  count: number
  colorVar: string // CSS variable name like 'var(--color-s-review)'
  softBgVar: string
}

interface StatusDistributionChartProps {
  items: StatusDistributionItem[]
  className?: string
}

export function StatusDistributionChart({
  items,
  className,
}: StatusDistributionChartProps) {
  const [activeSegment, setActiveSegment] = React.useState<string | null>(null)

  const total = items.reduce((acc, item) => acc + item.count, 0)

  // SVG Donut geometry
  const size = 180
  const center = size / 2
  const strokeWidth = 24
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius

  // Calculate SVG stroke dasharray offsets for each donut arc with pure reduce without in-scope mutation
  const segments = React.useMemo(() => {
    return items.reduce<
      Array<
        StatusDistributionItem & {
          percent: number
          strokeDasharray: string
          strokeDashoffset: number
        }
      >
    >((acc, item) => {
      const prevAccumulated = acc.reduce((sum, s) => sum + s.percent, 0)
      const percent = total > 0 ? item.count / total : 0
      const strokeDasharray = `${percent * circumference} ${circumference}`
      const strokeDashoffset = -prevAccumulated * circumference

      acc.push({
        ...item,
        percent,
        strokeDasharray,
        strokeDashoffset,
      })
      return acc
    }, [])
  }, [items, total, circumference])

  return (
    <div
      className={cn(
        "bento flex flex-col justify-between p-6 transition-all duration-200 hover:shadow-lift",
        className
      )}
    >
      {/* Title */}
      <div>
        <h2 className="text-base sm:text-lg font-bold text-foreground">
          Status distribution
        </h2>
        <p className="text-xs text-muted-foreground">
          Breakdown of feedback by stage
        </p>
      </div>

      {/* Donut graphic */}
      <div className="relative my-4 flex items-center justify-center">
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="rotate-[-90deg] select-none"
        >
          {/* Base empty ring */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="transparent"
            stroke="var(--color-secondary)"
            strokeWidth={strokeWidth}
          />

          {/* Interactive Colored Segments */}
          {segments.map((seg) => {
            const isHovered = activeSegment === seg.id
            return (
              <circle
                key={seg.id}
                cx={center}
                cy={center}
                r={radius}
                fill="transparent"
                stroke={seg.colorVar}
                strokeWidth={isHovered ? strokeWidth + 3 : strokeWidth}
                strokeDasharray={seg.strokeDasharray}
                strokeDashoffset={seg.strokeDashoffset}
                strokeLinecap="round"
                className="cursor-pointer transition-all duration-200"
                onMouseEnter={() => setActiveSegment(seg.id)}
                onMouseLeave={() => setActiveSegment(null)}
              />
            )
          })}
        </svg>

        {/* Center Summary Label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-2xl font-black tracking-tight text-foreground font-sans">
            {total}
          </span>
          <span className="text-[11px] font-semibold text-muted-foreground">
            Total Items
          </span>
        </div>
      </div>

      {/* Grid Legend */}
      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-border/60">
        {items.map((item) => {
          const isHovered = activeSegment === item.id
          const percentage = total > 0 ? Math.round((item.count / total) * 100) : 0

          return (
            <div
              key={item.id}
              className={cn(
                "flex items-center justify-between rounded-lg p-1.5 transition-colors cursor-pointer",
                isHovered ? "bg-accent/80" : "hover:bg-secondary/60"
              )}
              onMouseEnter={() => setActiveSegment(item.id)}
              onMouseLeave={() => setActiveSegment(null)}
            >
              <div className="flex items-center gap-2 truncate">
                <span
                  className="size-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: item.colorVar }}
                />
                <span className="text-xs font-medium text-foreground truncate">
                  {item.label}
                </span>
              </div>
              <div className="flex items-center gap-1.5 pl-2 text-xs font-semibold text-muted-foreground">
                <span className="text-foreground">{item.count}</span>
                <span className="text-[10px] opacity-75 font-normal">({percentage}%)</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
