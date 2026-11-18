"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface VoteTrendsPoint {
  month: string
  votes: number
  feedback: number
}

interface VoteTrendsChartProps {
  data: VoteTrendsPoint[]
  className?: string
}

export function VoteTrendsChart({ data, className }: VoteTrendsChartProps) {
  const [activeMetric, setActiveMetric] = React.useState<"both" | "votes" | "feedback">("both")
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null)

  const width = 640
  const height = 240
  const paddingX = 40
  const paddingY = 30

  const maxVal = 320
  const minVal = 0

  // Points for votes
  const votePoints = data.map((d, i) => {
    const x = paddingX + (i / (data.length - 1)) * (width - paddingX * 2)
    const y = height - paddingY - ((d.votes - minVal) / (maxVal - minVal)) * (height - paddingY * 2)
    return { x, y, val: d.votes, month: d.month }
  })

  // Points for feedback
  const feedbackPoints = data.map((d, i) => {
    const x = paddingX + (i / (data.length - 1)) * (width - paddingX * 2)
    const y = height - paddingY - ((d.feedback - minVal) / (maxVal - minVal)) * (height - paddingY * 2)
    return { x, y, val: d.feedback, month: d.month }
  })

  // Paths
  const makePath = (pts: { x: number; y: number }[]) =>
    pts.reduce((acc, point, i, arr) => {
      if (i === 0) return `M ${point.x},${point.y}`
      const prev = arr[i - 1]
      const cp1x = prev.x + (point.x - prev.x) / 2
      const cp1y = prev.y
      const cp2x = prev.x + (point.x - prev.x) / 2
      const cp2y = point.y
      return `${acc} C ${cp1x},${cp1y} ${cp2x},${cp2y} ${point.x},${point.y}`
    }, "")

  const voteLine = makePath(votePoints)
  const voteArea = `${voteLine} L ${votePoints[votePoints.length - 1].x},${height - paddingY} L ${votePoints[0].x},${height - paddingY} Z`

  const feedbackLine = makePath(feedbackPoints)

  const yTicks = [320, 240, 160, 80, 0]

  return (
    <div className={cn("bento p-6 flex flex-col justify-between transition-all duration-200 hover:shadow-lift", className)}>
      {/* Header and Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-foreground">
            Vote trends & feedback volume
          </h2>
          <p className="text-xs text-muted-foreground">
            Community participation across the last 6 months
          </p>
        </div>

        {/* Legend / Toggles */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveMetric(activeMetric === "votes" ? "both" : "votes")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer",
              activeMetric === "votes" || activeMetric === "both"
                ? "bg-primary-soft text-primary"
                : "text-muted-foreground hover:bg-secondary"
            )}
          >
            <span className="size-2 rounded-full bg-primary" />
            <span>Votes</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveMetric(activeMetric === "feedback" ? "both" : "feedback")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer",
              activeMetric === "feedback" || activeMetric === "both"
                ? "bg-s-progress-soft text-s-progress"
                : "text-muted-foreground hover:bg-secondary"
            )}
          >
            <span className="size-2 rounded-full bg-s-progress" />
            <span>Feedback</span>
          </button>
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full overflow-hidden">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible select-none">
          <defs>
            <linearGradient id="voteGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.25" />
              <stop offset="90%" stopColor="var(--color-primary)" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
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

          {/* Area Fill for Votes */}
          {(activeMetric === "votes" || activeMetric === "both") && (
            <path d={voteArea} fill="url(#voteGradient)" />
          )}

          {/* Votes Line */}
          {(activeMetric === "votes" || activeMetric === "both") && (
            <path
              d={voteLine}
              fill="none"
              stroke="var(--color-primary)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          )}

          {/* Feedback Line */}
          {(activeMetric === "feedback" || activeMetric === "both") && (
            <path
              d={feedbackLine}
              fill="none"
              stroke="var(--color-s-progress)"
              strokeWidth="2.5"
              strokeDasharray="4 4"
              strokeLinecap="round"
            />
          )}

          {/* Interactive Nodes */}
          {votePoints.map((vPt, index) => {
            const isHovered = hoveredIndex === index
            const fPt = feedbackPoints[index]

            return (
              <g
                key={index}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <circle cx={vPt.x} cy={vPt.y} r="14" fill="transparent" />

                {(activeMetric === "votes" || activeMetric === "both") && (
                  <circle
                    cx={vPt.x}
                    cy={vPt.y}
                    r={isHovered ? 5.5 : 3.5}
                    fill="var(--color-card)"
                    stroke="var(--color-primary)"
                    strokeWidth={isHovered ? 3 : 2}
                  />
                )}

                {(activeMetric === "feedback" || activeMetric === "both") && (
                  <circle
                    cx={fPt.x}
                    cy={fPt.y}
                    r={isHovered ? 5.5 : 3.5}
                    fill="var(--color-card)"
                    stroke="var(--color-s-progress)"
                    strokeWidth={isHovered ? 3 : 2}
                  />
                )}

                {/* Hover Tooltip */}
                {isHovered && (
                  <g>
                    <rect
                      x={vPt.x - 42}
                      y={Math.min(vPt.y, fPt.y) - 40}
                      width="84"
                      height="32"
                      rx="6"
                      fill="var(--color-ink)"
                      className="shadow-card"
                    />
                    <text
                      x={vPt.x}
                      y={Math.min(vPt.y, fPt.y) - 26}
                      textAnchor="middle"
                      fill="var(--color-ink-foreground)"
                      className="text-[10px] font-bold"
                    >
                      Votes: {vPt.val}
                    </text>
                    <text
                      x={vPt.x}
                      y={Math.min(vPt.y, fPt.y) - 14}
                      textAnchor="middle"
                      fill="var(--color-s-progress)"
                      className="text-[10px] font-bold"
                    >
                      Feedback: {fPt.val}
                    </text>
                  </g>
                )}

                {/* X-Axis Month label */}
                <text
                  x={vPt.x}
                  y={height - 8}
                  textAnchor="middle"
                  className={cn(
                    "text-[11px] font-medium transition-colors",
                    isHovered ? "fill-primary font-bold" : "fill-muted-foreground"
                  )}
                >
                  {vPt.month}
                </text>
              </g>
            )
          })}
        </svg>
      </div>
    </div>
  )
}
