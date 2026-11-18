"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function ForgotPasswordForm() {
  const [email, setEmail] = React.useState("")
  const [isLoading, setIsLoading] = React.useState(false)
  const [isSubmitted, setIsSubmitted] = React.useState(false)
  const [isResending, setIsResending] = React.useState(false)
  const [resendMessage, setResendMessage] = React.useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulated email dispatch delay
    setTimeout(() => {
      setIsLoading(false)
      setIsSubmitted(true)
    }, 1000)
  }

  const handleResend = () => {
    setIsResending(true)
    setTimeout(() => {
      setIsResending(false)
      setResendMessage(true)
      setTimeout(() => setResendMessage(false), 3000)
    }, 800)
  }

  if (isSubmitted) {
    return (
      <div className="bento p-6 sm:p-8 w-full bg-card shadow-card border border-border text-center">
        <div className="size-12 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 className="size-6" />
        </div>

        <h1 className="text-2xl font-extrabold tracking-tight text-foreground font-sans">
          Check your email
        </h1>

        <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
          We have sent a password recovery link to{" "}
          <span className="font-semibold text-foreground">{email}</span>.
        </p>

        <p className="mt-3 text-xs text-muted-foreground">
          Didn&apos;t receive the email? Check your spam folder or try resending.
        </p>

        {resendMessage && (
          <div className="mt-3 text-xs font-semibold text-emerald-600 dark:text-emerald-400 animate-in fade-in duration-200">
            A new recovery link has been sent!
          </div>
        )}

        <div className="mt-6 flex flex-col gap-2.5">
          <Button
            type="button"
            variant="outline"
            onClick={handleResend}
            disabled={isResending}
            className="w-full rounded-xl"
          >
            {isResending ? (
              <>
                <Loader2 className="size-4 mr-2 animate-spin" />
                Resending...
              </>
            ) : (
              "Resend recovery link"
            )}
          </Button>

          <Button asChild className="w-full rounded-xl">
            <Link href="/login">Return to Sign In</Link>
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
          <Mail className="size-5" />
        </div>
        <h1 className="text-2xl font-extrabold tracking-tight text-foreground font-sans">
          Reset your password
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Enter your registered email address and we&apos;ll send you a link to reset your password.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="email">Work Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="name@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
            disabled={isLoading}
          />
        </div>

        <div className="pt-2">
          <Button
            type="submit"
            size="lg"
            className="w-full rounded-xl font-semibold shadow-xs group"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="size-4 mr-2 animate-spin" />
                Sending link...
              </>
            ) : (
              <>
                Send Recovery Link
                <ArrowRight className="size-4 ml-1.5 transition-transform group-hover:translate-x-0.5" />
              </>
            )}
          </Button>
        </div>
      </form>

      {/* Back to Login */}
      <div className="mt-6 pt-6 border-t border-border/70 text-center">
        <Link
          href="/login"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs"
        >
          <ArrowLeft className="size-3.5" />
          <span>Back to sign in</span>
        </Link>
      </div>
    </div>
  )
}
