import * as React from "react"
import {
  TrendingUp,
  Lock,
  Globe,
  BellRing,
  GitBranch,
  Sparkles,
  MessageSquare,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react"

export function FeaturesBento() {
  return (
    <section id="features" className="py-20 scroll-mt-20">
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary bg-primary-soft">
          Features & Capabilities
        </div>
        <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
          Everything you need to turn customer feedback into revenue
        </h2>
        <p className="mt-4 text-base sm:text-lg text-muted-foreground">
          Replace messy spreadsheets, lost Slack messages, and disconnected support tickets
          with an opinionated, bento-inspired product hub.
        </p>
      </div>

      {/* Asymmetric Bento Grid */}
      <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Bento Cell 1: Smart Prioritization Engine (Large 2-column span) */}
        <div className="bento md:col-span-2 p-6 sm:p-8 flex flex-col justify-between hover:shadow-lift transition-all duration-200">
          <div>
            <div className="size-11 rounded-xl bg-primary-soft text-primary flex items-center justify-center mb-5">
              <TrendingUp className="size-6" />
            </div>
            <h3 className="text-xl font-bold text-foreground tracking-tight">
              Dynamic Voting & Prioritization Engine
            </h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed max-w-xl">
              Understand true customer demand. Echo weighs each request by total votes,
              customer tier, and user engagement, so your team builds high-impact features
              with confidence.
            </p>
          </div>

          {/* Mini Interactive-looking UI snippet inside Bento */}
          <div className="mt-6 rounded-xl border border-border bg-secondary/30 p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground pb-2 border-b border-border/70">
              <span>Feature Request</span>
              <span className="font-mono">Votes • Momentum</span>
            </div>
            {[
              { title: "Integrate Slack notifications", votes: 356, momentum: "+28% this week", tag: "Integrations" },
              { title: "Export feedback to CSV & Excel", votes: 214, momentum: "+14% this week", tag: "Feature Request" },
              { title: "Multi-tenant custom domains (SSL)", votes: 187, momentum: "+42% this week", tag: "White-label" },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-2.5 rounded-lg bg-card border border-border/60 text-xs hover:border-foreground/20 transition-colors"
              >
                <div className="flex items-center gap-2.5 truncate mr-2">
                  <span className="font-mono font-bold text-primary">#{i + 1}</span>
                  <span className="font-medium text-foreground truncate">{item.title}</span>
                  <span className="hidden sm:inline-block px-1.5 py-0.5 rounded text-[10px] bg-secondary text-muted-foreground">
                    {item.tag}
                  </span>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-semibold text-foreground font-mono">{item.votes}</span>
                  <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium hidden sm:inline">
                    {item.momentum}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bento Cell 2: Public & Private Boards (1 col) */}
        <div className="bento p-6 sm:p-8 flex flex-col justify-between hover:shadow-lift transition-all duration-200">
          <div>
            <div className="size-11 rounded-xl bg-s-planned-soft text-s-planned flex items-center justify-center mb-5">
              <Lock className="size-6" />
            </div>
            <h3 className="text-xl font-bold text-foreground tracking-tight">
              Public & Private Boards
            </h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Run public boards to capture community suggestions alongside private,
              invite-only boards for enterprise clients or internal roadmap planning.
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-2.5">
            <div className="flex items-center justify-between p-3 rounded-xl border border-border bg-card text-xs">
              <div className="flex items-center gap-2">
                <Globe className="size-4 text-primary" />
                <span className="font-semibold text-foreground">Community Public Board</span>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-primary-soft text-primary">
                Open
              </span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl border border-border bg-card text-xs">
              <div className="flex items-center gap-2">
                <Lock className="size-4 text-amber-500" />
                <span className="font-semibold text-foreground">Enterprise Council Board</span>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-secondary text-muted-foreground">
                SSO Only
              </span>
            </div>
          </div>
        </div>

        {/* Bento Cell 3: Automated Notifications & Closing the Loop (1 col) */}
        <div className="bento p-6 sm:p-8 flex flex-col justify-between hover:shadow-lift transition-all duration-200">
          <div>
            <div className="size-11 rounded-xl bg-s-review-soft text-s-review flex items-center justify-center mb-5">
              <BellRing className="size-6" />
            </div>
            <h3 className="text-xl font-bold text-foreground tracking-tight">
              Automatic Voter Notifications
            </h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Never leave customers hanging. When an idea transitions to Planned, In Progress,
              or Shipped, Echo automatically updates every voter by email or webhook.
            </p>
          </div>

          <div className="mt-6 rounded-xl border border-border bg-card p-4 text-xs space-y-2">
            <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold">
              <CheckCircle2 className="size-4" />
              <span>Feature Shipped: Dark Mode</span>
            </div>
            <p className="text-muted-foreground text-[11px] leading-relaxed">
              &quot;482 customers who upvoted this idea were just notified via email.&quot;
            </p>
          </div>
        </div>

        {/* Bento Cell 4: Deep Integrations & Two-Way Sync (1 col) */}
        <div className="bento p-6 sm:p-8 flex flex-col justify-between hover:shadow-lift transition-all duration-200">
          <div>
            <div className="size-11 rounded-xl bg-s-progress-soft text-s-progress flex items-center justify-center mb-5">
              <GitBranch className="size-6" />
            </div>
            <h3 className="text-xl font-bold text-foreground tracking-tight">
              Bi-directional Sync
            </h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Send validated customer feedback straight into your issue trackers.
              Keep PMs, designers, and engineers aligned in their existing workflows.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-2 text-xs">
            {["Slack", "Linear", "GitHub", "Jira"].map((tool) => (
              <div
                key={tool}
                className="flex items-center justify-center p-2.5 rounded-lg border border-border bg-card font-semibold text-foreground shadow-2xs"
              >
                {tool}
              </div>
            ))}
          </div>
        </div>

        {/* Bento Cell 5: Smart Duplicate Detection & Moderation (1 col) */}
        <div className="bento p-6 sm:p-8 flex flex-col justify-between hover:shadow-lift transition-all duration-200">
          <div>
            <div className="size-11 rounded-xl bg-s-done-soft text-s-done flex items-center justify-center mb-5">
              <Sparkles className="size-6" />
            </div>
            <h3 className="text-xl font-bold text-foreground tracking-tight">
              Duplicate Detection & AI Triage
            </h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Stop answering the same question ten times. Echo detects similar submissions
              in real-time as users type and suggests existing posts to upvote instead.
            </p>
          </div>

          <div className="mt-6 rounded-xl border border-dashed border-border bg-secondary/30 p-3 text-xs flex items-center gap-2.5 text-muted-foreground">
            <ShieldCheck className="size-5 text-primary shrink-0" />
            <span>Merges duplicate votes while keeping customer comments intact.</span>
          </div>
        </div>
      </div>
    </section>
  )
}
