# LifeOS — master

This is the source of truth for what LifeOS is. It grows as we build. When a screen, a feature, or a sentence of copy disagrees with this file, this file wins until we change it on purpose.

How to work in the repository, and where the code lives: [../README.md](../README.md). What the prototype already contains: [STATUS.md](STATUS.md). The order of work: [ROADMAP.md](ROADMAP.md).

## 1. Objective

Improve daily life through discipline that shows up every day.

LifeOS tracks and registers real activity, and it behaves as an accountability buddy. The person opens it and knows what to do and where to start. Goals are concrete and dated. A long goal, such as a full planche in six months, has a horizon, stages, and a weekly and monthly review that says **ahead**, **on schedule**, or **behind**.

The desired result of a session is small and physical: the right action was started, logged, and connected to a goal the person already cares about.

## The daily loop

```mermaid
flowchart LR
  openApp[Open LifeOS] --> startNow[What to start now]
  startNow --> doWork[Do the real thing]
  doWork --> logIt[Log the action]
  logIt --> xp[Visible growth]
  logIt --> review[Weekly and monthly review]
  review --> pace[Ahead on schedule or behind]
  pace --> startNow
```

Today is the control center. The rest of the app exists so that screen can tell the truth: priorities, pending habits, time and energy available, and which task has the most impact.

## 2. Parts

Each part below keeps the original reason, the capabilities it must grow into, and the result we will recognize. Capabilities marked as already started in the prototype are inventoried in [STATUS.md](STATUS.md). This file describes the product, including the parts the prototype only sketches.

### Today — control center

Why: the person often knows what must be done, and still struggles to start and to order priorities.

Purpose: know exactly what to do today, and avoid getting lost among too many tasks.

It must allow:

- See the priorities of the day.
- Check pending goals and habits.
- Organize the day according to available time and energy.
- Know which tasks have the greatest impact.
- Start an activity quickly.
- See daily progress.

Desired result: open LifeOS and immediately know what has to be done and where to start.

### Goals — define the direction

Why: a clear direction, instead of only reacting to whatever happens.

Purpose: turn aspirations into concrete, reachable objectives.

It must allow:

- Create personal, professional, financial, and educational goals.
- Set deadlines.
- Split a large goal into stages.
- Attach tasks and habits to each goal.
- Measure the percentage of progress.
- Review whether the pace is moving or stuck.
- For a dated goal, show a weekly and monthly forecast: ahead, on schedule, or behind. The test case is a full planche with a six-month horizon.

Desired result: it is clear what the person wants, why they want it, and which steps come next.

### Tasks — move into action

Why: having a goal does not mean the work toward it is happening.

Purpose: turn intentions into concrete actions.

It must allow:

- Create tasks quickly.
- Set priority and a date.
- Split a complex task into small steps.
- Attach tasks to goals and projects.
- Reschedule what is still open.
- See what has been completed.

Desired result: a shorter distance between what the person means to do and what they actually do.

### Habits — build discipline

Why: stop depending on motivation, and develop consistency.

Purpose: build behaviors that improve life over a long time.

It must allow:

- Create daily and weekly habits.
- Register each completion.
- See streaks and statistics.
- Identify habits that get abandoned.
- Measure consistency.
- Relate habits to goals.

Desired result: become, progressively, a more disciplined and constant person.

### Learning — develop ability

Why: gain knowledge and skills that improve personal and professional opportunities.

Purpose: learn in an organized way and check that progress is real.

It must allow:

- Organize subjects and topics.
- Register what is being studied.
- Create memory cards and quizzes.
- Schedule reviews.
- Register knowledge gained.
- Measure level of mastery.
- Relate learning to projects and goals.

Desired result: keep learning, and turn knowledge into real skill.

### Journal — know yourself

Why: understand thoughts, emotions, behavior, and decisions.

Purpose: find personal patterns and learn from experience.

It must allow:

- Write how the day went.
- Register thoughts and ideas.
- Note important events.
- Identify what motivated or blocked the person.
- Register lessons and mistakes.
- Review earlier entries.

Desired result: know yourself better, and understand why you act the way you do.

### Projects — build real things

Why: ideas and initiatives need a place to be organized.

Purpose: turn ideas into finished projects.

It must allow:

- Create projects.
- Define objectives and stages.
- Organize tasks.
- Register the resources required.
- Check deadlines and progress.
- Keep documents and ideas.

Desired result: fewer abandoned projects, and more finished ones.

### Progress — see the evolution

Why: effort should be visible, so consistency has a reward.

Purpose: measure evolution and reward showing up.

It must allow:

- Gain experience from real actions.
- Level up.
- Unlock transformations of the character.
- Earn achievements and rewards.
- Consult personal statistics.
- See evolution over time.
- Develop skills represented on the character.

Desired result: see personal growth the way a character develops in an RPG.

### Finance — improve the economic situation

Why: control of money, a true picture of the situation, and a way to see where it can improve.

Purpose: manage accounts, increase the ability to save, and build a more solid position.

It must allow:

- Register every account and its balance.
- Register income and expenses.
- Classify movements.
- See total net worth.
- Track debts and obligations.
- Set budgets.
- Define savings goals.
- Compare spending across months.
- Detect unnecessary spending.
- Analyze how the economic situation evolves.

Desired result: know where the money is, how it is used, and what would improve the situation.

### Focus — train attention

Why: concentrate, avoid distraction, and get past the resistance to starting.

Purpose: work and study with more effect.

It must allow:

- Use focus timers.
- Register work sessions.
- Measure time spent on each activity.
- Set focus objectives.
- Consult statistics.
- Compare performance.

Desired result: stay concentrated for longer, and use the hours better.

## 3. Style

The reference is a game of personal ascent, in the spirit of *Solo Leveling*: the person is the one who levels, and the world answers to effort.

Rules:

- Experience comes from a real logged action. Opening the app, scrolling, and planning alone do not grant it.
- Rank, streak, level, and the character’s form make discipline visible at a glance.
- The voice is direct and concrete. It names the next action.
- The visual world can be dark, sharp, and ceremonial. Motion supports a real event, such as a completed session or a level change.
- Names, plot, characters, and art from the manhwa and the show are not used. The system needs its own ranks, forms, and words.
- Reduced motion and a quieter presentation remain available. The style serves the daily loop. It does not get in the way of starting.

## Decisions

Record a new decision here when it changes the product. Date it. The roadmap changes when the order of work changes. The status file changes when the prototype changes.

- **2026-12-08 — Single user.** One person uses a copy. Their goals, habits, journal, and money stay theirs. Ainhoa and Mani build the product together, as equals. The accountability buddy is the system, not a second account inside the app.
- **2026-12-08 — Definition before code in this folder.** The prototype remains [LifeOS13](https://github.com/Manidxh/LifeOS13), one `index.html` on GitHub. This folder holds the definition until the roadmap phase that first edits code.
- **2026-12-08 — Core loop before the later systems.** The Today screen and the goal forecast come before flashcards, budgets, and the AI coach. Those later systems stay in the product. They wait their phase.
- **2026-12-08 — Opening the app is the ritual.** The promised result is what the person sees on open. Phone notifications are out of the current path.
- **2026-12-08 — Local-only verdict for real life data.** The sync path in the current prototype is not authoritative for a real life. Real use stays in local `lifeos.v2` plus exported backup JSON from Settings. Sign-in and cloud sync are experimental until rebuilt. See the verdict details in [STATUS.md](STATUS.md).
- **2026-12-08 — Local app checkout.** Runnable code and the definition live in this folder (clone of LifeOS13), now on branch `Tuesday`. Preview via local static server.
- **2026-12-08 — Goal pace rule.** For a dated goal, expected progress is linear from `startDate` to deadline. Actual progress prefers completed stages; otherwise linked tasks. Status: ahead if actual − expected ≥ 10, behind if ≤ −10 or past deadline incomplete, else on schedule.
- **2026-12-08 — Build without pause on `core-loop-v1`.** Feature work continues in this folder until explicitly stopped. Real life data stays local-only.

## How this file grows

Add to the part that changed: a sharper capability, a rejected idea, a name we chose, or a decision with a date. Keep the objective and the daily loop at the top, so the file can get long without hiding what the app is for.
