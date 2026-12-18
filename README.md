<p align="center">
  <img src="banner.svg" alt="Central Mission – One mission at a time." width="100%" />
</p>

<p align="center">
  <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-2ea44f?style=flat-square" />
  <img alt="Super Productivity 19+" src="https://img.shields.io/badge/Super%20Productivity-%E2%89%A519-26a69a?style=flat-square" />
  <img alt="Version 1.0.1" src="https://img.shields.io/badge/version-1.0.1-4F46E5?style=flat-square" />
  <img alt="Languages: English, Portuguese (Brazil)" src="https://img.shields.io/badge/languages-en%20%7C%20pt--BR-0EA5E9?style=flat-square" />
  <img alt="Offline: no network access" src="https://img.shields.io/badge/offline-no%20network-6E7781?style=flat-square" />
</p>

---

**Central Mission** is a small, local plugin for
[Super Productivity](https://github.com/super-productivity/super-productivity)
that keeps one commitment in view.

## Contents

**Overview**

- [What's the difference from focus?](#whats-the-difference-from-focus)
- [Why it helps](#why-it-helps)
- [How to install](#how-to-install)
- [How to use](#how-to-use)
- [What you need to know](#what-you-need-to-know)

**Technical**

- [Packaging](#packaging)
- [License](#license)

## What's the difference from focus?

The app already helps you focus on the task in front of you. This plugin answers a
different question:

| | Focus | Mission |
| --- | --- | --- |
| Question | What am I doing now? | What am I trying to finish? |
| Scope | Minutes or hours | A season, a year, a phase of life |
| How many | Changes many times a day | One at a time |

You can switch focus as often as you need. The mission stays until you complete it.

## Why it helps

- **Fewer decisions before you start** — the mission is already chosen; there is
  no list to triage first.
- **A big goal in small steps** — subtasks are real Super Productivity tasks, so
  the work stays in the app instead of a side list.
- **Progress you can see** — the subtask counter and the history show what moved,
  without points, streaks or badges.
- **ADHD-friendly** — less friction to begin and one visible commitment to return
  to. Nothing to maintain and no notifications pulling you elsewhere.

## How to install

1. Download `central-mission.zip`.
2. Open **Settings → Plugins → Community → Install from file**.
3. Select the ZIP and **enable** the plugin.
4. Open **Central Mission** from the navigation.

Requires Super Productivity **19.0.0** or newer.

Central Mission has been submitted to the official Super Productivity
community plugins list. Once it is listed, you can install it directly from
**Settings → Plugins → Community**; if it is not showing up there yet, use the
ZIP above with **Install from file**.

## How to use

1. Create a mission or pick an existing task.
2. Break it into small steps as subtasks.
3. Finish with **Complete** (marks the task done) or **Swap** (changes the mission
   without completing it).
4. In **History**, reopen a mission or remove it with **×**.

Archived tasks cannot be reopened through the plugin API, so they show as
_archived_.

## What you need to know

**Data** — The Super Productivity task is the source of truth. The plugin stores
only the current mission id, its start date, and a history of `taskId`, dates and
outcome. Titles, notes and subtasks never leave the app, and hooks keep the view
in sync with changes made elsewhere.

**Permissions** — `showIndexHtmlAsView`, `persistDataSynced`, `showSnack`,
`openDialog`, `getTasks`, `getArchivedTasks`, `addTask`, `updateTask`,
`deleteTask`. No network or system access.

**Languages** — English and Portuguese (Brazil), following the language selected
in Super Productivity.

---

## Packaging

```bash
python3 scripts/pack.py
```

Builds `central-mission.zip` and prints its SHA-256, which is what a community
listing needs.

## License

- Code: [MIT](LICENSE) © Conrado Rosa
- Icon (`track_changes`): [Material Design Icons](https://github.com/google/material-design-icons), Apache 2.0 (see [`ICONS-LICENSE`](ICONS-LICENSE))

---

<p align="center"><sub>Plugin ID: <code>central-mission</code></sub></p>
