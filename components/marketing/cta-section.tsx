import * as React from "react"
import Link from "next/link"
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section className="py-20">
      <div className="bento relative overflow-hidden p-8 sm:p-14 text-center bg-card shadow-lift border border-border">
        {/* Soft background glow */}
        <div
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 size-96 rounded-full bg-primary/10 blur-3xl -z-10"
          aria-hidden="true"
        />

        <div className="max-w-3xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary bg-primary-soft">
            <Sparkles className="size-3" />
            Get Started In Minutes
          </div>

          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground tracking-tight font-sans leading-tight">
            Stop guessing what to build next.
          </h2>

          <p className="mt-4 max-w-xl text-base sm:text-lg text-muted-foreground leading-relaxed">
            Join thousands of product managers, founders, and engineering teams using Echo
            to prioritize requests with community voting and transparent roadmaps.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto rounded-xl shadow-card group text-base font-semibold"
            >
              <Link href="/signup">
                Create Your Feedback Board
                <ArrowRight className="size-4 ml-1.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="w-full sm:w-auto rounded-xl text-base font-medium"
            >
              <Link href="/login">
                Sign In to Existing Board
              </Link>
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="size-4 text-emerald-500" />
              <span>Free forever tier</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="size-4 text-emerald-500" />
              <span>2-minute setup</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="size-4 text-emerald-500" />
              <span>Cancel anytime</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
