"use client"

import * as React from "react"
import { ProfileIdentityCard, ProfileUser } from "@/components/profile/profile-identity-card"
import { ProfileInfoForm } from "@/components/profile/profile-info-form"
import { ProfileSecurityCard } from "@/components/profile/profile-security-card"
import { ProfileNotificationsCard } from "@/components/profile/profile-notifications-card"
import { ProfileSessionsCard } from "@/components/profile/profile-sessions-card"
import { ProfileDangerZone } from "@/components/profile/profile-danger-zone"

const CURRENT_USER: ProfileUser = {
  name: "Alex Morgan",
  email: "alex@echo.io",
  role: "Workspace Owner",
  title: "Product Lead & Co-Founder",
  boardsCount: 3,
  reviewsCount: 94,
  memberSince: "October 2026",
}

export function ProfileShell() {
  const [user, setUser] = React.useState<ProfileUser>(CURRENT_USER)

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in-50 duration-200">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground font-sans">
          Profile Settings
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Manage your personal identity, credentials, notification channels, and active sessions.
        </p>
      </div>

      {/* Profile Identity Card */}
      <ProfileIdentityCard user={user} />

      {/* Personal Info Form */}
      <ProfileInfoForm
        initialData={{
          firstName: "Alex",
          lastName: "Morgan",
          displayName: user.name,
          email: user.email,
          title: user.title,
          bio: "Building delightful feedback loops and customer-driven product roadmaps at Echo.",
        }}
        onSave={(data) => {
          setUser((prev) => ({
            ...prev,
            name: data.displayName || `${data.firstName} ${data.lastName}`,
            email: data.email,
            title: data.title,
          }))
        }}
      />

      {/* Security & Authentication Card */}
      <ProfileSecurityCard />

      {/* Notification Preferences */}
      <ProfileNotificationsCard />

      {/* Active Login Sessions */}
      <ProfileSessionsCard />

      {/* Danger Zone */}
      <ProfileDangerZone />
    </div>
  )
}
