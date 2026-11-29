# Project Documentation
> Updated: 2026-11-29T18:23:29Z | Mode: DELTA (native tools)

## Tech Stack

- Runtime: Browser for gameplay; Node.js 22.18+ for tooling and tests.
- Language and UI: TypeScript 5.8, React 19, Vite 6, Tailwind CSS and custom CSS.
- Editor: CodeMirror 6 with `@replit/codemirror-vim`.
- State: React context for campaign state; CodeMirror and in-memory maps for editing. No database.

## Dependencies

| Group | Packages and manifest versions |
| --- | --- |
| Core | `react` and `react-dom` ^19.2.3, `@codemirror/commands` ^6.11.2, `@codemirror/state` ^6.7.6, `@codemirror/view` ^6.44.2, `@replit/codemirror-vim` ^6.4.0 |
| Build and analysis | `vite` ^6.2.0, `@vitejs/plugin-react` ^5.0.0, `typescript` ~5.8.2, `tailwindcss` ^3.4.1, `postcss` ^8.5.8, `autoprefixer` ^10.4.27, `knip` ^6.49.0, `fallow` ^3.50.0 |
| Tests | Node `node:test` and `node:assert/strict`, `fast-check` ^4.11.0 |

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
| `docs/`, `resources/` | Curriculum and narrative design, official Neovim reference copies, and provenance. |
| `docs/neovim-protocol-artwork/` | Supplied chapter banners and mission stills. The app bundles the three chapter WebPs used by `LevelIntro.tsx` and the porter still used by `LevelComplete.tsx`. |
| `dist/`, `graphify-out/` | Ignored build output and local code graph. |

## Code Style Conventions

Components are PascalCase `.tsx` files. Utilities are camelCase `.ts` files, generally with named exports and colocated `.test.mjs` files. The active React and utility modules generally use two-space indentation and semicolons. Objective and operation variants use discriminated types.

## Modularity Practices

`App.tsx` maps campaign status to screens. It starts loading `PlayingScreen` and CodeMirror after the player leaves the landing screen; the playing route shows a loading state or a reload action if the editor chunk fails to load.

`GameContext.tsx` applies transitions and ticks the countdown during timed play. `utils/levels.ts` resets each attempt. The landing action opens Mission 1's briefing. `LevelIntro.tsx` keeps the Command Reference visible and adds a static banner for Missions 1, 6, and 11. `VimEditor.tsx` connects editor events to validation, virtual files, and window policy. `EditorPanels.tsx` shows live checklist progress and active hints in Missions 1–3, alongside draft feedback, without taking editor focus. Later missions retain their current checklist and intercept. `StatusBar.tsx` shows the active limit.

## Data Architecture

`src/data/constants.ts` orders 15 missions in three Chapters and sets filenames and limits. `constants_static.ts` supplies content, hints and the completion evidence for each mission. Attempts own their edits, counters and progress.

Missions 1–3 evaluate the current document with `openingOutcomes.ts` as it changes. `DraftOutcome` reports readiness, feedback, and checklist steps. Undo can reopen a step. `openingPermissions.ts` checks artifact changes; `VimEditor.tsx` applies the early mode gates and records demonstrated edits only after the accepted change. `guidedActions.ts` tracks declared Ex-command sequences, such as Mission 1's `:help rook` then `:helpc` or `:q`. A valid `:w` requires the current outcome, the assessed edits, and the demonstrated actions, not a checklist count. The debrief separates observed actions from commands to review. Missions 4–15 retain the sequential task model in `validateTasks.ts`; completed checks remain recorded. [The campaign review](../../docs/LEVEL.md) distinguishes the playable version from proposed changes. Proposed read-only missions would confirm discoveries without a dummy write; the current app still completes on `:w`.

Missions 6–9 offer untimed play in the briefing and after a timeout. Either retry option starts with the same mission's original files, unchecked objectives, and reset counters; the untimed recovery opens the editor directly. Untimed play keeps the same objectives and progression. Missions 11–15 cap keystrokes; Tab and Shift+Tab do not spend that budget. Reloading the browser returns to the start of the campaign.

## Cross-Cutting Concerns

No accounts, auth, secrets, telemetry layer, or runtime content generation. Mission file errors and limit failures appear in the UI. The simulator exposes a read-only local help window: `:help` opens the contents, `:help rook` opens Rook's field note, and `:helpc` or `:q` closes it. `helpTopics.ts` owns the authored help pages. The in-memory subset also covers file and window commands. The split lesson teaches `:wincmd h` and `:wincmd l` rather than requiring the browser-reserved Ctrl+W chord; see [the behavior audit](../../docs/NEOVIM_BEHAVIOR_AUDIT.md).

The terminal shell manages focus on screen transitions. Objective completion, command feedback, and low-limit warnings use polite live regions; timer ticks are not live announcements. [DESIGN.md](../../DESIGN.md) points to [the full design](../../.impeccable/design-full.md) and [its token and snippet sidecar](../../.impeccable/design.json).

## Service Communication

No application API or backend. The HTML entry requests Google Fonts; gameplay does not depend on that response.

## Test Coverage

- Overall line coverage: not measured.
- `node:test` examples and fast-check properties cover print-queue, handoff-register and sorting outcomes and their draft progress, ordered tasks, split commands, attempt transitions, early writes, mission limits, window routing, and virtual-file operations.
- `npm test` has no browser suite. Editor chunk loading, keyboard focus, and rendered layout require browser verification.

## Entry Points

- `index.html` → `src/main.tsx` → `src/App.tsx`.
- `package.json` defines `npm run dev`, `npm test`, `npm run build`, and the analysis scripts. `vite.config.ts` uses relative asset URLs for static hosting. No environment setup is required.
- [`.github/workflows/ci.yml`](../../.github/workflows/ci.yml) checks pull requests and pushes to `main`. Passing `main` builds deploy to GitHub Pages and retain the `/preview/` snapshot from `gh-pages`.

## Changed Files

Delta against `c78978b`, including the working tree:

- Guidance: `AGENTS.md`, `README.md`, `GLOSSARY.md`, and `docs/{GAMEPLAY_DESIGN,LEARNING_DESIGN,LEVEL,NARRATIVE_DESIGN,STORY_ARC,TASK_VALIDATION}.md`.
- Presentation: `src/components/narrative/{LevelIntro,LevelComplete}.tsx`, `src/components/vim/{EditorPanels,VimEditor}.tsx`, and the artwork set under `docs/neovim-protocol-artwork/`.
- Content and evidence: `src/data/{constants,constants_static}.ts`, `src/types/index.ts`, and `src/utils/{openingOutcomes.ts,openingOutcomes.test.mjs,openingPermissions.ts}`.

No new framework, architectural directory, dependency swap, or authentication pattern. The artwork archive and local review screenshots are not application inputs.

## Last Scanned

2026-11-29T18:23:29Z
