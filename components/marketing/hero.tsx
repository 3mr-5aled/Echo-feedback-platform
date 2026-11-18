"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowRight, Sparkles, Star, CheckCircle2, TrendingUp, Layers, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FeedbackCard } from "@/components/feedback/feedback-card"
import { FEEDBACK } from "@/data/FeedbacksData"

export function Hero() {
  const heroCardData = FEEDBACK[0] // "Add dark mode"

  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden">
      {/* Background radial soft glow using OKLCH primary tint */}
      <div
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[600px] md:size-[800px] rounded-full bg-primary/5 blur-3xl -z-10"
        aria-hidden="true"
      />

      <div className="flex flex-col items-center text-center">
        {/* Release Pill Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 backdrop-blur-xs px-3.5 py-1 text-xs font-semibold text-foreground shadow-xs hover:border-foreground/20 transition-colors">
          <span className="flex size-2 rounded-full bg-primary animate-pulse" />
          <span className="text-primary font-bold">Echo 2.0</span>
          <span className="text-muted-foreground">•</span>
          <span>Bento roadmaps & live community voting</span>
          <ArrowRight className="size-3.5 text-muted-foreground" />
        </div>

        {/* Main Headline */}
        <h1 className="mt-6 max-w-4xl text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-foreground font-sans leading-[1.12]">
          Build what your users{" "}
          <span className="text-primary inline-block">actually want</span>.
        </h1>

        {/* Subtitle */}
        <p className="mt-5 max-w-2xl text-lg sm:text-xl text-muted-foreground leading-relaxed">
          Centralize scattered customer requests, prioritize features with community upvotes,
          and close the loop with beautiful, transparent product roadmaps.
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
          <Button asChild size="lg" className="w-full sm:w-auto rounded-xl shadow-card group text-base font-semibold">
            <Link href="/signup">
              Start Free Trial
              <ArrowRight className="size-4 ml-1.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>

          <Button asChild variant="outline" size="lg" className="w-full sm:w-auto rounded-xl text-base font-medium">
            <a href="#roadmap">
              Explore Live Roadmap
            </a>
          </Button>
        </div>

        {/* Trust Badges & Avatars */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs text-muted-foreground">
          <div className="flex items-center -space-x-2">
            {["alex", "sarah", "omar", "lena"].map((user, i) => (
              <div
                key={user}
                className="size-8 rounded-full border-2 border-background bg-secondary flex items-center justify-center font-bold text-[11px] text-foreground uppercase shadow-xs"
              >
                {user[0]}
              </div>
            ))}
            <div className="size-8 rounded-full border-2 border-background bg-primary text-primary-foreground flex items-center justify-center font-bold text-[10px] shadow-xs">
              +2k
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-foreground font-medium">
            <div className="flex text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="size-3.5 fill-current" />
              ))}
            </div>
            <span>4.9/5 from 1,400+ product managers</span>
          </div>

          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="size-4 text-emerald-500" />
            <span>No credit card required</span>
          </div>
        </div>
      </div>

      {/* Interactive Hero Preview Bento */}
      <div className="mt-14 max-w-5xl mx-auto">
        <div className="bento p-4 sm:p-6 shadow-lift bg-card/90 backdrop-blur-xs relative overflow-hidden">
          {/* Header of the simulated workspace */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-border/80">
            <div className="flex items-center gap-3">
              <div className="size-3 rounded-full bg-red-400" />
              <div className="size-3 rounded-full bg-amber-400" />
              <div className="size-3 rounded-full bg-emerald-400" />
              <span className="text-xs font-mono font-medium text-muted-foreground ml-2">
                feedback.acme.com / public-board
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                Live Demo • Try Upvoting Below
              </span>
            </div>
          </div>

          {/* Bento Sub-grid displaying Interactive Feedback Card + Live Stats */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mt-5">
            {/* Interactive Feedback Card (7 cols) */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="text-left mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Sparkles className="size-3.5 text-primary" />
                Top Trending Community Request
              </div>
              <FeedbackCard feedback={heroCardData} interactive={true} />
            </div>

            {/* Quick Metrics Bento Widget (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-3 text-left">
              <div className="p-4 rounded-xl border border-border bg-secondary/30 flex items-center justify-between">
                <div>
                  <span className="text-xs text-muted-foreground font-medium block">Total Community Votes</span>
                  <span className="text-2xl font-extrabold text-foreground font-mono">1,894</span>
                </div>
                <div className="p-2.5 rounded-xl bg-primary-soft text-primary">
                  <TrendingUp className="size-5" />
                </div>
              </div>

              <div className="p-4 rounded-xl border border-border bg-secondary/30 flex items-center justify-between">
                <div>
                  <span className="text-xs text-muted-foreground font-medium block">Features Shipped This Month</span>
                  <span className="text-2xl font-extrabold text-s-done font-mono">12 Shipped</span>
                </div>
                <div className="p-2.5 rounded-xl bg-s-done-soft text-s-done">
                  <Layers className="size-5" />
                </div>
              </div>

              <div className="p-4 rounded-xl border border-border bg-secondary/30 flex items-center justify-between">
                <div>
                  <span className="text-xs text-muted-foreground font-medium block">Active Contributors</span>
                  <span className="text-2xl font-extrabold text-foreground font-mono">680+</span>
                </div>
                <div className="p-2.5 rounded-xl bg-secondary text-foreground">
                  <Users className="size-5" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
