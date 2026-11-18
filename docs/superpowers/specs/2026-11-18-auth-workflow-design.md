# Authentication Workflow UI Design Specification

- **Date**: 2026-11-18
- **Status**: Proposed
- **Scope**: Complete UI for `/login`, `/signup`, `/forgot-password`, `/reset-password`, split-screen `app/(auth)/layout.tsx`, and supporting input/auth primitives.

---

## 1. Overview & Goals
Echo requires a modern, secure, and approachable authentication workflow. The interface combines **Flat Design** with **Bento-inspired elements** matching [`AGENTS.md`](file:///d:/02-Projects/01-Development/01-Active/echo-feedback-platform/AGENTS.md) and [`docs/DESIGN_SYSTEM.md`](file:///d:/02-Projects/01-Development/01-Active/echo-feedback-platform/docs/DESIGN_SYSTEM.md).

### Key Objectives
1. **Split-Screen Bento Showcase**: A responsive desktop split layout. The active form is placed on the left side, while the right side presents an anchoring brand showcase displaying customer quotes, live metrics, and visual roadmaps.
2. **Unified 4-Page Workflow**:
   - **Sign In (`/login`)**: Email/Password, Remember Me, Forgot Password link, Google & GitHub OAuth buttons, Sign Up navigation.
   - **Sign Up (`/signup`)**: Name, Email, Password with real-time strength meter, Terms & Privacy consent, Google & GitHub OAuth, Sign In navigation.
   - **Forgot Password (`/forgot-password`)**: Email input, instructions, Send Reset Link button, back-to-login link, and interactive simulated success screen ("Check your email").
   - **Reset Password (`/reset-password`)**: New Password + Confirm Password with live match check, strength indicator, Submit button, and simulated completion state redirecting to `/login`.
3. **Interactive UI Primitives**: Password visibility toggles (eye icon), real-time strength calculations, simulated loading spinners, and error message styling.
4. **Theme & Accessibility**: Strict OKLCH semantic tokens, `ThemeToggle` accessibility in the auth layout header, and WCAG AA contrast compliance.

---

## 2. Architecture & File Structure

```
components/
├── ui/
│   ├── input.tsx                   # Accessible flat input primitive
│   └── label.tsx                   # Form label primitive
└── auth/
    ├── auth-side-panel.tsx          # Right-side brand & testimonial showcase
    ├── password-input.tsx           # Password field with show/hide and strength meter
    ├── social-auth-buttons.tsx      # Google & GitHub OAuth buttons
    ├── login-form.tsx               # Dedicated login form component
    ├── signup-form.tsx              # Dedicated registration form component
    ├── forgot-password-form.tsx     # Forgot password form & success view
    └── reset-password-form.tsx      # Reset password form & success view

app/
└── (auth)/
    ├── layout.tsx                   # Split-screen layout + Header (Logo, Home link, ThemeToggle)
    ├── login/page.tsx               # Renders LoginForm
    ├── signup/page.tsx              # Renders SignupForm
    ├── forgot-password/page.tsx     # Renders ForgotPasswordForm
    └── reset-password/page.tsx      # Renders ResetPasswordForm
```

---

## 3. Screen & Interaction Specifications

### 3.1. Auth Shell (`app/(auth)/layout.tsx`)
- **Desktop (md & lg)**: 50/50 two-column layout.
  - **Left column**: Full-height scrollable container. Hosts top navigation bar (Echo `Logo`, "Back to home", `ThemeToggle`) and centers the active form card.
  - **Right column**: Sticky full-height brand panel (`AuthSidePanel`) featuring an anchoring background, subtle ambient gradient glow, quote from a fast-growing product team, and live roadmap status previews.
- **Mobile (< 768px)**: Single column with top navigation and centered bento form card.

### 3.2. Sign In (`/login`)
- **Header**: "Welcome back" title + "Sign in to manage your feedback and roadmaps."
- **Social OAuth**: 1-click Google and GitHub buttons.
- **Divider**: "Or continue with email".
- **Fields**:
  - Email (`type="email"`, placeholder `name@company.com`)
  - Password (`type="password"` with show/hide toggle)
- **Actions**:
  - "Remember me" checkbox
  - "Forgot password?" link to `/forgot-password`
  - Primary Submit button: "Sign In" with interactive simulated loading state
- **Footer**: "Don't have an account? Sign up" link to `/signup`.

### 3.3. Sign Up (`/signup`)
- **Header**: "Create your Echo account" title + "Start collecting feedback and building roadmaps in minutes."
- **Social OAuth**: 1-click Google and GitHub buttons.
- **Fields**:
  - Full Name (`type="text"`, placeholder `Jane Doe`)
  - Work Email (`type="email"`, placeholder `jane@company.com`)
  - Password (`type="password"` with show/hide toggle + dynamic strength meter)
- **Consent**: Checkbox for Terms of Service & Privacy Policy.
- **Actions**:
  - Primary Submit button: "Create Account"
- **Footer**: "Already have an account? Sign in" link to `/login`.

### 3.4. Forgot Password (`/forgot-password`)
- **Header**: "Reset your password" title + "Enter the email associated with your account and we'll send a recovery link."
- **Form State**:
  - Email input + "Send Recovery Link" button.
- **Success State (Interactive Simulated)**:
  - Mail check icon, "Check your email", description with entered email address, "Resend email" button, and "Back to sign in" link.

### 3.5. Reset Password (`/reset-password`)
- **Header**: "Set new password" title + "Must be at least 8 characters with numbers and symbols."
- **Fields**:
  - New Password (with strength indicator)
  - Confirm Password (with real-time match validation)
- **Actions**:
  - "Reset Password" button.
- **Success State**:
  - Check circle icon, "Password updated successfully", and "Sign In to your account" direct button.

---

## 4. UI Primitives & Design Tokens

1. **Inputs (`components/ui/input.tsx`)**:
   - `border border-input bg-card text-foreground rounded-xl px-3.5 py-2.5 text-sm`
   - Focus: `focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-primary`
   - Disabled & Error states with accessible `aria-invalid`.
2. **Password Strength Meter**:
   - 4-segment visual bar:
     - 1 segment: Weak (Red / `bg-destructive`)
     - 2 segments: Fair (Warm Amber / `bg-s-review`)
     - 3 segments: Good (Indigo / `bg-s-planned`)
     - 4 segments: Strong (Emerald / `bg-s-done`)
3. **Tokens**:
   - Surfaces: `bg-background`, `bg-card`, `bg-secondary`
   - Borders: `border-border`, `border-input`
   - Primary: `bg-primary`, `text-primary-foreground`, `ring-ring`

---

## 5. Verification Plan
- **TypeScript**: `npx tsc --noEmit` must pass with 0 errors.
- **Next.js Production Build**: `npm run build` static generation for `/login`, `/signup`, `/forgot-password`, `/reset-password` must succeed.
- **Interactive States**:
  - Test eye toggle in password fields.
  - Test password strength meter progression on `/signup`.
  - Test simulated submission on `/forgot-password` leading to the "Check your email" confirmation screen.
  - Test theme switching in auth layout with `ThemeToggle`.
