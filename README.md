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

## What it does

- **Heritage archive and journey:** stories and artifacts arranged on a historical timeline (1936, 1948, 1967…).
- **Daleel:** a chat guide that sits next to each story and quiz (UI prototype; replies are placeholders).
- **Quizzes and badges:** heritage quizzes with levels, hints and a collection of unlockable badges.
- **Community contributions:** users submit stories and track whether they're approved or rejected.
- **Admin panel:** user directory and roles, activity logs, maintenance and backups.
- **Accounts:** Supabase authentication with member and admin roles, and a 3-step password recovery.

## My role

Software Engineering course project at the University of Sharjah, built by a student team.

- **Hazem Hamad:** built the frontend (login and password recovery, admin panel, quizzes, heritage archive, contribution flow) and connected Supabase authentication.
- With a teammate, co-developed a Flutter (Dart) mobile port.

Prototyped with [Lovable](https://lovable.dev) (AI-assisted), then refined by hand.

## Run locally

```bash
cp .env.example .env   # add your Supabase URL and publishable key
npm install
npm run dev
```
