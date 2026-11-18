"use client"

import * as React from "react"
import { Camera, CheckCircle2, Layers, MessageSquare, ShieldCheck, User } from "lucide-react"

export interface ProfileUser {
  name: string
  email: string
  role: string
  title: string
  avatarUrl?: string
  boardsCount: number
  reviewsCount: number
  memberSince: string
}

interface ProfileIdentityCardProps {
  user: ProfileUser
  onAvatarUpload?: () => void
}

export function ProfileIdentityCard({ user, onAvatarUpload }: ProfileIdentityCardProps) {
  const initials = user.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className="bento p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-6 transition-all duration-200 hover:shadow-lift">
      {/* Left: Avatar + Details */}
      <div className="flex items-center gap-4 sm:gap-5 min-w-0">
        {/* Avatar with upload trigger */}
        <div className="relative group shrink-0">
          <div className="flex size-16 sm:size-20 items-center justify-center rounded-2xl bg-primary-soft text-xl sm:text-2xl font-black text-primary border border-border/80 shadow-2xs select-none">
            {user.avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={user.avatarUrl}
                alt={user.name}
                className="size-full rounded-2xl object-cover"
              />
            ) : (
              <span>{initials}</span>
            )}
          </div>

          <button
            type="button"
            onClick={onAvatarUpload}
            aria-label="Upload new profile picture"
            className="absolute -bottom-1 -right-1 flex size-7 items-center justify-center rounded-xl bg-ink text-ink-foreground shadow-card hover:scale-105 transition-transform cursor-pointer"
          >
            <Camera className="size-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* User Titles & Badges */}
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-foreground font-sans truncate">
              {user.name}
            </h2>
            <span className="inline-flex items-center gap-1 rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-semibold text-primary">
              <ShieldCheck className="size-3" aria-hidden="true" />
              {user.role}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground mt-1">
            <span className="truncate">{user.title}</span>
            <span>•</span>
            <span className="truncate font-mono">{user.email}</span>
            <span className="hidden sm:inline-flex items-center gap-1 text-s-done font-medium">
              <CheckCircle2 className="size-3" />
              Verified
            </span>
          </div>
        </div>
      </div>

      {/* Right: Personal Activity Stats */}
      <div className="flex items-center gap-3 pt-4 md:pt-0 border-t md:border-t-0 border-border/60">
        <div className="rounded-xl border border-border/80 bg-secondary/40 px-3 py-2 text-center">
          <div className="flex items-center justify-center gap-1 text-[11px] font-medium text-muted-foreground">
            <Layers className="size-3" aria-hidden="true" />
            <span>Boards</span>
          </div>
          <p className="mt-1 text-base font-bold text-foreground font-sans">
            {user.boardsCount}
          </p>
        </div>

        <div className="rounded-xl border border-border/80 bg-secondary/40 px-3 py-2 text-center">
          <div className="flex items-center justify-center gap-1 text-[11px] font-medium text-muted-foreground">
            <MessageSquare className="size-3" aria-hidden="true" />
            <span>Reviews</span>
          </div>
          <p className="mt-1 text-base font-bold text-foreground font-sans">
            {user.reviewsCount}
          </p>
        </div>

        <div className="rounded-xl border border-border/80 bg-secondary/40 px-3 py-2 text-center">
          <div className="flex items-center justify-center gap-1 text-[11px] font-medium text-muted-foreground">
            <User className="size-3" aria-hidden="true" />
            <span>Since</span>
          </div>
          <p className="mt-1 text-xs font-bold text-foreground font-sans">
            {user.memberSince}
          </p>
        </div>
      </div>
    </div>
  )
}
