<p align="center">
  <img src="icon.svg" width="72" height="72" alt="Central Mission icon" />
</p>

<h1 align="center">Central Mission</h1>

<p align="center">One mission at a time.</p>

<p align="center">
  <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-2ea44f?style=flat-square" />
  <img alt="Super Productivity plugin" src="https://img.shields.io/badge/Super%20Productivity-plugin-26a69a?style=flat-square" />
</p>

---

**Central Mission** is a small, local plugin for
[Super Productivity](https://github.com/super-productivity/super-productivity)
that keeps one commitment in view.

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

Central Mission will be submitted to the official Super Productivity community
plugins list. Once it is listed, you can install it directly from
**Settings → Plugins → Community**; until then, use the ZIP above.

## Usage

1. Create a mission or pick an existing task.
2. Break it into small steps as subtasks.
3. Finish with **Complete** (marks the task done) or **Swap** (changes the mission
   without completing it).
4. In **History**, reopen a mission or remove it with **×**.

Archived tasks cannot be reopened through the plugin API, so they show as
_archived_.

## Data

The Super Productivity task is the source of truth. The plugin stores only the
current mission id, its start date, and a history of `taskId`, dates and outcome.
Titles, notes and subtasks never leave the app. Hooks keep the view in sync with
changes made elsewhere.

## Limitations

- The navigation entry's position is controlled by the app, not the plugin.
- Archived tasks cannot be unarchived through plugin APIs.

## Project structure

```
central-mission/
├── manifest.json
├── plugin.js
├── index.html
├── icon.svg
├── i18n/
│   ├── en.json
│   └── pt-br.json
├── scripts/
│   └── pack.py
├── .gitignore
├── LICENSE
├── ICONS-LICENSE
└── README.md
```

## Packaging

```bash
python3 scripts/pack.py
```

Builds `central-mission.zip` and prints its SHA-256, which is what a community
listing needs.

## Languages

The interface is available in English and Portuguese (Brazil), following the
language selected in Super Productivity.

## Permissions

`showIndexHtmlAsView`, `persistDataSynced`, `showSnack`, `openDialog`, `getTasks`,
`getArchivedTasks`, `addTask`, `updateTask`, `deleteTask`.

No network or system access.

## License

- Code: [MIT](LICENSE) © Conrado Rosa
- Icon (`track_changes`): [Material Design Icons](https://github.com/google/material-design-icons), Apache 2.0 (see [`ICONS-LICENSE`](ICONS-LICENSE))

---

<p align="center"><sub>Plugin ID: <code>central-mission</code></sub></p>
