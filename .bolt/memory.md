# Project memory

## Product intent & audience

- SaaS-style "Portfolio Generator" web app: users create, customize, preview, and publish professional portfolio sites with a shareable public URL.
- Target users: students, developers, designers, freelancers, job seekers — no coding required.
- 10 pages planned: landing, login, register, dashboard, portfolio form/editor, template gallery, live preview, published portfolio (`/p/:slug`), profile/settings.
- Core features: 5 distinct templates (Minimal Professional, Developer, Creative, Dark Premium, Student), theme/font customization, section reorder/add/remove, publish/unpublish, share, QR code, PDF export (print-optimized), portfolio completeness checker, AI writing assistance (editable suggestions only — never fabricate qualifications).
- Build iteratively phase-by-phase; MVP first, AI features later. Every button/form functional; no dummy data as final solution.

## Brand personality & voice

- Professional SaaS product feel, not a student project; minimal, elegant, trustworthy.
- Helpful, engineering-senior tone in explanations (purpose of files, setup steps).

## Visual design & UX direction

- Minimal/elegant UI; consistent spacing and professional typography; modern cards and dashboard layouts.
- Smooth but restrained transitions; avoid gradients, excessive animation, clutter.
- Responsive across mobile/tablet/desktop; accessible colors, readable text.
- Dashboard pattern: welcome message, "Create New Portfolio" CTA, portfolio cards with publish status, edit links, profile settings.
- Editor pattern: sectioned form with split-screen live preview; responsive preview toggle.

## Decisions, constraints & rationale

- Stack: Vite + React + Tailwind + React Router + lucide-react; `@/` alias for imports (per `.bolt/prompt`).
- Backend swapped from user's requested Mongo/Express/Cloudinary to **Supabase** (Postgres, Supabase Auth, Storage, edge functions) — no separate server hostable in this environment; user confirmation pending.
- Data model: `portfolios` table (personal info, education, skills, projects, experience, certifications, social links, template, theme, publish status, public slug); templates as code; RLS for per-user authorization; Storage for profile photos (replaces Cloudinary).
- AI features: proposed deterministic, no-key assistance (restructure/phrase user's own input, completeness check, template recommendation) with optional provider key later — user confirmation pending.
- Route structure `/p/:slug` for public portfolios; publishing includes share + QR + PDF download.
- Work plan agreed: setup/schema → landing → auth/dashboard → editor → templates → publish/share → AI → polish.

## Open questions & assumptions

- Awaiting user "go" on: (1) Supabase swap for Mongo/Express/Cloudinary; (2) keyless deterministic AI vs. provider API key for full generative output.
- Assumed analytics/visitor stats deferred until after core publishing works.
- Multilingual content and accessibility checker listed as advanced features; sequencing not yet confirmed.