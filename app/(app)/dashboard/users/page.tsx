import { UsersShell } from "@/components/users/users-shell"

export const metadata = {
  title: "Team & Permissions | Echo",
  description: "Manage administrators, moderators, and team permissions across your feedback boards.",
}

export default function UsersPage() {
  return <UsersShell />
}
