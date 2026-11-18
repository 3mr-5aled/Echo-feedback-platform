import { SettingsShell } from "@/components/settings/settings-shell"

export const metadata = {
  title: "Workspace Settings | Echo",
  description: "Configure workspace, branding, categories, webhook notifications, and public board options.",
}

export default function SettingsPage() {
  return <SettingsShell />
}
