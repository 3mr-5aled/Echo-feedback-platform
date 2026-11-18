"use client"

import * as React from "react"
import {
  Bell,
  Globe,
  Layers,
  Palette,
  Shield,
  Tag,
  Check,
  Plus,
  Trash2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export type SettingsTabId =
  | "workspace"
  | "branding"
  | "categories"
  | "notifications"
  | "team"
  | "public"

interface TabConfig {
  id: SettingsTabId
  label: string
  icon: React.ComponentType<{ className?: string }>
}

const SETTINGS_TABS: TabConfig[] = [
  { id: "workspace", label: "Workspace", icon: Layers },
  { id: "branding", label: "Branding", icon: Palette },
  { id: "categories", label: "Categories & Status", icon: Tag },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "team", label: "Team & Permissions", icon: Shield },
  { id: "public", label: "Public Board", icon: Globe },
]

export function SettingsShell() {
  const [activeTab, setActiveTab] = React.useState<SettingsTabId>("workspace")
  const [savedToast, setSavedToast] = React.useState(false)

  // Workspace Settings State
  const [workspaceName, setWorkspaceName] = React.useState("Acme Corporation")
  const [workspaceSlug, setWorkspaceSlug] = React.useState("acme")
  const [timezone, setTimezone] = React.useState("UTC (GMT+0:00)")

  // Branding State
  const [brandColor, setBrandColor] = React.useState("#2563eb")
  const [cnameDomain, setCnameDomain] = React.useState("feedback.acme.com")

  // Notifications State
  const [emailDigest, setEmailDigest] = React.useState(true)
  const [slackWebhook, setSlackWebhook] = React.useState("https://hooks.slack.com/services/T00/B00/XXXX")

  // Public Board Options
  const [allowPublicSubmissions, setAllowPublicSubmissions] = React.useState(true)
  const [allowAnonymousVotes, setAllowAnonymousVotes] = React.useState(true)
  const [requireEmailForFeedback, setRequireEmailForFeedback] = React.useState(false)

  // Categories list state
  const [categories, setCategories] = React.useState([
    { id: "1", name: "UI/UX", color: "blue" },
    { id: "2", name: "Integrations", color: "amber" },
    { id: "3", name: "Performance", color: "emerald" },
    { id: "4", name: "Bug", color: "red" },
  ])
  const [newCategoryName, setNewCategoryName] = React.useState("")

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    setSavedToast(true)
    setTimeout(() => setSavedToast(false), 2500)
  }

  const handleAddCategory = () => {
    if (!newCategoryName.trim()) return
    setCategories((prev) => [
      ...prev,
      { id: String(Date.now()), name: newCategoryName.trim(), color: "blue" },
    ])
    setNewCategoryName("")
  }

  const handleDeleteCategory = (id: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== id))
  }

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in-50 duration-200">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground font-sans">
          Workspace Settings
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Configure branding, categories, webhook integrations, and public board visibility.
        </p>
      </div>

      {/* Main Layout: Tabs on the Left (or Top on mobile), Form on the Right */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Navigation Sidebar Tabs */}
        <div className="md:col-span-1">
          <nav className="bento p-2 flex md:flex-col gap-1 overflow-x-auto">
            {SETTINGS_TABS.map((tab) => {
              const Icon = tab.icon
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors text-left cursor-pointer whitespace-nowrap",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-2xs"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  )}
                >
                  <Icon className="size-4 shrink-0" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </nav>
        </div>

        {/* Tab Content Panel */}
        <div className="md:col-span-3">
          <form onSubmit={handleSave} className="bento p-6 space-y-6">
            {/* 1. Workspace Tab */}
            {activeTab === "workspace" && (
              <div className="space-y-4">
                <div>
                  <h2 className="text-base font-bold text-foreground">General Workspace</h2>
                  <p className="text-xs text-muted-foreground">Manage workspace name and global attributes.</p>
                </div>

                <div className="space-y-3 pt-2">
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1">
                      Organization / Workspace Name
                    </label>
                    <input
                      type="text"
                      value={workspaceName}
                      onChange={(e) => setWorkspaceName(e.target.value)}
                      className="w-full max-w-md rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1">
                      Workspace Slug
                    </label>
                    <div className="flex items-center max-w-md rounded-xl border border-input bg-background overflow-hidden">
                      <span className="bg-secondary/60 px-3 py-2 text-xs text-muted-foreground border-r border-border/50 select-none">
                        echo.io/
                      </span>
                      <input
                        type="text"
                        value={workspaceSlug}
                        onChange={(e) => setWorkspaceSlug(e.target.value)}
                        className="flex-1 bg-transparent px-3 py-2 text-xs text-foreground focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1">
                      Timezone
                    </label>
                    <select
                      value={timezone}
                      onChange={(e) => setTimezone(e.target.value)}
                      className="w-full max-w-md rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none"
                    >
                      <option>UTC (GMT+0:00)</option>
                      <option>Eastern Time (US & Canada) (GMT-5:00)</option>
                      <option>Pacific Time (US & Canada) (GMT-8:00)</option>
                      <option>Central European Time (GMT+1:00)</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* 2. Branding Tab */}
            {activeTab === "branding" && (
              <div className="space-y-4">
                <div>
                  <h2 className="text-base font-bold text-foreground">Branding & White-label</h2>
                  <p className="text-xs text-muted-foreground">Customize colors and custom domain.</p>
                </div>

                <div className="space-y-3 pt-2">
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1">
                      Brand Accent Color
                    </label>
                    <div className="flex items-center gap-3">
                      <input
                        type="color"
                        value={brandColor}
                        onChange={(e) => setBrandColor(e.target.value)}
                        className="size-9 rounded-lg border border-border cursor-pointer bg-transparent"
                      />
                      <input
                        type="text"
                        value={brandColor}
                        onChange={(e) => setBrandColor(e.target.value)}
                        className="w-32 rounded-xl border border-input bg-background px-3 py-2 text-xs font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1">
                      Custom Domain (CNAME)
                    </label>
                    <input
                      type="text"
                      value={cnameDomain}
                      onChange={(e) => setCnameDomain(e.target.value)}
                      placeholder="feedback.yourcompany.com"
                      className="w-full max-w-md rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                    <p className="text-[11px] text-muted-foreground mt-1">
                      Point a CNAME record to <code className="bg-secondary px-1 py-0.5 rounded">cname.echo.io</code>
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* 3. Categories Tab */}
            {activeTab === "categories" && (
              <div className="space-y-4">
                <div>
                  <h2 className="text-base font-bold text-foreground">Feedback Categories</h2>
                  <p className="text-xs text-muted-foreground">Define categories for tagging and routing submissions.</p>
                </div>

                <div className="space-y-2 pt-2 max-w-md">
                  {categories.map((cat) => (
                    <div
                      key={cat.id}
                      className="flex items-center justify-between rounded-xl border border-border/80 bg-secondary/30 p-2.5 text-xs"
                    >
                      <span className="font-semibold text-foreground">{cat.name}</span>
                      <button
                        type="button"
                        onClick={() => handleDeleteCategory(cat.id)}
                        className="text-muted-foreground hover:text-destructive p-1"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  ))}

                  <div className="flex items-center gap-2 pt-2">
                    <input
                      type="text"
                      value={newCategoryName}
                      onChange={(e) => setNewCategoryName(e.target.value)}
                      placeholder="New category name..."
                      className="flex-1 rounded-xl border border-input bg-background px-3 py-2 text-xs"
                    />
                    <Button
                      type="button"
                      size="sm"
                      onClick={handleAddCategory}
                      disabled={!newCategoryName.trim()}
                      className="rounded-xl"
                    >
                      <Plus className="size-3.5 mr-1" />
                      Add
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* 4. Notifications Tab */}
            {activeTab === "notifications" && (
              <div className="space-y-4">
                <div>
                  <h2 className="text-base font-bold text-foreground">Notifications & Webhooks</h2>
                  <p className="text-xs text-muted-foreground">Configure where alerts and feedback summaries get dispatched.</p>
                </div>

                <div className="space-y-3 pt-2 max-w-md">
                  <div className="flex items-center justify-between rounded-xl border border-border/60 bg-secondary/30 p-3">
                    <div>
                      <p className="text-xs font-semibold text-foreground">Weekly Email Digest</p>
                      <p className="text-[11px] text-muted-foreground">Receive weekly overview of new upvotes and feedback.</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={emailDigest}
                      onChange={(e) => setEmailDigest(e.target.checked)}
                      className="size-4 rounded border-input"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1">
                      Slack Webhook URL
                    </label>
                    <input
                      type="url"
                      value={slackWebhook}
                      onChange={(e) => setSlackWebhook(e.target.value)}
                      className="w-full rounded-xl border border-input bg-background px-3 py-2 text-xs font-mono"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* 5. Team Tab */}
            {activeTab === "team" && (
              <div className="space-y-4">
                <div>
                  <h2 className="text-base font-bold text-foreground">Team Roles & Access</h2>
                  <p className="text-xs text-muted-foreground">Overview of team permissions across feedback boards.</p>
                </div>

                <div className="space-y-2 pt-2 text-xs max-w-md">
                  <div className="rounded-xl border border-border bg-card p-3">
                    <p className="font-bold text-foreground">Administrator</p>
                    <p className="text-muted-foreground text-[11px]">Full access to board settings, billing, deletion, and roadmaps.</p>
                  </div>
                  <div className="rounded-xl border border-border bg-card p-3">
                    <p className="font-bold text-foreground">Moderator</p>
                    <p className="text-muted-foreground text-[11px]">Can change status, edit feedback responses, and manage comments.</p>
                  </div>
                  <div className="rounded-xl border border-border bg-card p-3">
                    <p className="font-bold text-foreground">Reviewer</p>
                    <p className="text-muted-foreground text-[11px]">Can view submissions and leave internal notes.</p>
                  </div>
                </div>
              </div>
            )}

            {/* 6. Public Board Tab */}
            {activeTab === "public" && (
              <div className="space-y-4">
                <div>
                  <h2 className="text-base font-bold text-foreground">Public Board Settings</h2>
                  <p className="text-xs text-muted-foreground">Control submission rules and voter anonymity.</p>
                </div>

                <div className="space-y-3 pt-2 max-w-md">
                  <div className="flex items-center justify-between rounded-xl border border-border/60 bg-secondary/30 p-3">
                    <div>
                      <p className="text-xs font-semibold text-foreground">Allow Public Submissions</p>
                      <p className="text-[11px] text-muted-foreground">Customers can submit new feedback ideas.</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={allowPublicSubmissions}
                      onChange={(e) => setAllowPublicSubmissions(e.target.checked)}
                      className="size-4 rounded border-input"
                    />
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-border/60 bg-secondary/30 p-3">
                    <div>
                      <p className="text-xs font-semibold text-foreground">Allow Anonymous Upvotes</p>
                      <p className="text-[11px] text-muted-foreground">Users can vote without creating an account.</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={allowAnonymousVotes}
                      onChange={(e) => setAllowAnonymousVotes(e.target.checked)}
                      className="size-4 rounded border-input"
                    />
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-border/60 bg-secondary/30 p-3">
                    <div>
                      <p className="text-xs font-semibold text-foreground">Require Email for Submissions</p>
                      <p className="text-[11px] text-muted-foreground">Send status update notifications to author.</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={requireEmailForFeedback}
                      onChange={(e) => setRequireEmailForFeedback(e.target.checked)}
                      className="size-4 rounded border-input"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Save Button */}
            <div className="flex items-center justify-between pt-4 border-t border-border/60">
              <span className="text-xs text-muted-foreground">
                Changes apply across your workspace immediately.
              </span>
              <Button type="submit" size="sm" className="rounded-xl shadow-xs">
                Save Changes
              </Button>
            </div>
          </form>
        </div>
      </div>

      {/* Save Success Toast */}
      {savedToast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl border border-border bg-ink px-4 py-2.5 text-xs font-semibold text-ink-foreground shadow-lift animate-in fade-in slide-in-from-bottom-3 duration-200">
          <Check className="size-4 text-s-done shrink-0" aria-hidden="true" />
          <span>Settings saved successfully!</span>
        </div>
      )}
    </div>
  )
}
