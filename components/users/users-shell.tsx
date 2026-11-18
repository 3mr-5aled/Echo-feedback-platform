"use client"

import * as React from "react"
import { MoreVertical, Plus, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export type UserRole = "Admin" | "Moderator" | "Reviewer"

export interface TeamMember {
  id: string
  name: string
  email: string
  role: UserRole
  assignedBoards: string
  lastActive: string
  avatarUrl?: string
}

const INITIAL_MEMBERS: TeamMember[] = [
  {
    id: "usr-1",
    name: "Alex Morgan",
    email: "alex@echo.io",
    role: "Admin",
    assignedBoards: "All Boards",
    lastActive: "Active now",
  },
  {
    id: "usr-2",
    name: "Sarah Jenkins",
    email: "sarah@echo.io",
    role: "Moderator",
    assignedBoards: "Echo Web Platform",
    lastActive: "15m ago",
  },
  {
    id: "usr-3",
    name: "Marcus Chen",
    email: "marcus@echo.io",
    role: "Moderator",
    assignedBoards: "Echo Mobile (iOS & Android)",
    lastActive: "2h ago",
  },
  {
    id: "usr-4",
    name: "Elena Rostova",
    email: "elena@echo.io",
    role: "Reviewer",
    assignedBoards: "Developer API & Webhooks",
    lastActive: "1d ago",
  },
]

export function UsersShell() {
  const [members, setMembers] = React.useState<TeamMember[]>(INITIAL_MEMBERS)
  const [isInviteOpen, setIsInviteOpen] = React.useState(false)

  // Form
  const [name, setName] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [role, setRole] = React.useState<UserRole>("Moderator")
  const [assignedBoards, setAssignedBoards] = React.useState("All Boards")

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return

    const newMember: TeamMember = {
      id: `usr-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      role,
      assignedBoards,
      lastActive: "Invited (Pending)",
    }

    setMembers((prev) => [...prev, newMember])
    setName("")
    setEmail("")
    setIsInviteOpen(false)
  }

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in-50 duration-200">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground font-sans">
            Team & Users
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Internal administrators and moderators who manage and respond to feedback across boards.
          </p>
        </div>

        <Button
          type="button"
          onClick={() => setIsInviteOpen(true)}
          className="rounded-xl shadow-xs self-start sm:self-auto gap-1.5 cursor-pointer font-bold"
        >
          <Plus className="size-4" aria-hidden="true" />
          <span>Invite Member</span>
        </Button>
      </div>

      {/* Users Table */}
      <div className="bento overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-border bg-secondary/50 font-semibold text-muted-foreground uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-3.5">User</th>
                <th className="p-3.5">Role</th>
                <th className="p-3.5">Assigned Boards</th>
                <th className="p-3.5">Last Active</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-border/60">
              {members.map((member) => {
                const initials = member.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase()

                return (
                  <tr key={member.id} className="transition-colors hover:bg-secondary/40">
                    <td className="p-3.5 flex items-center gap-3">
                      <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary-soft text-xs font-bold text-primary">
                        {initials}
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">{member.name}</p>
                        <p className="text-[11px] text-muted-foreground">{member.email}</p>
                      </div>
                    </td>

                    <td className="p-3.5 whitespace-nowrap">
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                          member.role === "Admin"
                            ? "bg-primary-soft text-primary"
                            : member.role === "Moderator"
                            ? "bg-s-review-soft text-s-review"
                            : "bg-secondary text-muted-foreground"
                        )}
                      >
                        {member.role}
                      </span>
                    </td>

                    <td className="p-3.5 whitespace-nowrap text-foreground font-medium">
                      {member.assignedBoards}
                    </td>

                    <td className="p-3.5 whitespace-nowrap text-muted-foreground">
                      {member.lastActive}
                    </td>

                    <td className="p-3.5 text-right">
                      <button
                        type="button"
                        aria-label="User actions"
                        className="rounded-lg p-1 text-muted-foreground hover:bg-secondary hover:text-foreground cursor-pointer"
                      >
                        <MoreVertical className="size-4" />
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invite Member Modal */}
      {isInviteOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <div
            className="fixed inset-0 bg-background/80 backdrop-blur-xs transition-opacity animate-in fade-in-0 duration-200"
            onClick={() => setIsInviteOpen(false)}
            aria-hidden="true"
          />

          <div className="relative w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-lift animate-in fade-in-0 zoom-in-95 duration-200 z-10">
            <div className="flex items-center justify-between pb-3 border-b border-border/60">
              <h3 className="text-base font-bold text-foreground">Invite Team Member</h3>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setIsInviteOpen(false)}
                className="size-8"
              >
                <X className="size-4" />
              </Button>
            </div>

            <form onSubmit={handleInvite} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Jordan Hayes"
                  className="w-full rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jordan@echo.io"
                  className="w-full rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">
                    Role
                  </label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as UserRole)}
                    className="w-full rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none"
                  >
                    <option value="Admin">Admin</option>
                    <option value="Moderator">Moderator</option>
                    <option value="Reviewer">Reviewer</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">
                    Board Assignment
                  </label>
                  <select
                    value={assignedBoards}
                    onChange={(e) => setAssignedBoards(e.target.value)}
                    className="w-full rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none"
                  >
                    <option value="All Boards">All Boards</option>
                    <option value="Echo Web Platform">Echo Web</option>
                    <option value="Echo Mobile">Echo Mobile</option>
                    <option value="Developer API">Developer API</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-border/60">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setIsInviteOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" size="sm" disabled={!name.trim() || !email.trim()}>
                  Send Invitation
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
