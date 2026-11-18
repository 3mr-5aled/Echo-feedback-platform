import type { Metadata } from "next"
import { ResetPasswordForm } from "@/components/auth/reset-password-form"

export const metadata: Metadata = {
  title: "Set New Password — Echo",
  description: "Set a new secure password for your Echo account.",
}

export default function ResetPasswordPage() {
  return <ResetPasswordForm />
}
