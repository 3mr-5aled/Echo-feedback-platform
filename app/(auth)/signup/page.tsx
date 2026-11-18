import type { Metadata } from "next"
import { SignupForm } from "@/components/auth/signup-form"

export const metadata: Metadata = {
  title: "Create Account — Echo",
  description: "Sign up for Echo to gather customer feedback, prioritize product ideas, and build transparent roadmaps.",
}

export default function SignupPage() {
  return <SignupForm />
}
