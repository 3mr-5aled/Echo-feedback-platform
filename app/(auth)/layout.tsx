import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Logo } from "@/components/ui/logo"
import { ThemeToggle } from "@/components/common/theme-toggle"

export const metadata: Metadata = {
  title: "Authentication | Echo",
  description: "Access your Echo account to collect, organize, and prioritize customer feedback.",
}

interface AuthLayoutProps {
  children: React.ReactNode
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between bg-background text-foreground overflow-x-hidden">
      {/* Ambient background soft glow */}
      <div
        className="pointer-events-none absolute top-12 left-1/2 -translate-x-1/2 size-[600px] md:size-[800px] rounded-full bg-primary/5 blur-3xl -z-10"
        aria-hidden="true"
      />

      {/* Top Navigation Bar */}
      <header className="w-full max-w-6xl mx-auto flex items-center justify-between p-6 sm:px-8">
        <Logo href="/" place="header" />

        <nav aria-label="Auth navigation" className="flex items-center gap-3 sm:gap-4">
          <Link
            href="/"
            className="group inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-sm"
            aria-label="Back to website"
          >
            <ArrowLeft
              className="size-4 transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span>Back to website</span>
          </Link>

          <ThemeToggle />
        </nav>
      </header>

      {/* Centered Form Host */}
      <main className="my-auto flex w-full flex-col items-center justify-center px-4 py-8 sm:px-6">
        <div className="w-full max-w-md mx-auto">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 p-6 sm:px-8 text-xs text-muted-foreground border-t border-border/40">
        <p>&copy; {new Date().getFullYear()} Echo Platform. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <Link href="/privacy" className="hover:text-foreground transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-foreground transition-colors">
            Terms of Service
          </Link>
        </div>
      </footer>
    </div>
  )
}
