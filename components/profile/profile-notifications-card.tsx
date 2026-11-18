"use client"

import * as React from "react"
import { Bell, Check, Mail, MessageSquare, ShieldAlert, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export interface NotificationPreferences {
  newFeedback: boolean
  commentsAndMentions: boolean
  weeklyDigest: boolean
  securityAlerts: boolean
}

export function ProfileNotificationsCard() {
  const [preferences, setPreferences] = React.useState<NotificationPreferences>({
    newFeedback: true,
    commentsAndMentions: true,
    weeklyDigest: false,
    securityAlerts: true,
  })

  const [isSaved, setIsSaved] = React.useState(false)

  const toggle = (key: keyof NotificationPreferences) => {
    if (key === "securityAlerts") return // cannot disable security alerts
    setPreferences((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
    setIsSaved(false)
  }

  const handleSave = () => {
    setIsSaved(true)
    setTimeout(() => setIsSaved(false), 3000)
  }

  return (
    <div className="bento p-6 space-y-6 transition-all duration-200 hover:shadow-lift">
      <div className="flex items-center justify-between border-b border-border/60 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-xl bg-primary-soft text-primary">
            <Bell className="size-4" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-base font-bold text-foreground font-sans">
              Notification Preferences
            </h3>
            <p className="text-xs text-muted-foreground">
              Choose which updates and activity you receive via email.
            </p>
          </div>
        </div>

        {isSaved && (
          <span className="flex items-center gap-1.5 text-xs font-semibold text-s-done bg-s-done-soft px-3 py-1 rounded-full animate-in fade-in duration-200">
            <Check className="size-3.5" />
            Preferences saved
          </span>
        )}
      </div>

      <div className="space-y-4">
        {/* New feedback */}
        <div className="flex items-start justify-between gap-4 p-3.5 rounded-xl border border-border/50 bg-background/50">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex size-8 items-center justify-center rounded-lg bg-secondary text-foreground shrink-0">
              <Mail className="size-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">New feedback submissions</p>
              <p className="text-xs text-muted-foreground">
                Get an email when a customer posts new feedback on boards you manage.
              </p>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={preferences.newFeedback}
            onClick={() => toggle("newFeedback")}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              preferences.newFeedback ? "bg-primary" : "bg-muted"
            }`}
          >
            <span
              className={`pointer-events-none inline-block size-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                preferences.newFeedback ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        {/* Comments & Mentions */}
        <div className="flex items-start justify-between gap-4 p-3.5 rounded-xl border border-border/50 bg-background/50">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex size-8 items-center justify-center rounded-lg bg-secondary text-foreground shrink-0">
              <MessageSquare className="size-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Comments & team mentions</p>
              <p className="text-xs text-muted-foreground">
                Notify when a teammate mentions @you or comments on your tracked items.
              </p>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={preferences.commentsAndMentions}
            onClick={() => toggle("commentsAndMentions")}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              preferences.commentsAndMentions ? "bg-primary" : "bg-muted"
            }`}
          >
            <span
              className={`pointer-events-none inline-block size-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                preferences.commentsAndMentions ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        {/* Weekly Digest */}
        <div className="flex items-start justify-between gap-4 p-3.5 rounded-xl border border-border/50 bg-background/50">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex size-8 items-center justify-center rounded-lg bg-secondary text-foreground shrink-0">
              <Sparkles className="size-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Weekly analytics digest</p>
              <p className="text-xs text-muted-foreground">
                A summary of vote trends, resolution rates, and trending topics every Monday.
              </p>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={preferences.weeklyDigest}
            onClick={() => toggle("weeklyDigest")}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              preferences.weeklyDigest ? "bg-primary" : "bg-muted"
            }`}
          >
            <span
              className={`pointer-events-none inline-block size-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                preferences.weeklyDigest ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        {/* Security & System Alerts */}
        <div className="flex items-start justify-between gap-4 p-3.5 rounded-xl border border-border/50 bg-background/50">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex size-8 items-center justify-center rounded-lg bg-secondary text-foreground shrink-0">
              <ShieldAlert className="size-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Security & system alerts</p>
              <p className="text-xs text-muted-foreground">
                Critical account security, password changes, and new logins (Always active).
              </p>
            </div>
          </div>
          <button
            type="button"
            disabled
            role="switch"
            aria-checked={true}
            className="relative inline-flex h-6 w-11 shrink-0 rounded-full border-2 border-transparent bg-primary opacity-50 cursor-not-allowed"
          >
            <span className="inline-block size-5 transform translate-x-5 rounded-full bg-white shadow-lg" />
          </button>
        </div>
      </div>

      <div className="flex justify-end pt-2">
        <Button
          type="button"
          onClick={handleSave}
          className="rounded-xl px-5 font-semibold cursor-pointer shadow-xs"
        >
          Save Notification Settings
        </Button>
      </div>
    </div>
  )
}
