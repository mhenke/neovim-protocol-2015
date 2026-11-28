# Project Documentation
> Generated: 2026-11-28T02:20:04Z | Mode: FULL (native)

## Tech Stack

- Runtime: Browser for gameplay; Node.js 22.18+ for tooling and tests.
- Language and UI: TypeScript 5.8, React 19, Vite 6, Tailwind CSS and custom CSS.
- Editor: CodeMirror 6 with `@replit/codemirror-vim`.
- State: React context for campaign state; CodeMirror and in-memory maps for editing. No database.

## Dependencies

| Group | Packages and manifest versions |
| --- | --- |
| Core | `react` and `react-dom` ^19.2.3, `codemirror` ^6.0.2, `@codemirror/state` ^6.7.6, `@replit/codemirror-vim` ^6.4.0 |
| Build and analysis | `vite` ^6.2.0, `@vitejs/plugin-react` ^5.0.0, `typescript` ~5.8.2, `tailwindcss` ^3.4.1, `@tailwindcss/postcss` ^4.2.2, `knip` ^6.49.0, `fallow` ^3.50.0 |
| Tests | Node `node:test` and `node:assert/strict`, `fast-check` ^4.11.0 |

## Architecture Pattern

Client-only single-page game. React selects the campaign screen and manages timing and progression. CodeMirror handles editing and Vim input; the application adds mission-specific Ex commands and objective checks. Static curriculum and narrative data replace the former runtime generation path.

## Folder Structure

| Location | Purpose |
| --- | --- |
| `src/components/screens/` | Campaign screens and their actions. |
| `src/components/vim/` | CodeMirror integration and mission panels. |
| `src/components/{layout,narrative,shared,ui}/` | Terminal layout, story views, and shared widgets. |
| `src/contexts/`, `src/types/` | Campaign state and domain contracts. |
| `src/utils/` | Mission loading, objective validation, virtual file and window policy, and colocated tests. |
| `src/services/` | Static narrative lookup. |
| `docs/`, `resources/` | Curriculum and narrative design, official Neovim reference copies, and provenance. |
| `dist/`, `graphify-out/` | Ignored build output and local code graph. |

## Code Style Conventions

Components are PascalCase `.tsx` files. Utilities are camelCase `.ts` files, generally with named exports and colocated `.test.mjs` files. The active React and utility modules generally use two-space indentation and semicolons. Objective and operation variants use discriminated types.

## Modularity Practices

`App.tsx` maps game status to screens. `GameContext.tsx` applies mission transitions and ticks the timer; `utils/levels.ts` resolves static mission data and reset state. `VimEditor.tsx` owns the CodeMirror lifecycle and connects editor events to `validateTasks.ts`, `virtualFiles.ts`, `editorState.ts`, and `windowCommands.ts`.

## Data Architecture

`constants.ts` orders the 15 missions across three episodes and holds file names and limits. `constants_static.ts` supplies initial content and objective definitions by mission ID. An objective remains complete after its condition is met; `:w` submits only when all are complete. Virtual files and unsaved buffers exist only for the current mission. Browser reload resets the campaign.

## Cross-Cutting Concerns

No accounts, auth, secrets, telemetry layer, or runtime content generation. Mission file errors and limit failures appear in the UI. The simulator exposes read-only local help and a sandboxed subset of file and window commands; see [the behavior audit](../../NEOVIM_BEHAVIOR_AUDIT.md).

## Service Communication

No application API or backend. Gameplay does not depend on a service response. Styles and the HTML entry reference Google Fonts; these are asset requests, not a gameplay service.

## Test Coverage

- Overall line coverage: not measured.
- Example and seeded fast-check tests cover objectives, campaign transitions, input and mission limits, window routing, and virtual-file operation sequences against an independent `Map` model.
- CodeMirror integrations, focus, and rendered layouts require browser verification; no browser suite is part of `npm test`.

## Entry Points

- `index.html` → `src/main.tsx` → `src/App.tsx`.
- `package.json` defines `npm run dev`, `npm test`, `npm run build`, and the analysis scripts. `vite.config.ts` uses relative asset URLs for static hosting. No environment setup is required.
- `.github/workflows/ci.yml` tests, type-checks, and builds changes targeting `main`. Passing `main` builds deploy to GitHub Pages and retain the existing `/preview/` snapshot from `gh-pages`.

## Last Scanned

2026-11-28T02:20:04Z
