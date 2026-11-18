"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRight, Loader2 } from "lucide-react"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { PasswordInput } from "@/components/auth/password-input"
import { SocialAuthButtons } from "@/components/auth/social-auth-buttons"
import { cn } from "@/lib/utils"

export interface LoginFormProps extends React.HTMLAttributes<HTMLDivElement> {
  redirectTo?: string
}

export function LoginForm({
  className,
  redirectTo = "/dashboard",
  ...props
}: LoginFormProps) {
  const router = useRouter()
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [rememberMe, setRememberMe] = React.useState(false)
  const [isLoading, setIsLoading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!email || !password) return

    setIsLoading(true)
    setError(null)

    // Simulate authentication delay
    setTimeout(() => {
      setIsLoading(false)
      router.push(redirectTo)
    }, 1000)
  }

  const handleSocialAuth = (provider: "google" | "github") => {
    setIsLoading(true)
    setError(null)

    setTimeout(() => {
      setIsLoading(false)
      router.push(redirectTo)
    }, 1000)
  }

  return (
    <div
      className={cn(
        "bento w-full rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-card",
        className
      )}
      {...props}
    >
      {/* Header */}
      <div className="space-y-1.5 text-center sm:text-left">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Welcome back
        </h1>
        <p className="text-sm text-muted-foreground">
          Sign in to manage your feedback and roadmaps.
        </p>
      </div>

      {/* Social Logins */}
      <div className="mt-6">
        <SocialAuthButtons
          isLoading={isLoading}
          onGoogleClick={() => handleSocialAuth("google")}
          onGithubClick={() => handleSocialAuth("github")}
        />
      </div>

      {/* Divider */}
      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-card px-2.5 text-xs font-medium text-muted-foreground">
            Or continue with email
          </span>
        </div>
      </div>

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div
            role="alert"
            className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs font-medium text-destructive"
          >
            {error}
          </div>
        )}

        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="name@company.com"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isLoading}
            className="rounded-xl"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Password</Label>
            <Link
              href="/forgot-password"
              className="text-xs font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs"
            >
              Forgot password?
            </Link>
          </div>
          <PasswordInput
            id="password"
            name="password"
            autoComplete="current-password"
            placeholder="••••••••"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isLoading}
            className="rounded-xl"
          />
        </div>

        <div className="flex items-center justify-between pt-1">
          <label
            htmlFor="remember-me"
            className="flex items-center gap-2 cursor-pointer text-xs text-muted-foreground hover:text-foreground select-none"
          >
            <input
              id="remember-me"
              name="remember-me"
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              disabled={isLoading}
              className="size-4 rounded border-border text-primary focus:ring-ring focus:ring-2 accent-primary cursor-pointer disabled:cursor-not-allowed"
            />
            <span>Remember me on this device</span>
          </label>
        </div>

        <Button
          type="submit"
          disabled={isLoading}
          className="group w-full h-10.5 rounded-xl text-sm font-semibold cursor-pointer shadow-xs mt-2"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 size-4 animate-spin shrink-0" aria-hidden="true" />
              <span>Signing in...</span>
            </>
          ) : (
            <>
              <span>Sign In</span>
              <ArrowRight
                className="ml-1.5 size-4 transition-transform duration-200 group-hover:translate-x-0.5 shrink-0"
                aria-hidden="true"
              />
            </>
          )}
        </Button>
      </form>

      {/* Footer Navigation */}
      <div className="mt-6 text-center text-xs text-muted-foreground">
        Don&apos;t have an account?{" "}
        <Link
          href="/signup"
          className="font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs"
        >
          Sign up
        </Link>
      </div>
    </div>
  )
}

export default LoginForm
