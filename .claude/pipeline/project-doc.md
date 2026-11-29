# Project Documentation
> Updated: 2026-11-29T22:20:44Z | Mode: DELTA (native tools)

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
| `src/hooks/` | React hooks for viewport/input gating and CRT effects. |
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

Editor rules that do not depend on React or CodeMirror live in `utils/vimEditorRules.ts`, `utils/statusMetrics.ts`, and `utils/objectivePanels.ts` with colocated tests; `VimEditor.tsx`, `StatusBar.tsx`, and `EditorPanels.tsx` own only the integration and presentation.

`GameContext.tsx` applies transitions and ticks the countdown during timed play. A Mission Submission files one case file entry through the pure `utils/caseFile.ts` helper, keyed by Mission number; `MissionComplete.tsx` shows the record in the debrief and replay replaces that Mission's entry. It also restores and saves a validated snapshot through `utils/sessionStorage.ts`, so editor buffers, tasks, cursor, and the case file survive a refresh within the same Mission Attempt. `utils/missions.ts` resets each attempt. The landing action opens Mission 1's briefing. `MissionIntro.tsx` carries the briefing with chapter artwork for Missions 1, 6, and 11; `EditorPanels.tsx` provides the collapsed Command Reference for all 15 missions. `VimEditor.tsx` connects editor events to validation, virtual files, and window policy. `EditorPanels.tsx` shows live checklist progress alongside draft feedback without taking editor focus. Later missions retain their current checklist and intercept. `StatusBar.tsx` shows the active limit, campaign progress, and a keyboard-accessible case-file dialog that reads the same filed entries without leaving the attempt; fixed-height message rails keep the editor layout stable. The finale replay button needs a second press and warns that filed evidence stays.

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

- Overall coverage from `npm test` (c8): 100% statements and lines, 95.92% branches, 100% functions.
- `node:test` examples and fast-check properties cover print-queue, handoff-register and sorting outcomes and their draft progress, ordered tasks, split commands, attempt transitions, early writes, mission limits, window routing, virtual-file operations, guided actions, and persisted attempt snapshots.
- `npm run test:e2e` runs 17 Playwright tests against `http://localhost:3000/`: briefing presentation, chapter artwork geometry, the editor Command Reference, Mission 1 happy paths and rejection paths, case-file filing and refresh, the in-editor case-file dialog, all 15 mission briefings opening the editor, the Mission 5 → Chapter 2 handoff, and refresh/resume of a mid-Mission Attempt.
- Editor chunk loading, keyboard focus, help windows, and rendered layout beyond Mission 1 still require browser verification.

## Entry Points

- `index.html` → `src/main.tsx` → `src/App.tsx`.
- `package.json` defines `npm run dev` (`vite --base /`), `npm test`, `npm run test:e2e`, `npm run build`, and the analysis scripts. `vite.config.ts` pins `/neovim-protocol-2015/` for production and Pages; local dev and Playwright use the URL root. No environment setup is required.
- [`.github/workflows/ci.yml`](../../.github/workflows/ci.yml) checks pull requests and pushes to `main`. Passing `main` builds deploy to GitHub Pages and retain the `/preview/` snapshot from `gh-pages`.

## Changed Files

Delta after `c8da73d` (commits `b09a4db` and the complexity refactor):

- Complexity: `VimEditor.tsx`, `StatusBar.tsx`, and `EditorPanels.tsx` now call tested pure helpers in `utils/{vimEditorRules,statusMetrics,objectivePanels}.ts`; Fallow's above-threshold functions fell from 27 to 25, with no behaviour or DOM changes.
- Glossary alignment: `MissionIntro.tsx` copy, `.github/copilot-instructions.md`, and `.impeccable/design-{full.md,json}` use Chapter/Mission and `MISSION` wording.
- Case file: filed once per Mission Submission from completed Task evidence and observed discoveries, stored with the validated session, shown in the Mission Debrief and an in-editor dialog, and documented as a glossary term. The campaign intro and finale keep their canonical story; no missing case artwork is referenced.

Older delta across `c5031a2..` (commits `55d2ec9`, `c8da73d`):

- Browser coverage: new `e2e/campaign.spec.ts` covers all 15 briefings, the Mission 5 → Chapter 2 handoff, refresh/resume, and banner geometry; `.claude/pipeline/project-doc.md` records the result.
- Housekeeping: `recon2.tmp.cjs`, `recon3.tmp.cjs`, and `recon4.tmp.cjs` were deleted; no runtime code depended on them.
- Glossary alignment: `MissionIntro.tsx` now says "Mission Limit" instead of "Timed challenge"; `.github/copilot-instructions.md` says "static mission content"; `.impeccable/design-full.md` and `.impeccable/design.json` use Chapter/Mission wording and the `MISSION` display prefix.

The earlier Episode → Chapter and Level → Mission renames are recorded in the architecture sections above. No new framework, directory pattern, auth, or session pattern; `sessionStorage.ts` still migrates legacy `level`/`EPISODE_COMPLETE` keys. AGENTS.md unchanged.

## Last Scanned

2026-11-29T21:29:38Z
