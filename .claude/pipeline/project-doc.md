# Project Documentation
> Updated: 2026-11-29T21:09:58Z | Mode: DELTA (native tools)

## Tech Stack

- Runtime: Browser for gameplay; Node.js 22.18+ for tooling and tests.
- Language and UI: TypeScript 5.8, React 19, Vite 6, Tailwind CSS and custom CSS.
- Editor: CodeMirror 6 with `@replit/codemirror-vim`.
- State: React context for campaign state; CodeMirror and in-memory maps for editing; a validated browser-local snapshot resumes the current Mission Attempt. No database.

## Dependencies

| Group | Packages and manifest versions |
| --- | --- |
| Core | `react` and `react-dom` ^19.2.3, `@codemirror/commands` ^6.11.2, `@codemirror/state` ^6.7.6, `@codemirror/view` ^6.44.2, `@replit/codemirror-vim` ^6.4.0 |
| Build and analysis | `vite` ^6.2.0, `@vitejs/plugin-react` ^5.0.0, `typescript` ~5.8.2, `tailwindcss` ^3.4.1, `postcss` ^8.5.8, `autoprefixer` ^10.4.27, `knip` ^6.49.0, `fallow` ^3.50.0 |
| Tests | Node `node:test` and `node:assert/strict`, `c8` ^12.0.0, `fast-check` ^4.11.0, `@playwright/test` ^1.61.1 |

## Architecture Pattern

Client-only single-page game. React selects the campaign screen and manages timing and progression. CodeMirror handles editing and Vim input; the application adds mission-specific Ex commands and objective checks. Static curriculum and narrative data replace the former runtime generation path.

## Folder Structure

| Location | Purpose |
| --- | --- |
| `src/components/screens/` | Campaign screens and their actions. |
| `src/components/vim/` | CodeMirror integration and mission panels. |
| `src/components/{layout,narrative,ui}/` | Terminal layout, story views, and shared UI primitives. |
| `src/contexts/`, `src/types/` | Campaign state and domain contracts. |
| `src/data/` | Mission sequence (`constants.ts`) and static mission content (`constants_static.ts`). |
| `src/utils/` | Mission loading, objective validation, virtual file and window policy, and colocated tests. |
| `src/services/` | Static narrative lookup. |
| `e2e/`, `playwright.config.ts` | Browser tests for mission presentation, happy and rejection paths, campaign handoffs, and refresh/resume; dev server runs at the URL root. |
| `docs/`, `resources/` | Curriculum and narrative design, official Neovim reference copies, and provenance. |
| `docs/neovim-protocol-artwork/` | Supplied chapter banners and mission stills. The app bundles the three chapter WebPs used by `MissionIntro.tsx` and the porter still used by `MissionComplete.tsx`; asset filenames retain their original `episode-*` names. |
| `dist/`, `graphify-out/` | Ignored build output and local code graph. |

## Code Style Conventions

Components are PascalCase `.tsx` files. Utilities are camelCase `.ts` files, generally with named exports and colocated `.test.mjs` files. The active React and utility modules generally use two-space indentation and semicolons. Objective and operation variants use discriminated types.

## Modularity Practices

`App.tsx` maps campaign status to screens. It starts loading `PlayingScreen` and CodeMirror after the player leaves the landing screen; the playing route shows a loading state or a reload action if the editor chunk fails to load.

`GameContext.tsx` applies transitions and ticks the countdown during timed play. It also restores and saves a validated snapshot through `utils/sessionStorage.ts`, so editor buffers, tasks, and cursor survive a refresh within the same Mission Attempt. `utils/missions.ts` resets each attempt. The landing action opens Mission 1's briefing. `MissionIntro.tsx` carries the briefing with chapter artwork for Missions 1, 6, and 11; `EditorPanels.tsx` provides the collapsed Command Reference for all 15 missions. `VimEditor.tsx` connects editor events to validation, virtual files, and window policy. `EditorPanels.tsx` shows live checklist progress alongside draft feedback without taking editor focus. Later missions retain their current checklist and intercept. `StatusBar.tsx` shows the active limit.

## Data Architecture

`src/data/constants.ts` orders 15 missions in three Chapters and sets filenames and limits. `constants_static.ts` supplies content, hints and the completion evidence for each mission. Attempts own their edits, counters and progress.

Missions 1–3 evaluate the current document with `openingOutcomes.ts` as it changes. `DraftOutcome` reports readiness, feedback, and checklist steps. Undo can reopen a step. `openingPermissions.ts` checks artifact changes; `VimEditor.tsx` applies the early mode gates and records demonstrated edits only after the accepted change. `guidedActions.ts` tracks declared Ex-command sequences, such as Mission 1's `:help rook` then `:helpc` or `:q`. A valid `:w` requires the current outcome, the assessed edits, and the demonstrated actions, not a checklist count. The debrief separates observed actions from commands to review. Missions 4–15 retain the sequential task model in `validateTasks.ts`; completed checks remain recorded. [The campaign review](../../docs/LEVEL.md) distinguishes the playable version from proposed changes. Proposed read-only missions would confirm discoveries without a dummy write; the current app still completes on `:w`.

Missions 6–9 offer untimed play in the briefing and after a timeout. Either retry option starts with the same mission's original files, unchecked objectives, and reset counters; the untimed recovery opens the editor directly. Untimed play keeps the same objectives and progression. Missions 11–15 cap keystrokes; Tab and Shift+Tab do not spend that budget. Refresh resumes the current Mission Attempt; retry still starts with the original files and reset progress.

## Cross-Cutting Concerns

No accounts, auth, secrets, telemetry layer, or runtime content generation. The only browser storage is the local attempt snapshot used for resume. Mission file errors and limit failures appear in the UI. The simulator exposes a read-only local help window: `:help` opens the contents, `:help rook` opens Rook's field note, and `:helpc` or `:q` closes it. `helpTopics.ts` owns the authored help pages. The in-memory subset also covers file and window commands. The split lesson teaches `:wincmd h` and `:wincmd l` rather than requiring the browser-reserved Ctrl+W chord; see [the behavior audit](../../docs/NEOVIM_BEHAVIOR_AUDIT.md).

The terminal shell manages focus on screen transitions. Objective completion, command feedback, and low-limit warnings use polite live regions; timer ticks are not live announcements. [DESIGN.md](../../DESIGN.md) points to [the full design](../../.impeccable/design-full.md) and [its token and snippet sidecar](../../.impeccable/design.json).

## Service Communication

No application API or backend. The HTML entry requests Google Fonts; gameplay does not depend on that response.

## Test Coverage

- Overall coverage from `npm test` (c8): 99.83% statements and lines, 96.34% branches, 100% functions.
- `node:test` examples and fast-check properties cover print-queue, handoff-register and sorting outcomes and their draft progress, ordered tasks, split commands, attempt transitions, early writes, mission limits, window routing, virtual-file operations, guided actions, and persisted attempt snapshots.
- `npm run test:e2e` runs 15 Playwright tests against `http://localhost:3000/`: briefing presentation, chapter artwork geometry, the editor Command Reference, Mission 1 happy paths and rejection paths, all 15 mission briefings opening the editor, the Mission 5 → Chapter 2 handoff, and refresh/resume of a mid-Mission Attempt.
- Editor chunk loading, keyboard focus, help windows, and rendered layout beyond Mission 1 still require browser verification.

## Entry Points

- `index.html` → `src/main.tsx` → `src/App.tsx`.
- `package.json` defines `npm run dev` (`vite --base /`), `npm test`, `npm run test:e2e`, `npm run build`, and the analysis scripts. `vite.config.ts` pins `/neovim-protocol-2015/` for production and Pages; local dev and Playwright use the URL root. No environment setup is required.
- [`.github/workflows/ci.yml`](../../.github/workflows/ci.yml) checks pull requests and pushes to `main`. Passing `main` builds deploy to GitHub Pages and retain the `/preview/` snapshot from `gh-pages`.

## Changed Files

Delta across `670dd9b..` (commits `670dd9b`, `0e44881`, `cee9db4` and the current Mission rename):

- Naming and state: `src/types/index.ts`, `src/data/{constants,constants_static}.ts`, `src/contexts/GameContext.tsx`, `src/App.tsx`, `src/services/narrativeService.ts`, `src/utils/sessionStorage.ts`, `src/components/layout/StatusBar.tsx`, and the renamed `src/components/{narrative/{ChapterComplete,ChapterFrame},screens/ChapterCompleteScreen}.tsx`. Episode is now Chapter; Level is now Mission throughout the app.
- Presentation: `src/components/narrative/MissionIntro.tsx`, `src/components/narrative/MissionComplete.tsx`, `src/components/screens/MissionCompleteScreen.tsx`, `src/components/screens/BriefingScreen.tsx`, `src/components/vim/EditorPanels.tsx`, `e2e/mission1.spec.ts`, and `e2e/campaign.spec.ts`. `src/utils/levels.ts` is now `src/utils/missions.ts`.
- Guidance and tooling: `AGENTS.md`, `README.md`, `DESIGN.md`, `docs/{LEARNING_DESIGN,LEVEL,NEOVIM_BEHAVIOR_AUDIT}.md`, `.github/copilot-instructions.md`, `.gitignore`, `index.html`, `package.json`, `package-lock.json`, and `playwright.config.ts`.

New `@playwright/test` dependency with an `e2e/` suite; no production framework swap, auth change, or data-store change. `sessionStorage.ts` migrates legacy `level`/`EPISODE_COMPLETE` keys so existing resumes survive both renames. The dev/production base split is already recorded in `AGENTS.md`.

## Last Scanned

2026-11-29T21:09:58Z
