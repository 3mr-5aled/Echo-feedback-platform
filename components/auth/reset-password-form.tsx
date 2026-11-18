"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRight, CheckCircle2, KeyRound, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { PasswordInput } from "@/components/auth/password-input"

export function ResetPasswordForm() {
  const router = useRouter()
  const [newPassword, setNewPassword] = React.useState("")
  const [confirmPassword, setConfirmPassword] = React.useState("")
  const [isLoading, setIsLoading] = React.useState(false)
  const [isSuccess, setIsSuccess] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  const isMismatch = confirmPassword.length > 0 && newPassword !== confirmPassword

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (newPassword.length < 8) {
      setError("Password must be at least 8 characters long.")
      return
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.")
      return
    }

    setError(null)
    setIsLoading(true)

    // Simulated update delay
    setTimeout(() => {
      setIsLoading(false)
      setIsSuccess(true)
    }, 1000)
  }

  if (isSuccess) {
    return (
      <div className="bento p-6 sm:p-8 w-full bg-card shadow-card border border-border text-center">
        <div className="size-12 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 className="size-6" />
        </div>

        <h1 className="text-2xl font-extrabold tracking-tight text-foreground font-sans">
          Password updated!
        </h1>

        <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
          Your password has been reset successfully. You can now sign in with your new credentials.
        </p>

        <div className="mt-6">
          <Button asChild size="lg" className="w-full rounded-xl font-semibold shadow-xs">
            <Link href="/login">
              Sign In to Your Account
              <ArrowRight className="size-4 ml-1.5" />
            </Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="bento p-6 sm:p-8 w-full bg-card shadow-card border border-border">
      {/* Header */}
      <div className="text-center sm:text-left mb-6">
        <div className="size-10 rounded-xl bg-primary-soft text-primary flex items-center justify-center mb-3">
          <KeyRound className="size-5" />
        </div>
        <h1 className="text-2xl font-extrabold tracking-tight text-foreground font-sans">
          Set new password
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Choose a strong password to secure your Echo feedback account.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Error Callout */}
        {error && (
          <div className="p-3 rounded-xl bg-destructive/10 text-destructive text-xs font-semibold border border-destructive/20 animate-in fade-in duration-200">
            {error}
          </div>
        )}

        {/* New Password */}
        <div className="space-y-1.5">
          <Label htmlFor="new-password">New Password</Label>
          <PasswordInput
            id="new-password"
            placeholder="Min. 8 characters"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            showStrength={true}
            required
            autoComplete="new-password"
            disabled={isLoading}
          />
        </div>

        {/* Confirm Password */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label htmlFor="confirm-password">Confirm New Password</Label>
            {isMismatch && (
              <span className="text-xs font-semibold text-destructive">
                Passwords do not match
              </span>
            )}
          </div>
          <PasswordInput
            id="confirm-password"
            placeholder="Re-enter password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            error={isMismatch}
            required
            autoComplete="new-password"
            disabled={isLoading}
          />
        </div>

        {/* Submit CTA */}
        <div className="pt-2">
          <Button
            type="submit"
            size="lg"
            className="w-full rounded-xl font-semibold shadow-xs group"
            disabled={isLoading || isMismatch}
          >
            {isLoading ? (
              <>
                <Loader2 className="size-4 mr-2 animate-spin" />
                Updating password...
              </>
            ) : (
              <>
                Update Password
                <ArrowRight className="size-4 ml-1.5 transition-transform group-hover:translate-x-0.5" />
              </>
            )}
          </Button>
        </div>
      </form>

      {/* Back to Login */}
      <div className="mt-6 pt-6 border-t border-border/70 text-center text-xs text-muted-foreground">
        <span>Remember your credentials?</span>
        <Link
          href="/login"
          className="font-semibold text-primary hover:underline ml-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs"
        >
          Sign in
        </Link>
      </div>
    </div>
  )
}
