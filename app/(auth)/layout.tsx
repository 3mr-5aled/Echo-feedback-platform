import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Logo } from "@/components/ui/logo"
import { ThemeToggle } from "@/components/common/theme-toggle"
import { AuthSidePanel } from "@/components/auth/auth-side-panel"

export const metadata: Metadata = {
  title: "Authentication | Echo",
  description: "Access your Echo account to collect, organize, and prioritize customer feedback.",
}

interface AuthLayoutProps {
  children: React.ReactNode
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="grid min-h-screen w-full grid-cols-1 bg-background text-foreground lg:grid-cols-2">
      {/* Left Column: Navigation & Centered Form Host */}
      <div className="relative flex min-h-screen flex-col justify-between p-6 sm:p-8 lg:p-10">
        {/* Accessible Top Header */}
        <header className="flex w-full items-center justify-between">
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
        <main className="my-auto flex w-full flex-col items-center justify-center py-8">
          <div className="w-full max-w-md mx-auto">
            {children}
          </div>
        </main>

        {/* Subtle Footer */}
        <footer className="w-full text-center text-xs text-muted-foreground lg:text-left">
          <p>&copy; {new Date().getFullYear()} Echo Platform. All rights reserved.</p>
        </footer>
      </div>

      {/* Right Column: Sticky Desktop Bento Showcase */}
      <aside
        aria-label="Product Highlights"
        className="hidden lg:flex sticky top-0 h-screen overflow-y-auto border-l border-border bg-muted/20 p-6 lg:p-8 xl:p-10"
      >
        <AuthSidePanel className="w-full my-auto" />
      </aside>
    </div>
  )
}
