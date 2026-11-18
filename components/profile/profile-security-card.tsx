"use client"

import * as React from "react"
import { KeyRound, Lock, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function ProfileSecurityCard() {
  const [currentPassword, setCurrentPassword] = React.useState("")
  const [newPassword, setNewPassword] = React.useState("")
  const [confirmPassword, setConfirmPassword] = React.useState("")
  const [is2FAEnabled, setIs2FAEnabled] = React.useState(true)
  const [passwordToast, setPasswordToast] = React.useState(false)

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!currentPassword || !newPassword || newPassword !== confirmPassword) return

    setPasswordToast(true)
    setCurrentPassword("")
    setNewPassword("")
    setConfirmPassword("")
    setTimeout(() => setPasswordToast(false), 2500)
  }

  // Basic strength check
  const passwordStrength =
    newPassword.length === 0
      ? 0
      : newPassword.length < 6
      ? 1
      : newPassword.length < 10
      ? 2
      : 3

  return (
    <div className="bento p-6 space-y-6">
      {/* Section Header */}
      <div>
        <h3 className="text-base sm:text-lg font-bold text-foreground font-sans">
          Security & Authentication
        </h3>
        <p className="text-xs text-muted-foreground mt-0.5">
          Manage your account credentials, password, and two-factor authentication.
        </p>
      </div>

      {/* Two-Factor Authentication Toggle */}
      <div className="flex items-center justify-between rounded-2xl border border-border/80 bg-secondary/30 p-4">
        <div className="flex items-start gap-3">
          <div className="flex size-9 items-center justify-center rounded-xl bg-primary-soft text-primary shrink-0">
            <ShieldCheck className="size-4.5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-xs font-bold text-foreground">Two-Factor Authentication (2FA)</h4>
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[10px] font-semibold",
                  is2FAEnabled
                    ? "bg-s-done-soft text-s-done"
                    : "bg-secondary text-muted-foreground"
                )}
              >
                {is2FAEnabled ? "Enabled" : "Disabled"}
              </span>
            </div>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              Secure your account with an authenticator app (e.g. Google Authenticator, 1Password).
            </p>
          </div>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={is2FAEnabled}
          onClick={() => setIs2FAEnabled((prev) => !prev)}
          className={cn(
            "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-ring",
            is2FAEnabled ? "bg-primary" : "bg-muted-foreground/30"
          )}
        >
          <span
            className={cn(
              "pointer-events-none inline-block size-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out",
              is2FAEnabled ? "translate-x-5" : "translate-x-0"
            )}
          />
        </button>
      </div>

      {/* Change Password Form */}
      <form onSubmit={handlePasswordSubmit} className="space-y-4 pt-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground border-b border-border/50 pb-2">
          <Lock className="size-3.5 text-primary" />
          <span>Change Account Password</span>
        </div>

        <div>
          <label className="block text-xs font-semibold text-foreground mb-1.5">
            Current Password
          </label>
          <input
            type="password"
            required
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="••••••••••••"
            className="w-full max-w-md rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl">
          <div>
            <label className="block text-xs font-semibold text-foreground mb-1.5">
              New Password
            </label>
            <input
              type="password"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-foreground mb-1.5">
              Confirm New Password
            </label>
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        </div>

        {/* Strength bar */}
        {newPassword.length > 0 && (
          <div className="max-w-md space-y-1">
            <div className="flex items-center justify-between text-[11px] text-muted-foreground">
              <span>Password strength</span>
              <span className="font-semibold text-foreground">
                {passwordStrength === 1 ? "Weak" : passwordStrength === 2 ? "Good" : "Strong"}
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden flex gap-1">
              <div
                className={cn(
                  "h-full flex-1 rounded-full",
                  passwordStrength >= 1 ? "bg-destructive" : "bg-transparent"
                )}
              />
              <div
                className={cn(
                  "h-full flex-1 rounded-full",
                  passwordStrength >= 2 ? "bg-s-review" : "bg-transparent"
                )}
              />
              <div
                className={cn(
                  "h-full flex-1 rounded-full",
                  passwordStrength >= 3 ? "bg-s-done" : "bg-transparent"
                )}
              />
            </div>
          </div>
        )}

        <div className="flex justify-end pt-2 border-t border-border/60">
          <Button
            type="submit"
            size="sm"
            disabled={!currentPassword || !newPassword || newPassword !== confirmPassword}
            className="rounded-xl shadow-xs gap-1.5"
          >
            <KeyRound className="size-3.5" />
            <span>Update Password</span>
          </Button>
        </div>
      </form>

      {passwordToast && (
        <div className="rounded-xl bg-s-done-soft border border-s-done/20 p-3 text-xs font-semibold text-s-done animate-in fade-in">
          Password updated successfully!
        </div>
      )}
    </div>
  )
}
