"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface DailyVotersPoint {
  day: string
  voters: number
}

interface VotersEngagementChartProps {
  data: DailyVotersPoint[]
  className?: string
}

export function VotersEngagementChart({
  data,
  className,
}: VotersEngagementChartProps) {
  const [hoveredDay, setHoveredDay] = React.useState<string | null>(null)

  const width = 640
  const height = 220
  const paddingX = 40
  const paddingY = 30

  const maxVal = 600
  const yTicks = [600, 450, 300, 150, 0]

  const totalVoters = data.reduce((acc, d) => acc + d.voters, 0)
  const avgDaily = Math.round(totalVoters / data.length)

  // Calculate bar geometry
  const chartWidth = width - paddingX * 2
  const barSlotWidth = chartWidth / data.length
  const barWidth = Math.min(36, barSlotWidth * 0.6)

  return (
    <div className={cn("bento p-6 flex flex-col justify-between transition-all duration-200 hover:shadow-lift", className)}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-foreground">
            User engagement
          </h2>
          <p className="text-xs text-muted-foreground">
            Daily active voters across the week
          </p>
        </div>

        <div className="flex items-baseline gap-1 text-xs">
          <span className="font-bold text-foreground font-sans text-sm">{avgDaily}</span>
          <span className="text-muted-foreground">avg / day</span>
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full overflow-hidden">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible select-none">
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
                <text x={paddingX - 10} y={y + 3.5} textAnchor="end" className="fill-muted-foreground text-[10px] font-mono">
                  {tickVal}
                </text>
              </g>
            )
          })}

          {/* Vertical Bars */}
          {data.map((item, index) => {
            const x = paddingX + index * barSlotWidth + (barSlotWidth - barWidth) / 2
            const barHeight = (item.voters / maxVal) * (height - paddingY * 2)
            const y = height - paddingY - barHeight
            const isHovered = hoveredDay === item.day

            return (
              <g
                key={item.day}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredDay(item.day)}
                onMouseLeave={() => setHoveredDay(null)}
              >
                {/* Bar */}
                <rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={barHeight}
                  rx="6"
                  fill={isHovered ? "var(--color-primary)" : "var(--color-primary-soft)"}
                  stroke="var(--color-primary)"
                  strokeWidth={isHovered ? "1.5" : "1"}
                  className="transition-colors duration-150"
                />

                {/* Tooltip on Hover */}
                {isHovered && (
                  <g>
                    <rect
                      x={x + barWidth / 2 - 32}
                      y={y - 28}
                      width="64"
                      height="20"
                      rx="5"
                      fill="var(--color-ink)"
                      className="shadow-card"
                    />
                    <text
                      x={x + barWidth / 2}
                      y={y - 15}
                      textAnchor="middle"
                      fill="var(--color-ink-foreground)"
                      className="text-[10px] font-bold"
                    >
                      {item.voters} voters
                    </text>
                  </g>
                )}

                {/* Day label */}
                <text
                  x={x + barWidth / 2}
                  y={height - 8}
                  textAnchor="middle"
                  className={cn(
                    "text-[11px] font-medium transition-colors",
                    isHovered ? "fill-primary font-bold" : "fill-muted-foreground"
                  )}
                >
                  {item.day}
                </text>
              </g>
            )
          })}
        </svg>
      </div>
    </div>
  )
}
