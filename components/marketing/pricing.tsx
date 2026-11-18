"use client"

import * as React from "react"
import Link from "next/link"
import { Check, Sparkles, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PricingTier {
  name: string
  description: string
  monthlyPrice: number
  annualPrice: number
  popular?: boolean
  features: string[]
  ctaText: string
  ctaHref: string
}

const TIERS: PricingTier[] = [
  {
    name: "Starter",
    description: "Ideal for indie hackers, small projects, and public beta tests.",
    monthlyPrice: 0,
    annualPrice: 0,
    features: [
      "1 Public Feedback Board",
      "Unlimited Voters & Upvotes",
      "Standard Status Roadmap",
      "Community Comment Threads",
      "Echo Badge Branding",
      "Community Support",
    ],
    ctaText: "Get Started Free",
    ctaHref: "/signup",
  },
  {
    name: "Growth",
    description: "For fast-growing SaaS startups that need custom branding & deep integrations.",
    monthlyPrice: 29,
    annualPrice: 23,
    popular: true,
    features: [
      "5 Public & Private Boards",
      "Custom Domain with Free SSL",
      "Automatic Voter Email Alerts",
      "Slack & Discord Sync",
      "CSV & Spreadsheet Export",
      "Remove Echo Branding",
      "Priority Email Support",
    ],
    ctaText: "Start 14-Day Free Trial",
    ctaHref: "/signup",
  },
  {
    name: "Scale",
    description: "For established product organizations managing multiple product lines.",
    monthlyPrice: 89,
    annualPrice: 71,
    features: [
      "Unlimited Feedback Boards",
      "Single Sign-On (SAML / Okta)",
      "Two-Way Linear & Jira Sync",
      "Full REST API & Webhooks Access",
      "Role-Based Access Control (RBAC)",
      "Custom CSS White-Labeling",
      "Dedicated Success Manager & SLA",
    ],
    ctaText: "Scale Your Feedback",
    ctaHref: "/signup",
  },
]

export function Pricing() {
  const [isAnnual, setIsAnnual] = React.useState(true)

  return (
    <section id="pricing" className="py-20 scroll-mt-20">
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary bg-primary-soft">
          Simple, Transparent Pricing
        </div>
        <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
          Invest in customer trust, not complicated tiers
        </h2>
        <p className="mt-4 text-base sm:text-lg text-muted-foreground">
          Start for free, scale when your customer base grows. All paid plans include a 14-day free trial.
        </p>

        {/* Monthly vs Annual Toggle */}
        <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-border bg-card p-1.5 shadow-xs">
          <button
            type="button"
            onClick={() => setIsAnnual(false)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              !isAnnual
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setIsAnnual(true)}
            className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              isAnnual
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <span>Annual</span>
            <span className="rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 px-1.5 py-0.2 text-[10px] font-bold">
              Save 20%
            </span>
          </button>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {TIERS.map((tier) => {
          const price = isAnnual ? tier.annualPrice : tier.monthlyPrice
          return (
            <div
              key={tier.name}
              className={`bento relative flex flex-col justify-between p-6 sm:p-8 transition-all duration-200 ${
                tier.popular
                  ? "border-primary ring-2 ring-primary/20 shadow-lift"
                  : "hover:shadow-lift hover:border-foreground/20"
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground shadow-xs">
                    <Sparkles className="size-3" />
                    Most Popular
                  </span>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-foreground">{tier.name}</h3>
                </div>

                <p className="mt-2 text-xs text-muted-foreground leading-relaxed min-h-[36px]">
                  {tier.description}
                </p>

                {/* Price Display */}
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-foreground font-mono">
                    ${price}
                  </span>
                  <span className="text-xs text-muted-foreground font-medium">
                    / month {isAnnual && price > 0 ? "(billed annually)" : ""}
                  </span>
                </div>

                {/* Feature List */}
                <ul className="mt-8 space-y-3 border-t border-border/80 pt-6 text-xs text-foreground">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <div className="size-4 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="size-2.5 stroke-[3]" />
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Action */}
              <div className="mt-8 pt-4">
                <Button
                  asChild
                  variant={tier.popular ? "default" : "outline"}
                  className="w-full rounded-xl font-semibold shadow-xs group"
                >
                  <Link href={tier.ctaHref}>
                    {tier.ctaText}
                    <ArrowRight className="size-4 ml-1 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </Button>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
