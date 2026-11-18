"use client"

import * as React from "react"
import { Check, Laptop, LogOut, Smartphone } from "lucide-react"
import { Button } from "@/components/ui/button"

interface SessionItem {
  id: string
  device: string
  browser: string
  location: string
  lastActive: string
  isCurrent: boolean
  icon: "desktop" | "mobile"
}

const INITIAL_SESSIONS: SessionItem[] = [
  {
    id: "sess-1",
    device: "Windows 11 PC",
    browser: "Chrome 131.0",
    location: "Cairo, Egypt",
    lastActive: "Active now",
    isCurrent: true,
    icon: "desktop",
  },
  {
    id: "sess-2",
    device: "iPhone 16 Pro",
    browser: "Echo Mobile App (iOS)",
    location: "Cairo, Egypt",
    lastActive: "2 hours ago",
    isCurrent: false,
    icon: "mobile",
  },
  {
    id: "sess-3",
    device: "MacBook Air",
    browser: "Safari 18.1",
    location: "London, United Kingdom",
    lastActive: "3 days ago",
    isCurrent: false,
    icon: "desktop",
  },
]

export function ProfileSessionsCard() {
  const [sessions, setSessions] = React.useState<SessionItem[]>(INITIAL_SESSIONS)
  const [revokedMessage, setRevokedMessage] = React.useState(false)

  const handleRevokeOthers = () => {
    setSessions((prev) => prev.filter((s) => s.isCurrent))
    setRevokedMessage(true)
    setTimeout(() => setRevokedMessage(false), 3500)
  }

  const handleRevokeSingle = (id: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== id))
  }

  return (
    <div className="bento p-6 space-y-6 transition-all duration-200 hover:shadow-lift">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-border/60 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-xl bg-primary-soft text-primary">
            <Laptop className="size-4" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-base font-bold text-foreground font-sans">
              Active Sessions
            </h3>
            <p className="text-xs text-muted-foreground">
              Devices and browsers currently authenticated with your account.
            </p>
          </div>
        </div>

        {sessions.length > 1 && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleRevokeOthers}
            className="rounded-xl text-xs font-semibold hover:border-destructive/30 hover:text-destructive cursor-pointer"
          >
            <LogOut className="size-3.5 mr-1" />
            Log out other sessions
          </Button>
        )}
      </div>

      {revokedMessage && (
        <div className="flex items-center gap-2 rounded-xl bg-s-done-soft border border-s-done/20 px-3.5 py-2.5 text-xs font-semibold text-s-done animate-in fade-in duration-200">
          <Check className="size-4" />
          <span>All other active sessions have been safely logged out.</span>
        </div>
      )}

      <div className="space-y-3">
        {sessions.map((sess) => (
          <div
            key={sess.id}
            className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-border/50 bg-background/50 transition-colors"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="flex size-9 items-center justify-center rounded-xl bg-secondary text-foreground shrink-0">
                {sess.icon === "desktop" ? (
                  <Laptop className="size-4.5" />
                ) : (
                  <Smartphone className="size-4.5" />
                )}
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-foreground truncate">
                    {sess.device} • {sess.browser}
                  </span>
                  {sess.isCurrent && (
                    <span className="rounded-full bg-s-done-soft px-2 py-0.5 text-[10px] font-bold text-s-done shrink-0">
                      Current
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {sess.location} • <span className="text-foreground/80 font-medium">{sess.lastActive}</span>
                </p>
              </div>
            </div>

            {!sess.isCurrent && (
              <button
                type="button"
                onClick={() => handleRevokeSingle(sess.id)}
                className="text-xs font-medium text-muted-foreground hover:text-destructive px-2 py-1 rounded-lg hover:bg-destructive/10 transition-colors cursor-pointer shrink-0"
              >
                Revoke
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
