# LifeOS roadmap

From definition to a live single-user version. The product intent is [MASTER.md](MASTER.md). The prototype facts are [STATUS.md](STATUS.md).

**Current phase: 7. Live prep on `core-loop-v1`.** Phase 6 is largely closed (mastery/cards/quiz, finance accounts/budgets/savings/compare/unusual-spend, journal prompts). Live prep: file-based PWA + backup nudge; still need a real daily-use week and optional remote push.

“Live” means one install that one person actually opens every day, on a URL or a home screen. That comes after the data path is safe.

## Phases

### 1. Definition — complete

Write the definition in this folder. Leave [LifeOS13](https://github.com/Manidxh/LifeOS13) untouched.

Done when this folder contains the README, the master file, this roadmap, and the status snapshot, and [../notes.md](../notes.md) points here.

### 2. Safe to work on

Safety verdict phase. This phase records where a real life is allowed to live before feature work.

- Know how to export a backup before any sync experiment.
- Read `syncToCloud` and the sign-in replacement path to the end.
- Write the verdict into [STATUS.md](STATUS.md): safe for a real life, or still local-only.
- Record the allowed copy path for real use.

Done when that verdict is written. Current verdict: local-only for real life data.

### 3. Core loop — complete on `core-loop-v1`

On the existing app, Today answers “start here” from today’s priorities, available time, and energy.

Implemented in [`app/index.html`](../app/index.html): `recommendNextAction()`, upgraded Start Here card, `FocusService.startNow()` uses the recommendation, energy logs refresh the card.

Done when opening the app names the next action, and starting it is one step.

### 4. Goal pace — complete on `core-loop-v1`

A goal can carry a deadline and stages. Weekly and monthly review says ahead, on schedule, or behind.

Implemented: schema 7 (`startDate`, `stages`), `goalPace()`, Goals UI + Today focus pace, review pace summary, planche seed/demo path.

Done when that test can be shown on the prototype without a manual spreadsheet.

### 5. The loop, deepened — mostly complete on `core-loop-v1`

Tasks can be split into small steps and rescheduled. Habits show consistency and which ones are being dropped. Reviews use the same pace language as goals.

Implemented: schema 8 (`task.steps`), Tomorrow reschedule, abandoned-habits panel, weekly/monthly pace language from phase 4.

Done when a week of real use can be reconstructed from the app: what was started, what was logged, and whether the long goal moved.

### 6. Learning, then finance — complete on `core-loop-v1`

Learning gains subjects, memory cards, quizzes, scheduled review, and a mastery level, tied to goals and projects.

Finance then gains accounts and balances, debts, budgets, savings goals, and a comparison across months. Extend the income and expense log that already exists. Check the Analysis screen first, so an existing comparison is not rebuilt.

Shipped: schema 11–13 (`flashcards`, `accounts`, `budgets`, `savings_goals`, mastery, journal prompts, project stages/resources), subject mastery rollup, flashcard review + quiz, learning↔goal/project links, finance accounts/net worth/budgets/savings/month compare, unusual-spend alerts, Analysis money trend, focus sessions with optional goal.

Optional polish later: richer flashcard scheduling UI, Analysis deep-links into spend alerts.

Done when each part meets the desired result in [MASTER.md](MASTER.md).

### 7. Live — in progress on `core-loop-v1`

One person, one install, opened daily. A URL or a home-screen install.

Started: Today backup nudge (local-only rule); `sw.js` + `manifest.webmanifest` replace the blob SW/manifest path; Settings install/offline check.

Still open: verify Add to Home Screen + offline on a real phone, push of `core-loop-v1` if desired, and a real daily-use week.

Done when that person can open LifeOS on the device they actually use, see the next action, and trust the copy of their data described in the phase 2 verdict.

## Future tree

[`app/`](../app/) is now the local clone of LifeOS13. It is the place we edit and preview from this folder. GitHub remains the remote source.

```
Mani/
  README.md
  notes.md
  docs/
    MASTER.md
    STATUS.md
    ROADMAP.md
  app/          # local clone of LifeOS13
    index.html
    sw.js
    manifest.webmanifest
```

The shape inside `app/` is still mostly one `index.html`, with real PWA files beside it. Splitting HTML/CSS/JS further is decided when we need it, and recorded in [MASTER.md](MASTER.md).

## Left out on purpose

These stay out until their phase, or until a new decision in the master file:

- Splitting `index.html` before we need to edit it.
- Phone notifications. The ritual is opening the app.
- A second person inside the product.
- Flashcards, budgets, and the AI coach before phases 3 and 4.
- Names, plot, and art taken from *Solo Leveling*.
