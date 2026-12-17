<div align="center">

# ذاكرة · Thakira

**A web app that preserves Palestinian heritage through stories, a historical timeline, quizzes and an AI guide called Daleel.**

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-06B6D4?logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?logo=supabase&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)

[**▶ Live demo**](https://thakira-new.vercel.app/)

</div>

| Daleel explains a story | Historical timeline | Storyteller profile | Heritage collection |
|---|---|---|---|
| ![Daleel](docs/screenshots/daleel-in-story.png) | ![Timeline](docs/screenshots/historical-timeline.png) | ![Profile](docs/screenshots/master-storyteller.png) | ![Collection](docs/screenshots/award-collection.png) |

## The idea

Thakira (Arabic for "memory") turns Palestinian history, traditions, villages and personal stories into a guided journey of chapters. Users unlock chapters and badges as they learn, ask Daleel for context, and add their own family stories, which are reviewed before they are published so the archive stays accurate.

## What it does

- **Heritage archive and journey:** stories and artifacts arranged on a historical timeline (1936, 1948, 1967…).
- **Daleel:** a chat guide that sits next to each story and quiz (UI prototype; replies are placeholders).
- **Quizzes and badges:** heritage quizzes with levels, hints and a collection of unlockable badges.
- **Community contributions:** users submit stories and track whether they're approved or rejected.
- **Admin panel:** user directory and roles, activity logs, maintenance and backups.
- **Accounts:** Supabase authentication with member and admin roles, and a 3-step password recovery.

## More screens

| Quiz with a hint from Daleel | Admin user directory |
|---|---|
| ![Quiz](docs/screenshots/quiz-with-daleel.png) | ![Admin](docs/screenshots/admin-directory.png) |

## Technical overview

```mermaid
flowchart LR
    U[Browser] --> V[Vercel]
    V --> R[React + TypeScript SPA]
    R -->|supabase-js| A[Supabase Auth]
    R -->|row-level security| D[(Postgres: 8 tables)]
```

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS and shadcn/ui, with React Router across 24 screens.
- **Auth and roles:** Supabase Auth with `member` and `admin` roles. A route guard sends each role to its own area, and suspended accounts are signed out immediately.
- **Database:** 8 Postgres tables (profiles, roles, chapters, quizzes, questions, achievements, user badges, submissions), with row-level security on every table, so users can only read their own data.
- **Automation:** a trigger creates each user's profile on sign-up, and an Edge Function seeds the demo accounts from secrets.
- **Deployment:** Vercel, with a rewrite so every route works as a direct link.

Full details: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## System design (UML)

The team designed the full system before building it: use cases for 5 user roles, a 3-layer architecture with a centralized and an on-chain database, a class diagram, sequence diagrams and state charts.

| Layered architecture | Community member state chart |
|---|---|
| ![Architecture](docs/uml/layered-architecture.jpg) | ![State chart](docs/uml/state-community-member.png) |

All diagrams: [docs/uml](docs/uml/README.md).

## Project structure

```
src/
  pages/          24 screens (journey, archive, quiz, Daleel, contribute, admin…)
  components/     App shell, navigation, shared UI (shadcn/ui)
  auth/           AuthContext, ProtectedRoute, roles and permissions
  hooks/          Data hooks for chapters and quizzes
  integrations/   Supabase client and generated types
supabase/
  migrations/     Tables, enums, triggers, row-level security
  functions/      seed-known-accounts Edge Function
docs/             Architecture notes and screenshots
```

## My role

Software Engineering course project at the University of Sharjah, built by the 6-person BugBusters team.

- **Hazem Hamad (team leader):** led the team, co-designed the UML state charts, led the user interface design, and built the frontend (login and password recovery, admin panel, quizzes, heritage archive, contribution flow) and connected Supabase authentication.
- With a teammate, co-developed a Flutter (Dart) mobile port.

Team: Hazem Hamad, Rashed Ali Al Falasi, Abdulaziz Alzoubi, Abdullah Ishtiaq Khan, Ammar Majed, Muhammed Adnan.

Prototyped with [Lovable](https://lovable.dev) (AI-assisted), then refined by hand.

## Run locally

```bash
cp .env.example .env   # add your Supabase URL and publishable key
npm install
npm run dev
```
