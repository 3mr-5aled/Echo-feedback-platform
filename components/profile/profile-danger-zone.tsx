"use client"

import * as React from "react"
import { AlertTriangle, Trash2, UserX, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ProfileDangerZone() {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = React.useState(false)
  const [confirmInput, setConfirmInput] = React.useState("")

  const handleDelete = (e: React.FormEvent) => {
    e.preventDefault()
    if (confirmInput !== "DELETE") return
    alert("Account deletion scheduled. You will be signed out.")
    setIsDeleteModalOpen(false)
  }

  return (
    <div className="rounded-2xl border border-destructive/20 bg-destructive/5 p-6 space-y-6 transition-all duration-200">
      <div className="flex items-center gap-2.5 border-b border-destructive/15 pb-4">
        <div className="flex size-9 items-center justify-center rounded-xl bg-destructive/15 text-destructive">
          <AlertTriangle className="size-4" aria-hidden="true" />
        </div>
        <div>
          <h3 className="text-base font-bold text-destructive font-sans">
            Danger Zone
          </h3>
          <p className="text-xs text-muted-foreground">
            Irreversible actions regarding your account ownership and data.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Transfer Ownership */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 rounded-xl border border-border bg-card">
          <div>
            <p className="text-sm font-bold text-foreground">Transfer Workspace Ownership</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Assign primary billing and organization ownership to another team administrator.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="rounded-xl font-semibold cursor-pointer shrink-0 self-start sm:self-auto"
          >
            <UserX className="size-3.5 mr-1" />
            Transfer
          </Button>
        </div>

        {/* Delete Account */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 rounded-xl border border-destructive/20 bg-card">
          <div>
            <p className="text-sm font-bold text-destructive">Delete Personal Account</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Permanently delete your profile and revoke access from all managed boards.
            </p>
          </div>
          <Button
            type="button"
            variant="destructive"
            size="sm"
            onClick={() => setIsDeleteModalOpen(true)}
            className="rounded-xl font-semibold cursor-pointer shrink-0 self-start sm:self-auto"
          >
            <Trash2 className="size-3.5 mr-1" />
            Delete Account
          </Button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <div
            className="fixed inset-0 bg-background/80 backdrop-blur-xs transition-opacity animate-in fade-in-0 duration-200"
            onClick={() => setIsDeleteModalOpen(false)}
            aria-hidden="true"
          />

          <div className="relative w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-lift animate-in fade-in-0 zoom-in-95 duration-200 z-10">
            <div className="flex items-center justify-between pb-3 border-b border-border/60">
              <div className="flex items-center gap-2 text-destructive">
                <AlertTriangle className="size-4.5" />
                <h3 className="text-base font-bold">Confirm Account Deletion</h3>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setIsDeleteModalOpen(false)}
                className="size-8"
              >
                <X className="size-4" />
              </Button>
            </div>

            <p className="mt-3 text-xs text-muted-foreground leading-relaxed">
              This will permanently delete your account, session tokens, and admin privileges across all 3 feedback boards. This action cannot be undone.
            </p>

            <form onSubmit={handleDelete} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-foreground mb-1.5">
                  Type <span className="font-mono font-bold text-destructive">DELETE</span> to confirm
                </label>
                <input
                  type="text"
                  required
                  value={confirmInput}
                  onChange={(e) => setConfirmInput(e.target.value)}
                  placeholder="DELETE"
                  className="w-full rounded-xl border border-destructive/40 bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-destructive font-mono"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-border/60">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setIsDeleteModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="destructive"
                  size="sm"
                  disabled={confirmInput !== "DELETE"}
                >
                  Permanently Delete
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
