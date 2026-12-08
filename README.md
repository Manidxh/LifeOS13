# LifeOS

LifeOS is a single-user daily operating system. Ainhoa and Mani build it together, as equals. One person uses a given copy: their goals, habits, journal, and money stay theirs.

This folder is the definition of the product. The running prototype stays in its own repository.

## Where the app is

- Source / review branch: [github.com/Manidxh/LifeOS13](https://github.com/Manidxh/LifeOS13) · branch **`Tuesday`**
- This checkout is the runnable app (`index.html`, `sw.js`, `manifest.webmanifest`) plus product docs under [`docs/`](docs/)
- Preview locally: serve this folder (for example `python3 -m http.server 8765`) and open `http://127.0.0.1:8765/`
- Data for a first visit is stored in the browser under the key `lifeos.v2`

Do not use sign-in as your life copy path: keep real data local in `lifeos.v2`, and export a backup JSON before any sync experiment (see [docs/STATUS.md](docs/STATUS.md)).

## How we work

| Question | File |
|---|---|
| Where is this, and how do we work? | This README |
| What is the app, and why? | [docs/MASTER.md](docs/MASTER.md) |
| What does the prototype already do? | [docs/STATUS.md](docs/STATUS.md) |
| What happens from here to a live version? | [docs/ROADMAP.md](docs/ROADMAP.md) |

[docs/MASTER.md](docs/MASTER.md) is the file that grows. Add understanding, inspiration, and product decisions there. Keep this README short enough that a collaborator can find the repository and the other documents in one pass.

The current phase is **live prep on `Tuesday`**. See [docs/ROADMAP.md](docs/ROADMAP.md).

## Rules already decided

- One user per copy. The app itself is the accountability buddy.
- Ainhoa and Mani are equal collaborators on the work.
- Solo Leveling is the tone: real effort is the only experience, and growth is visible. The manhwa’s names, plot, and art stay out of the product.
- Feature work ships on branch `Tuesday` (and later branches); a real life stays local-only until sync is rebuilt.

## Prototype, briefly

LifeOS13 already has sixteen screens: Today, Goals, Tasks, Habits, Learning, Journal, Projects, Progress, Challenges, Knowledge, Finance, Analysis, Focus, Reviews, Assistant, and Settings. The gap between those screens and the product in the master file is written in [docs/STATUS.md](docs/STATUS.md).
