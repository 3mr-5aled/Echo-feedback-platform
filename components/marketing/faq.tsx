"use client"

import * as React from "react"
import { ChevronDown, HelpCircle } from "lucide-react"

interface FAQItem {
  question: string
  answer: string
}

const FAQS: FAQItem[] = [
  {
    question: "Can I host Echo on my own custom domain?",
    answer:
      "Yes! On Growth and Scale plans, you can connect any custom domain (e.g. feedback.yourcompany.com). We provision and renew free SSL certificates automatically.",
  },
  {
    question: "Do my users need to create an account to vote or post ideas?",
    answer:
      "You can configure your board to allow one-click anonymous voting, or require users to authenticate via Google, GitHub, or magic email links to reduce spam.",
  },
  {
    question: "Can I migrate my existing feedback from Canny, Trello, or Jira?",
    answer:
      "Yes. Echo includes a 1-click CSV importer. You can bring over all your historical titles, descriptions, categories, vote counts, and user comments in seconds.",
  },
  {
    question: "How does spam prevention and moderation work?",
    answer:
      "Echo offers built-in profanity filters, automatic duplicate detection to prevent fragmented votes, and an admin moderation queue to approve or merge new submissions before they go live.",
  },
  {
    question: "Can I keep my roadmap private or internal?",
    answer:
      "Yes. In addition to public customer-facing boards, you can create private boards accessible only by your internal team or invited enterprise clients with role-based permissions.",
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0)

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx))
  }

  return (
    <section className="py-20 scroll-mt-20">
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary bg-primary-soft">
          <HelpCircle className="size-3.5" />
          Got Questions?
        </div>
        <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
          Frequently asked questions
        </h2>
        <p className="mt-4 text-base sm:text-lg text-muted-foreground">
          Everything you need to know about setting up and running Echo for your product.
        </p>
      </div>

      <div className="mt-12 max-w-3xl mx-auto space-y-3">
        {FAQS.map((faq, idx) => {
          const isOpen = openIndex === idx
          return (
            <div
              key={faq.question}
              className="bento overflow-hidden transition-all duration-200"
            >
              <button
                type="button"
                onClick={() => toggle(idx)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between p-5 text-left text-sm sm:text-base font-bold text-foreground hover:bg-accent/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`size-4 text-muted-foreground transition-transform duration-200 shrink-0 ml-4 ${
                    isOpen ? "rotate-180 text-primary" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-muted-foreground leading-relaxed border-t border-border/40">
                  {faq.answer}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
