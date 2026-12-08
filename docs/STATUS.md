# LifeOS13 status

Snapshot of the local checkout on **2026-12-08**. Working copy: this folder, branch `Tuesday` (from [LifeOS13](https://github.com/Manidxh/LifeOS13)). Schema **13** (project stages + resources). The product intent is [MASTER.md](MASTER.md).

Read this before adding a feature, so an existing screen is extended instead of rebuilt, and so a half-built screen is not treated as done.

## What the repository is

- Main file: `index.html` (~748KB), plus `sw.js` and `manifest.webmanifest` for install/offline.
- Title: “LifeOS — Prototipo Gamificado”.
- About 298+ functions in a single inline script.
- README, notes, and `docs/` live beside `index.html`.
- Browser storage key: `lifeos.v2`.
- `schemaVersion`: 13. Saved states migrate forward.
- A first visit with an empty store seeds demo goals, habits, and tasks.
- Local storage, plus Supabase auth and sync (unsafe for real life — see below).
- An in-app backup can be downloaded and imported.
- Service worker registers from `./sw.js` (file-based, not blob). Manifest is `./manifest.webmanifest`. Settings → Instalar / offline can check registration.

## State the prototype stores

`defaultState` includes:

- `profile` — name, timezone (default `Europe/Madrid`), locale (default `es`), theme
- `goals`, `tasks`, `habits`, `checkins`
- `learnings` — subject, minutes, notes, date
- `journal` — mood, text, date
- `projects` — name, description, date, status
- `challenges` and `challengeStreak`
- `knowledge` — title, content, tags, url
- `finances` — type (`income` or `expense`), amount, category, note, date
- `focus_sessions` — mode `focus`, `startnow`, or `break`; minutes; optional task and subject
- `energy_logs` — level 1–5, moment `morning`, `midday`, or `evening`
- `reviews` — kind `daily`, `weekly`, or `monthly`
- `skills_state` — unlocks and points spent on concentración, sabiduría, constancia
- `links` — connections between records
- `ai`, `ai_conversations`, `agent_actions`, `decisions`
- `game` and `gameSettings` — experience, level, character, achievements

## Screens

Today, Goals, Tasks, Habits, Learning, Journal, Projects, Progress, Challenges, Knowledge, Finance, Analysis, Focus, Reviews, Assistant, Settings.

## Gap against the ten parts

**Today.** Overview-only V2: Perfil (image · LV · rank · XP) → Frase del día → Desafío → Objetivo → Tareas → Hábitos → Revisión. Energy, Empieza Aquí, Misión, local banner, and backup nudge are removed from Hoy. Header ⋯ opens full Settings (local mode + backup live there). Bottom Más drawer no longer lists Settings. `recommendNextAction()` still exists for Focus/start-now flows off Today.

**Goals.** Goals have type, priority, `startDate`, deadline, optional `stages[]`, and progress from stages (or linked tasks). `goalPace()` returns ahead / onTrack / behind vs the deadline. Goals UI shows the pace chip, expected %, and stage checkboxes. Weekly/monthly review summaries include goal-pace counts. The planche test (6-month horizon + stages) works on branch `core-loop-v1`.

**Tasks.** Tasks have priority, date, notes, optional `steps[]`, and a link to a goal. Substeps can be checked off (completing all marks the task done). Open tasks can be moved to tomorrow in one tap.

**Habits.** Daily and custom weekday habits, check-ins, streaks, and a detail calendar exist. Habits can link to a goal. The Habits page shows an “abandoned / going cold” box for habits that missed at least 3 due days in the last 14.

**Learning.** Sessions record subject, minutes, notes, mastery 1–5, and optional links to a goal and/or project. Subjects roll up with average mastery. Flashcards: spaced review (Again/Good) plus a multiple-choice **Quiz** mode (distractors from other cards; grades into the same SRS).

**Journal.** Entries have mood, main text, and structured prompts: what helped, what blocked, and a lesson/mistake. Search, filters, and full-screen reader include those fields.

**Projects.** A project has a name, description, date, status, optional `stages[]` (checkable, same shape as goals), and a free-text `resources` note. Attached documents stay thin; Knowledge notes remain the place for longer docs.

**Progress.** Experience from real actions, levels, ranks, character forms, achievements, attributes, and a skill tree exist. This is the furthest part relative to the master file. New experience rules still have to obey the style rule: experience comes from a logged action.

**Finance.** Income/expense log remains. Accounts (cash/bank/debt), net worth, monthly category budgets, savings goals (with add-to-saved), and this-month vs last-month spend/income comparison are on the Finance page. Unusual spend alerts compare recent expenses to the prior 90-day category average and surface outliers on Finance. Analysis also shows a 3-month money trend and surfaces spend-alert categories.

**Focus.** Timers and logged sessions exist, including a “start now” mode, plus energy logs and focus statistics (today / 7 days / total). New sessions can attach an optional goal as the focus objective; history shows that goal under the subject.

Also present, and easy to mistake for the core loop:

- Challenges and missions.
- Daily, weekly, and monthly reviews. These are the seed of the pace review. They do not yet score a goal against its deadline.
- An assistant (coach, optional agent, decision simulator). AI is off unless the person opts in. It is outside the current phase. See [ROADMAP.md](ROADMAP.md).

## Cloud sync

Verdict: **local-only for real life data**.

Do not sign in with a life you need to keep. For real use, the allowed copies are:

- Browser storage `lifeos.v2`.
- The Settings backup JSON (`lifeos-backup-....json`, generated from `buildBackup()`).

### Why this verdict

`index.html` now reads far enough to confirm two failure paths:

- **Write path risk (`syncToCloud`).** Collections are synchronized by deleting all rows for `user_id` and then reinserting. Supabase client calls return `{ error }` without throwing. The code does not consistently check returned `error`, so a delete can succeed, an insert can fail, and the flow can still end in `setSyncIndicator("synced")`.
- **Read and replacement risk (`loadFromCloud` + `onSession`).** `loadFromCloud` builds `results` only from tables where `!error`, then calls `cloudToState(results)` starting from `defaultState`. On sign-in, if cloud has goals, habits, tasks, or XP, `onSession` assigns `state = cloudState` and calls `saveState()`. Any omitted table can be saved back as empty local state.

Additional observed risk:

- First visit seeds demo goals/habits/tasks. First sign-in can treat that seed as real local data and upload it.
- Row-level security for the Supabase project was not verified from this environment. Even with correct RLS, the client-side replace and delete/insert behavior can still destroy a usable copy.

Practical rule: treat cloud sync as experimental and non-authoritative until rebuilt. Keep the life local and export backups before experiments.

## How to update this file

When the prototype changes, update the date at the top and the section that changed. When a gap closes, say what “done” looked like in [MASTER.md](MASTER.md), and point the roadmap phase to complete.
