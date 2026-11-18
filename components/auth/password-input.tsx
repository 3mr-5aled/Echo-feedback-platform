"use client"

import * as React from "react"
import { Eye, EyeOff } from "lucide-react"
import { Input, type InputProps } from "@/components/ui/input"
import { cn } from "@/lib/utils"

export interface PasswordInputProps extends InputProps {
  showStrength?: boolean
}

interface StrengthLevel {
  score: number
  label: string
  colorClass: string
  textColorClass: string
}

function calculateStrength(password: string): StrengthLevel {
  if (!password) {
    return {
      score: 0,
      label: "",
      colorClass: "bg-muted",
      textColorClass: "text-muted-foreground",
    }
  }

  let score = 0
  if (password.length >= 8) score += 1
  if (/\d/.test(password)) score += 1
  if (/[A-Z]/.test(password)) score += 1
  if (/[^A-Za-z0-9]/.test(password)) score += 1

  // Require minimum 8 characters before awarding Fair/Good/Strong
  if (password.length < 8 && score > 1) {
    score = 1
  }

  const levels: Record<number, StrengthLevel> = {
    1: {
      score: 1,
      label: "Weak",
      colorClass: "bg-destructive",
      textColorClass: "text-destructive",
    },
    2: {
      score: 2,
      label: "Fair",
      colorClass: "bg-s-review",
      textColorClass: "text-s-review",
    },
    3: {
      score: 3,
      label: "Good",
      colorClass: "bg-s-planned",
      textColorClass: "text-s-planned",
    },
    4: {
      score: 4,
      label: "Strong",
      colorClass: "bg-s-done",
      textColorClass: "text-s-done",
    },
  }

  return levels[score] || levels[1]
}

const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ className, showStrength = false, onChange, ...props }, ref) => {
    const [showPassword, setShowPassword] = React.useState(false)
    const [internalValue, setInternalValue] = React.useState<string>(
      String(props.value ?? props.defaultValue ?? "")
    )

    const currentValue =
      props.value !== undefined ? String(props.value) : internalValue
    const strength = calculateStrength(currentValue)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (props.value === undefined) {
        setInternalValue(e.target.value)
      }
      onChange?.(e)
    }

    const togglePasswordVisibility = () => {
      setShowPassword((prev) => !prev)
    }

    const inputControl = (
      <div className="relative">
        <Input
          ref={ref}
          type={showPassword ? "text" : "password"}
          className={cn("pr-10", className)}
          onChange={handleChange}
          {...props}
        />
        <button
          type="button"
          onClick={togglePasswordVisibility}
          disabled={props.disabled}
          className="absolute right-1.5 top-1/2 -translate-y-1/2 flex size-8 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label={showPassword ? "Hide password" : "Show password"}
        >
          {showPassword ? (
            <EyeOff className="size-4 shrink-0" aria-hidden="true" />
          ) : (
            <Eye className="size-4 shrink-0" aria-hidden="true" />
          )}
        </button>
      </div>
    )

    if (!showStrength) {
      return inputControl
    }

    return (
      <div className="w-full space-y-1.5">
        {inputControl}
        <div className="space-y-1.5 pt-0.5">
          <div className="flex items-center justify-between text-xs font-medium">
            <span className="text-muted-foreground">Password strength</span>
            <span
              className={
                currentValue
                  ? strength.textColorClass
                  : "text-muted-foreground"
              }
            >
              {currentValue ? strength.label : "Min. 8 characters"}
            </span>
          </div>
          <div
            className="grid grid-cols-4 gap-1.5"
            role="progressbar"
            aria-valuenow={strength.score}
            aria-valuemin={0}
            aria-valuemax={4}
            aria-label="Password strength"
            aria-valuetext={
              currentValue ? strength.label : "No password entered"
            }
          >
            {[1, 2, 3, 4].map((step) => (
              <div
                key={step}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  step <= strength.score ? strength.colorClass : "bg-muted"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    )
  }
)

PasswordInput.displayName = "PasswordInput"

export { PasswordInput }
