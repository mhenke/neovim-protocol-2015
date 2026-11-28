# Project Documentation
> Generated: 2026-11-28T02:20:04Z | Latest scan: DELTA (native fallback)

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

`App.tsx` maps campaign status to screens. It starts loading `PlayingScreen` and CodeMirror after the player leaves the landing screen; the playing route shows a loading state or a reload action if the editor chunk fails to load.

`GameContext.tsx` applies mission transitions and ticks the timer. `utils/levels.ts` resolves static mission data and resets attempt state. `VimEditor.tsx` owns the CodeMirror lifecycle and connects editor events to `validateTasks.ts`, `virtualFiles.ts`, `editorState.ts`, and `windowCommands.ts`. `EditorPanels.tsx` renders contextual objective hints and separately scrollable editor and help windows.

## Data Architecture

`constants.ts` orders 15 missions across three episodes and sets their file names and limits. `constants_static.ts` supplies initial content and objective definitions by mission ID. A [mission attempt](../../GLOSSARY.md#language) owns objective progress, virtual file changes, and usage of its time or keystroke budget.

An objective remains complete within the attempt once met. `:w` writes the current virtual file even if objectives are incomplete; it advances the mission only when all are complete. Retry starts the same mission with its original files, unchecked objectives, and reset counters. Browser reload returns to the start of the campaign.

## Cross-Cutting Concerns

No accounts, auth, secrets, telemetry layer, or runtime content generation. Mission file errors and limit failures appear in the UI. The simulator exposes read-only local help and a sandboxed subset of file and window commands; see [the behavior audit](../../NEOVIM_BEHAVIOR_AUDIT.md).

The terminal shell preserves keyboard focus through screen transitions. The first briefing points to the local help window; objective completions and command feedback use live regions. [DESIGN.md](../../DESIGN.md) records the visual tokens, responsive workspace, and reduced-motion behavior.

## Service Communication

No application API or backend. The HTML entry requests Google Fonts; gameplay does not depend on that response.

## Test Coverage

- Overall line coverage: not measured.
- Example and seeded fast-check tests cover objectives, campaign transitions, input and mission limits, window routing, and virtual-file operation sequences against an independent `Map` model.
- `npm test` has no browser suite. Editor chunk loading, keyboard focus, and rendered layout require browser verification.

## Entry Points

- `index.html` → `src/main.tsx` → `src/App.tsx`.
- `package.json` defines `npm run dev`, `npm test`, `npm run build`, and the analysis scripts. `vite.config.ts` uses relative asset URLs for static hosting. No environment setup is required.
- [`.github/workflows/ci.yml`](../../.github/workflows/ci.yml) checks pull requests and pushes to `main`. Passing `main` builds deploy to GitHub Pages and retain the `/preview/` snapshot from `gh-pages`.

## Changed Files

46 scan inputs from `HEAD~1` through the working tree at `625b3d7`: 44 tracked paths and 2 untracked design files. This excludes the generated scan and checkpoint.

- **Documentation and guidance:** `.github/copilot-instructions.md`, `.impeccable/design.json`, `AGENTS.md`, `DESIGN.md`, `NEOVIM_BEHAVIOR_AUDIT.md`, `PRODUCT.md`, `README.md`, `TASK_VALIDATION.md`, `docs/LEARNING_DESIGN.md`, `docs/LEVEL.md`
- **Entry point and terminal shell:** `index.html`, `src/App.tsx`, `src/components/layout/StatusBar.tsx`, `src/components/layout/TerminalLayout.tsx`, `src/index.css`
- **Narrative:** `src/components/narrative/EpisodeComplete.tsx`, `src/components/narrative/EpisodeIntro.tsx`, `src/components/narrative/GameComplete.tsx`, `src/components/narrative/GameIntro.tsx`, `src/components/narrative/LevelComplete.tsx`, `src/components/narrative/LevelIntro.tsx`, `src/services/narrativeService.ts`
- **Screen adapters:** `src/components/screens/EpisodeCompleteScreen.tsx`, `src/components/screens/EpisodeIntroScreen.tsx`, `src/components/screens/GameOverScreen.tsx`, `src/components/screens/PlayingScreen.tsx`
- **Shared UI:** `src/components/shared/Button.tsx`, `src/components/shared/GlitchText.tsx`, `src/components/ui/CharacterPortrait.tsx`, `src/components/ui/NarrativeText.tsx`, `src/components/ui/StoryPanel.tsx`
- **Mission state and editor:** `constants_static.ts`, `src/components/vim/EditorPanels.tsx`, `src/components/vim/VimEditor.tsx`, `src/contexts/GameContext.tsx`, `src/types/index.ts`
- **Utilities and tests:** `src/utils/editorState.test.mjs`, `src/utils/editorState.ts`, `src/utils/levels.test.mjs`, `src/utils/levels.ts`, `src/utils/validateTasks.test.mjs`, `src/utils/validateTasks.ts`, `src/utils/virtualFiles.test.mjs`, `src/utils/virtualFiles.ts`, `src/utils/windowCommands.test.mjs`, `src/utils/windowCommands.ts`

## Last Scanned

2026-11-28T17:47:28Z
