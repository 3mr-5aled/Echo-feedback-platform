import * as React from "react"
import { Inbox, ThumbsUp, Map, Award, ArrowRight } from "lucide-react"

const STEPS = [
  {
    step: "01",
    title: "Collect & Centralize",
    description:
      "Route feedback from embedded widgets, public boards, or customer calls into one clean, structured repository.",
    icon: Inbox,
    colorClass: "bg-primary-soft text-primary",
  },
  {
    step: "02",
    title: "Prioritize with Votes",
    description:
      "Let users and stakeholders vote on what matters most. Identify top revenue-impacting requests with transparent rankings.",
    icon: ThumbsUp,
    colorClass: "bg-s-planned-soft text-s-planned",
  },
  {
    step: "03",
    title: "Share Transparent Roadmaps",
    description:
      "Move validated ideas into Planned and In Progress columns. Build customer confidence with clear status timelines.",
    icon: Map,
    colorClass: "bg-s-progress-soft text-s-progress",
  },
  {
    step: "04",
    title: "Close the Loop Automatically",
    description:
      "When a feature ships, Echo automatically alerts every requester and voter. Turn user feedback into genuine customer love.",
    icon: Award,
    colorClass: "bg-s-done-soft text-s-done",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 scroll-mt-20">
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary bg-primary-soft">
          Simple 4-Step Workflow
        </div>
        <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
          From customer voice to shipped feature in four steps
        </h2>
        <p className="mt-4 text-base sm:text-lg text-muted-foreground">
          A seamless lifecycle designed to keep your product team focused and your customers informed.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {STEPS.map((item, index) => {
          const Icon = item.icon
          return (
            <div
              key={item.step}
              className="bento p-6 flex flex-col justify-between hover:shadow-lift transition-all duration-200 relative group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div
                    className={`size-12 rounded-xl flex items-center justify-center ${item.colorClass}`}
                  >
                    <Icon className="size-6" />
                  </div>
                  <span className="font-mono text-2xl font-black text-muted-foreground/30 group-hover:text-primary/40 transition-colors">
                    {item.step}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-foreground tracking-tight">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>

              {index < STEPS.length - 1 && (
                <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                  <div className="size-6 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground shadow-2xs">
                    <ArrowRight className="size-3" />
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
