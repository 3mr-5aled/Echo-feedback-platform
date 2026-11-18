"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface GrowthDataPoint {
  label: string
  value: number
}

interface FeedbackGrowthChartProps {
  data: GrowthDataPoint[]
  timeframeLabel?: string
  className?: string
}

export function FeedbackGrowthChart({
  data,
  timeframeLabel = "Last 6 months",
  className,
}: FeedbackGrowthChartProps) {
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null)

  // Chart dimensions & coordinates
  const width = 600
  const height = 240
  const paddingX = 40
  const paddingY = 30

  const values = data.map((d) => d.value)
  const maxVal = Math.max(...values, 100)
  const minVal = 0

  // Calculate points
  const points = data.map((d, i) => {
    const x = paddingX + (i / (data.length - 1)) * (width - paddingX * 2)
    const y = height - paddingY - ((d.value - minVal) / (maxVal - minVal)) * (height - paddingY * 2)
    return { x, y, ...d }
  })

  // Create smooth SVG cubic bezier path
  const linePath = points.reduce((acc, point, i, arr) => {
    if (i === 0) return `M ${point.x},${point.y}`
    const prev = arr[i - 1]
    const cp1x = prev.x + (point.x - prev.x) / 2
    const cp1y = prev.y
    const cp2x = prev.x + (point.x - prev.x) / 2
    const cp2y = point.y
    return `${acc} C ${cp1x},${cp1y} ${cp2x},${cp2y} ${point.x},${point.y}`
  }, "")

  // Area path closing at the baseline
  const areaPath = `${linePath} L ${points[points.length - 1].x},${height - paddingY} L ${points[0].x},${height - paddingY} Z`

  // Y-axis grid step lines
  const yTicks = [
    Math.round(maxVal),
    Math.round((maxVal * 2) / 3),
    Math.round(maxVal / 3),
    0,
  ]

  return (
    <div
      className={cn(
        "bento flex flex-col justify-between p-6 transition-all duration-200 hover:shadow-lift",
        className
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-foreground">
            Feedback growth
          </h2>
          <p className="text-xs text-muted-foreground">
            Total feedback submitted over time
          </p>
        </div>
        <span className="rounded-full bg-secondary/80 border border-border/50 px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
          {timeframeLabel}
        </span>
      </div>

      {/* SVG Line / Area Graph */}
      <div className="relative w-full overflow-hidden">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto overflow-visible select-none"
        >
          <defs>
            <linearGradient id="growthGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.28" />
              <stop offset="85%" stopColor="var(--color-primary)" stopOpacity="0.02" />
              <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Horizontal Grid lines */}
          {yTicks.map((tickVal, index) => {
            const y = height - paddingY - (tickVal / maxVal) * (height - paddingY * 2)
            return (
              <g key={index}>
                <line
                  x1={paddingX}
                  y1={y}
                  x2={width - paddingX}
                  y2={y}
                  stroke="var(--color-border)"
                  strokeDasharray={index === yTicks.length - 1 ? undefined : "3 3"}
                  strokeWidth="1"
                />
                <text
                  x={paddingX - 10}
                  y={y + 3.5}
                  textAnchor="end"
                  className="fill-muted-foreground text-[10px] font-mono"
                >
                  {tickVal}
                </text>
              </g>
            )
          })}

          {/* Gradient Area Fill */}
          <path d={areaPath} fill="url(#growthGradient)" />

          {/* Smooth Line Path */}
          <path
            d={linePath}
            fill="none"
            stroke="var(--color-primary)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Data Points & X-Labels */}
          {points.map((point, index) => {
            const isHovered = hoveredIndex === index
            return (
              <g
                key={index}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Invisible hover capture area */}
                <circle cx={point.x} cy={point.y} r="14" fill="transparent" />

                {/* Point Node */}
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={isHovered ? 5.5 : 3.5}
                  fill="var(--color-card)"
                  stroke="var(--color-primary)"
                  strokeWidth={isHovered ? 3 : 2}
                  className="transition-all duration-150"
                />

                {/* Tooltip on Hover */}
                {isHovered && (
                  <g>
                    <rect
                      x={point.x - 30}
                      y={point.y - 32}
                      width="60"
                      height="22"
                      rx="6"
                      fill="var(--color-ink)"
                      className="shadow-card"
                    />
                    <text
                      x={point.x}
                      y={point.y - 18}
                      textAnchor="middle"
                      fill="var(--color-ink-foreground)"
                      className="text-[11px] font-bold"
                    >
                      {point.value}
                    </text>
                  </g>
                )}

                {/* X-Axis Month / Day Label */}
                <text
                  x={point.x}
                  y={height - 8}
                  textAnchor="middle"
                  className={cn(
                    "text-[11px] font-medium transition-colors",
                    isHovered ? "fill-primary font-bold" : "fill-muted-foreground"
                  )}
                >
                  {point.label}
                </text>
              </g>
            )
          })}
        </svg>
      </div>
    </div>
  )
}
