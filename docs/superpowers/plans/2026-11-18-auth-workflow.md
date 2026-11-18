# Authentication Workflow Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the complete UI for the Echo authentication workflow across 4 routes (`/login`, `/signup`, `/forgot-password`, `/reset-password`) featuring a responsive split-screen Bento layout, accessible form controls, password strength estimation, and interactive simulated feedback states.

**Architecture:** A responsive two-column auth shell in `app/(auth)/layout.tsx` that hosts the active form on the left and a rich brand showcase panel on the right. Dedicated client form components manage local UI interactions (show/hide password, live strength meter, simulated loading spinners, and success confirmation views) while adhering strictly to OKLCH design tokens.

**Tech Stack:** Next.js 16 (App Router), React 19, Tailwind CSS v4, Lucide React icons, shadcn/ui design tokens.

**Spec:** [`docs/superpowers/specs/2026-11-18-auth-workflow-design.md`](file:///d:/02-Projects/01-Development/01-Active/echo-feedback-platform/docs/superpowers/specs/2026-11-18-auth-workflow-design.md)

## Global Constraints

- Surfaces and text MUST use OKLCH semantic tokens (`bg-background`, `bg-card`, `border-border`, `border-input`, `bg-primary`, `text-primary-foreground`, `ring-ring`).
- Rounded corners MUST use `rounded-xl` for form controls and `.bento` / `rounded-2xl` for container cards.
- Interactive buttons and inputs MUST maintain accessible focus rings (`focus-visible:ring-2 focus-visible:ring-ring`).
- Default to Server Components; only form components managing state (`useState`) are marked with `"use client"`.

## Review Focus

1. Password visibility toggle must toggle input `type="text"` and `type="password"` without losing focus or input value.
2. Password strength meter on `/signup` and `/reset-password` must dynamically calculate score across length, numbers, and symbols without crashing on empty strings.
3. Forgot Password page must transition seamlessly between input mode and "Check your email" success mode upon simulated submission.
4. Reset Password confirmation must validate that Confirm Password matches New Password and display an error indicator if they differ.
5. Desktop split-screen layout must collapse cleanly on mobile viewports (< 768px) with no horizontal scrollbars.

---

### Task 1: Form Primitives (`Input`, `Label`)

**Files:**
- Create: `components/ui/input.tsx`
- Create: `components/ui/label.tsx`

**Interfaces:**
- Produces: `Input` component (`React.InputHTMLAttributes<HTMLInputElement> & { error?: boolean }`)
- Produces: `Label` component (`React.LabelHTMLAttributes<HTMLLabelElement>`)

- [ ] **Step 1: Create `components/ui/label.tsx`**
  Implement accessible label primitive with `text-xs font-semibold text-foreground tracking-tight`.

- [ ] **Step 2: Create `components/ui/input.tsx`**
  Implement flat input with `border-input bg-card rounded-xl px-3.5 py-2.5 text-sm`, focus ring, disabled state, and error styling when `error={true}`.

- [ ] **Step 3: Run TypeScript verification**
  Run: `npx tsc --noEmit`
  Expected: PASS

---

### Task 2: Auth Shared Components (`PasswordInput`, `SocialAuthButtons`, `AuthSidePanel`)

**Files:**
- Create: `components/auth/password-input.tsx`
- Create: `components/auth/social-auth-buttons.tsx`
- Create: `components/auth/auth-side-panel.tsx`

**Interfaces:**
- Consumes: `Input` from `components/ui/input.tsx`, `Button` from `components/ui/button.tsx`
- Produces: `PasswordInput` with eye toggle and optional `showStrength` meter
- Produces: `SocialAuthButtons` with Google and GitHub triggers
- Produces: `AuthSidePanel` desktop brand showcase

- [ ] **Step 1: Create `components/auth/password-input.tsx`**
  Implement client component with show/hide password toggle button (`Eye`/`EyeOff`) and dynamic 4-bar strength indicator (Weak, Fair, Good, Strong) based on regex checks.

- [ ] **Step 2: Create `components/auth/social-auth-buttons.tsx`**
  Implement branded Google (SVG) and GitHub (Lucide) buttons styled with `variant="outline"` and `rounded-xl`.

- [ ] **Step 3: Create `components/auth/auth-side-panel.tsx`**
  Implement brand showcase bento with subtle radial glow, customer testimonial from a product lead, social trust stats ("2,400+ teams", "4.9/5 rating"), and a mini roadmap status card.

- [ ] **Step 4: Run TypeScript verification**
  Run: `npx tsc --noEmit`
  Expected: PASS

---

### Task 3: Auth Shell Layout (`app/(auth)/layout.tsx`)

**Files:**
- Modify: `app/(auth)/layout.tsx`

**Interfaces:**
- Consumes: `Logo` from `components/ui/logo.tsx`, `ThemeToggle` from `components/common/theme-toggle.tsx`, `AuthSidePanel` from `components/auth/auth-side-panel.tsx`

- [ ] **Step 1: Update `app/(auth)/layout.tsx`**
  Build 50/50 responsive split grid.
  - Left pane: Top navigation bar with `Logo`, "Back to website" link (`ArrowLeft`), and `ThemeToggle`. Centered main viewport for auth pages.
  - Right pane: Sticky desktop container rendering `<AuthSidePanel />`.

- [ ] **Step 2: Run TypeScript verification**
  Run: `npx tsc --noEmit`
  Expected: PASS

---

### Task 4: Sign In Page & Form (`/login`)

**Files:**
- Create: `components/auth/login-form.tsx`
- Modify: `app/(auth)/login/page.tsx`

**Interfaces:**
- Consumes: `Input`, `Label`, `Button`, `PasswordInput`, `SocialAuthButtons`

- [ ] **Step 1: Implement `components/auth/login-form.tsx`**
  Build interactive login card with:
  - Header: "Welcome back" & subtitle
  - `<SocialAuthButtons />`
  - Email input + `<PasswordInput />`
  - Remember me checkbox + "Forgot password?" link (`/forgot-password`)
  - Primary button with simulated loading spinner (`Loader2`)
  - Footer link to `/signup`

- [ ] **Step 2: Update `app/(auth)/login/page.tsx`**
  Render `<LoginForm />` inside page.

- [ ] **Step 3: Run TypeScript verification**
  Run: `npx tsc --noEmit`
  Expected: PASS

---

### Task 5: Sign Up Page & Form (`/signup`)

**Files:**
- Create: `components/auth/signup-form.tsx`
- Modify: `app/(auth)/signup/page.tsx`

**Interfaces:**
- Consumes: `Input`, `Label`, `Button`, `PasswordInput`, `SocialAuthButtons`

- [ ] **Step 1: Implement `components/auth/signup-form.tsx`**
  Build registration card with:
  - Header: "Create your Echo account" & subtitle
  - `<SocialAuthButtons />`
  - Full Name input
  - Work Email input
  - `<PasswordInput showStrength={true} />`
  - Terms of Service & Privacy consent checkbox
  - Primary "Create Account" button with simulated loading
  - Footer link to `/login`

- [ ] **Step 2: Update `app/(auth)/signup/page.tsx`**
  Render `<SignupForm />` inside page.

- [ ] **Step 3: Run TypeScript verification**
  Run: `npx tsc --noEmit`
  Expected: PASS

---

### Task 6: Forgot Password Page & Form (`/forgot-password`)

**Files:**
- Create: `components/auth/forgot-password-form.tsx`
- Create: `app/(auth)/forgot-password/page.tsx`

**Interfaces:**
- Consumes: `Input`, `Label`, `Button`

- [ ] **Step 1: Implement `components/auth/forgot-password-form.tsx`**
  Build client form managing `submitted` state:
  - Initial state: Email input + "Send Recovery Link" button + "Back to sign in" link.
  - Success state (on simulated submit): Green check icon, "Check your email", description with user email, "Resend link" button, and "Return to sign in" button.

- [ ] **Step 2: Create `app/(auth)/forgot-password/page.tsx`**
  Render `<ForgotPasswordForm />` inside page.

- [ ] **Step 3: Run TypeScript verification**
  Run: `npx tsc --noEmit`
  Expected: PASS

---

### Task 7: Reset Password Page & Form (`/reset-password`)

**Files:**
- Create: `components/auth/reset-password-form.tsx`
- Create: `app/(auth)/reset-password/page.tsx`

**Interfaces:**
- Consumes: `Input`, `Label`, `Button`, `PasswordInput`

- [ ] **Step 1: Implement `components/auth/reset-password-form.tsx`**
  Build client form with:
  - New Password (`<PasswordInput showStrength={true} />`)
  - Confirm Password input with real-time match check
  - Mismatch validation warning if passwords differ
  - Success confirmation state on simulated submission with "Sign In to your account" link leading to `/login`.

- [ ] **Step 2: Create `app/(auth)/reset-password/page.tsx`**
  Render `<ResetPasswordForm />` inside page.

- [ ] **Step 3: Run TypeScript verification**
  Run: `npx tsc --noEmit`
  Expected: PASS

---

### Task 8: Full Workflow Verification & Build

- [ ] **Step 1: Run project-wide TypeScript check**
  Run: `npx tsc --noEmit`
  Expected: 0 errors

- [ ] **Step 2: Run Next.js production build**
  Run: `npm run build`
  Expected: Clean compilation and static generation of `/login`, `/signup`, `/forgot-password`, and `/reset-password`.

- [ ] **Step 3: Visual inspection in browser**
  Inspect routes `/login`, `/signup`, `/forgot-password`, and `/reset-password` via browser to confirm split layout, responsive collapsing, and theme consistency.
