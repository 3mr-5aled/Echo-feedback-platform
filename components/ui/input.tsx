import * as React from "react"
import { cn } from "@/lib/utils"

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error, ...props }, ref) => {
    return (
      <input
        type={type}
        ref={ref}
        aria-invalid={error ? true : props["aria-invalid"]}
        className={cn(
          "flex w-full rounded-xl border bg-card px-3.5 py-2.5 text-sm text-foreground transition-all placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50",
          error
            ? "border-destructive focus-visible:border-destructive focus-visible:ring-destructive"
            : "border-input focus-visible:border-primary focus-visible:ring-ring",
          className
        )}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }
