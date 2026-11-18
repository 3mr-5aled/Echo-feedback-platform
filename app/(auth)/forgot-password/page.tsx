import type { Metadata } from "next"
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form"

export const metadata: Metadata = {
  title: "Reset Password — Echo",
  description: "Request a password recovery link for your Echo account.",
}

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />
}
