# Thakira architecture

Thakira is a single-page React app backed by Supabase (Postgres, Auth and Edge Functions) and deployed on Vercel.

```mermaid
flowchart LR
    U[Browser] --> V[Vercel<br/>static SPA + rewrite to index.html]
    V --> R[React 18 + TypeScript<br/>React Router, Tailwind, shadcn/ui]
    R -->|supabase-js| A[Supabase Auth<br/>email + password]
    R -->|supabase-js, RLS enforced| D[(Postgres<br/>8 tables)]
    E[Edge Function<br/>seed-known-accounts] --> A
    E --> D
```

## Layers

| Layer | Where | What it does |
|---|---|---|
| Presentation | `src/pages/` (24 screens), `src/components/` | Screens, the shared `AppShell` with bottom navigation, the recovery flow shell |
| Route guard | `src/auth/ProtectedRoute.tsx` | Sends signed-out users to `/login`, and users with the wrong role to their own home (`/discover` or `/admin`) |
| Auth state | `src/auth/AuthContext.tsx` | Wraps Supabase Auth, loads the user's profile and role, signs suspended accounts straight back out |
| Roles and permissions | `src/auth/userDatabase.ts` | `member` and `admin` roles, the permission list for each, and each role's landing page |
| Data hooks | `src/hooks/useChapters.ts`, `useQuiz.ts` | Read heritage chapters and quizzes from Postgres |
| Database | `supabase/migrations/` | Tables, enums, triggers and row-level security policies |

## Data model

| Table | Holds |
|---|---|
| `profiles` | Display name, email and account status (`Active` / `Suspended`), created by a trigger when a user signs up |
| `user_roles` | Each user's role (`admin` / `member`), checked by the `has_role()` SQL function |
| `chapters` | Heritage stories on the historical journey, `public` or `archived` |
| `quizzes`, `questions` | Heritage quizzes and their questions |
| `achievements`, `user_achievements` | Badges and which users unlocked them |
| `submissions` | Stories sent in by the community, with status `pending` / `approved` / `rejected` and reviewer notes |

## Security

- **Row-level security on every table.** Members read only their own profile, roles, badges and submissions, plus published content. Admins read and manage everything through `has_role(auth.uid(), 'admin')`.
- **Passwords never live in the code.** Supabase Auth stores them hashed. The demo-account seeder reads its passwords from function secrets.
- **Suspended accounts** are blocked at sign-in and on every session refresh.
- **Two-level route protection:** the UI hides screens by role, and the database enforces the same rule, so a crafted request can't read another user's data.

## Routes

| Area | Routes |
|---|---|
| Public | `/login`, `/register`, `/recover` → `/recover/verify` → `/recover/reset` |
| Member | `/discover`, `/journey`, `/journey/:chapterId`, `/archive`, `/archive/:archiveId`, `/saved`, `/quiz`, `/daleel`, `/vr`, `/contribute`, `/submissions`, `/profile` |
| Admin | `/admin`, `/admin/users`, `/admin/logs`, `/admin/maintenance` |

## Status of each feature

| Feature | Status |
|---|---|
| Sign-up, sign-in, roles, suspension | Working, on Supabase |
| Heritage journey and quizzes | Working, read from Postgres |
| Admin directory, logs, maintenance | UI built |
| Daleel AI guide | UI prototype; replies are placeholders |
| VR mode | UI prototype (loading screen) |
| Flutter mobile app | Separate port, co-developed with a teammate |
