# AGENTS.md — Neovim Protocol: 2015
> Change architecture guardrails only with maintainer approval.

Keep the 15-mission campaign deterministic, client-only, and playable by keyboard. Ship without accounts, credentials, or runtime content generation.

## Find the right reference

- **Architecture or module ownership:** Query the in-project Graphify graph first when it exists. Use the [project scan](.claude/pipeline/project-doc.md) for the architecture map.
- **Product scope or input requirements:** Read [PRODUCT.md](PRODUCT.md).
- **Domain names:** Use [GLOSSARY.md](GLOSSARY.md) for campaign and editor terms.

## Change

- **Curriculum or objectives:** `constants.ts` sets mission order, files, and limits. `constants_static.ts` defines the briefings, initial text, and objectives. Update an objective and its validator together when the required action changes. Write the required action in the objective and the key or command in its hint. Update [TASK_VALIDATION.md](TASK_VALIDATION.md) and [the curriculum map](docs/LEVEL.md).
- **Vim commands, files, or windows:** Let CodeMirror handle Vim input. `VimEditor.tsx` integrates CodeMirror with React. Keep mission loading, objective validation, virtual files, and window policy in `src/utils/`. Preserve unsaved buffers when switching files. Interpret Ex file arguments only as names in the mission's virtual file set, never as host paths or shell commands. For simulator behavior changes, read and update [NEOVIM_BEHAVIOR_AUDIT.md](NEOVIM_BEHAVIOR_AUDIT.md).
- **Screens, layout, or focus:** Read [DESIGN.md](DESIGN.md). `App.tsx` selects screens. Screen components own presentation and actions. `GameContext` owns campaign transitions and timing. Keep keyboard focus visible when entering a mission, opening help, or closing a split.
- **Story or dialogue:** Read [the narrative design](docs/NARRATIVE_DESIGN.md) and [the story arc](docs/STORY_ARC.md). Preserve when each reveal appears.
- **Reference assets:** Cite the official source in [the reference inventory](resources/neovim-reference/SOURCES.md). Check redistribution rights separately.
- **Shared TypeScript modules:** Use named exports. Give distinct result variants an explicit discriminant.

## Check and publish

- **Application changes:** Run the affected `node:test` files. Use `npm test` for curriculum-wide changes. Run `npx tsc --noEmit` and `npm run build`. Add a focused regression test for new edge cases. Use `package.json` for the supported Node version.
- **Editor or screen changes:** Play the changed flow with real keyboard input. Check relevant cases: `:w` before and after objective completion, read-only help and focus, dirty quit, split routing, retries, and episode boundaries. Unit tests do not establish that CodeMirror emits the expected command or moves focus correctly.
- **Source changes:** Refresh the local graph with `npm run graphify:update`.
- **Structural changes:** Run Knip and Fallow. Report retained findings without suppressing them.
- **Deployment:** Follow [README.md](README.md) for the Pages setup. Pushing source does not publish a new `gh-pages` build.