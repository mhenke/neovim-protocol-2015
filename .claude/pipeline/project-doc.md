# Project Documentation
> Generated: 2026-11-29T01:13:57Z | Latest scan: DELTA (native fallback; existing Graphify index used for orientation)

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
| `dist/`, `graphify-out/` | Ignored build output and local code graph. |

## Code Style Conventions

Components are PascalCase `.tsx` files. Utilities are camelCase `.ts` files, generally with named exports and colocated `.test.mjs` files. The active React and utility modules generally use two-space indentation and semicolons. Objective and operation variants use discriminated types.

## Modularity Practices

`App.tsx` maps campaign status to screens. It starts loading `PlayingScreen` and CodeMirror after the player leaves the landing screen; the playing route shows a loading state or a reload action if the editor chunk fails to load.

`GameContext.tsx` applies mission transitions and ticks the countdown only during a timed attempt. `utils/levels.ts` resolves static mission data and resets attempt state; every mission opens its objective briefing directly, without an extra episode-intro screen. `VimEditor.tsx` owns the CodeMirror lifecycle and connects editor events to `validateTasks.ts`, `virtualFiles.ts`, `editorState.ts`, and `windowCommands.ts`. Objective checks use CodeMirror's document snapshot and only convert the whole buffer to a string for text-content checks. `EditorPanels.tsx` presents the active objective and its hint, the optional full checklist, the signal intercept, and the editor and help windows. `StatusBar.tsx` shows the active countdown or remaining keystroke budget.

## Data Architecture

`src/data/constants.ts` orders 15 missions across three episodes and sets their file names and limits. `src/data/constants_static.ts` supplies initial content (including deterministic Level 1 perimeter carrier-noise telemetry ending at `RD_SECTOR_TRACE`) and objective definitions by mission ID. A [mission attempt](../../GLOSSARY.md#language) owns objective progress, virtual file changes, and usage of its time or keystroke budget.

Objectives validate sequentially from the first incomplete objective (with already-satisfied buffer edits cascading once reached) and remain complete once met. Completing an objective can reveal a signal intercept. `:w` writes the current virtual file; an early write names the next objective without submitting the mission. A successful submission opens the mission debrief, which shows the recovered transmission, attempt statistics, and curriculum commands to review, not a record of commands mastered.

Missions 6–9 offer untimed play in the briefing and after a timeout. Either retry option starts with the same mission's original files, unchecked objectives, and reset counters; the untimed recovery opens the editor directly. Untimed play keeps the same objectives and progression. Missions 11–15 cap keystrokes; Tab and Shift+Tab do not spend that budget. Reloading the browser returns to the start of the campaign.

## Cross-Cutting Concerns

No accounts, auth, secrets, telemetry layer, or runtime content generation. Mission file errors and limit failures appear in the UI. The simulator exposes a read-only local help window (`:help nvim`) and an in-memory subset of file and window commands. The split lesson teaches `:wincmd h` and `:wincmd l` rather than requiring the browser-reserved Ctrl+W chord; see [the behavior audit](../../docs/NEOVIM_BEHAVIOR_AUDIT.md).

The terminal shell manages focus on screen transitions. Objective completion, command feedback, and low-limit warnings use polite live regions; timer ticks are not live announcements. [DESIGN.md](../../DESIGN.md) points to [the full design](../../.impeccable/design-full.md) and [its token and snippet sidecar](../../.impeccable/design.json).

## Service Communication

No application API or backend. The HTML entry requests Google Fonts; gameplay does not depend on that response.

## Test Coverage

- Overall line coverage: not measured.
- 42 `node:test` cases (examples and seeded fast-check properties) cover ordered and cascading objective validation, split command validation, campaign transitions including untimed recovery, early writes and submission, input and mission limits, window routing, and virtual file operations against an independent `Map` model. The count is from source declarations, not a test run.
- `npm test` has no browser suite. Editor chunk loading, keyboard focus, and rendered layout require browser verification.

## Entry Points

- `index.html` → `src/main.tsx` → `src/App.tsx`.
- `package.json` defines `npm run dev`, `npm test`, `npm run build`, and the analysis scripts. `vite.config.ts` uses relative asset URLs for static hosting. No environment setup is required.
- [`.github/workflows/ci.yml`](../../.github/workflows/ci.yml) checks pull requests and pushes to `main`. Passing `main` builds deploy to GitHub Pages and retain the `/preview/` snapshot from `gh-pages`.

## Changed Files

44 changed files in the live tree compared with `d931891` (`HEAD~1`), including the working tree on top of `c23c640` and counting each rename once. This excludes the scan document itself.

- **Project guidance:** root and Copilot agent instructions, `README.md`.
- **Product and presentation:** `PRODUCT.md`, `DESIGN.md`, `.impeccable/{design-full.md,design.json}`, `src/index.css`.
- **Curriculum and narrative docs:** `docs/{LEARNING_DESIGN,LEVEL,NARRATIVE_DESIGN,NEOVIM_BEHAVIOR_AUDIT,STORY_ARC,TASK_VALIDATION}.md`.
- **Shell and campaign state:** `src/{App.tsx,contexts/GameContext.tsx,types/index.ts}`, `src/components/layout/{StatusBar,TerminalLayout}.tsx`.
- **Story and screens:** `src/components/narrative/{EpisodeComplete,EpisodeFrame,GameComplete,GameIntro,LevelComplete,LevelIntro}.tsx`, `src/components/screens/{BriefingScreen,GameOverScreen,LevelCompleteScreen,PlayingScreen}.tsx`, and `Button.tsx` and `GlitchText.tsx` moved from `shared/` to `ui/`.
- **Editor, curriculum, and validation:** `src/components/vim/{EditorPanels,VimEditor}.tsx`, the two curriculum modules moved into `src/data/`, and `src/utils/{editorState,levels,validateTasks}.ts` with their three colocated tests.
- **Build settings:** `tsconfig.json`, `vite.config.ts`.

The UI and curriculum moves are already reflected in the previous scan. No new framework, dependency swap, service layer, or authentication model was detected.

## Last Scanned

2026-11-29T01:13:57Z
