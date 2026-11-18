import type { Metadata } from "next"
import { LoginForm } from "@/components/auth/login-form"

export const metadata: Metadata = {
  title: "Sign In — Echo",
  description: "Sign in to your Echo account to manage feedback, prioritize features, and publish roadmaps.",
}

export default function LoginPage() {
  return <LoginForm />
}
