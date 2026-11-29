# AGENTS.md — Neovim Protocol: 2015
> Change architecture guardrails only with maintainer approval.

Keep the 15-mission campaign deterministic, client-only, and playable by keyboard. Ship without accounts, credentials, or runtime content generation.

## Find the right reference

- **Architecture or module ownership:** Query the in-project Graphify graph first when it exists. Use the [project scan](.claude/pipeline/project-doc.md) for the architecture map.
- **Product scope or input requirements:** Read [PRODUCT.md](PRODUCT.md).
- **Domain names:** Use [GLOSSARY.md](GLOSSARY.md) for campaign and editor terms.

## Change

- **Gameplay:** For an opening, Chapter transition, or Mission redesign, start with [gameplay design](docs/GAMEPLAY_DESIGN.md). Establish Ghost’s decision and its visible consequence before selecting a command to teach.
- **Mission design:** Use [the mission map](docs/LEVEL.md) for placement and continuity. Change the affected briefing, starting files, and debrief together so the next Mission picks up what Ghost discovered.
- **Learning:** Use [learning design](docs/LEARNING_DESIGN.md) to map skills to the encounter. Guide the first use; let the player choose the method on the next problem.
- **Validation:** Use [technical validation](docs/TASK_VALIDATION.md) for evidence and edge cases. Accept equivalent solutions to an outcome. Require a particular action only when the Mission explicitly teaches and assesses that action; credit a technique only when observed.
- **Vim commands, files, or windows:** CodeMirror owns Vim input; `VimEditor.tsx` integrates it with React. Keep mission loading, validation, virtual files, and window policy in `src/utils/`. Preserve unsaved buffers across file switches. Resolve Ex file arguments only within the mission’s virtual file set, never as host paths or shell commands. Consult the [behavior audit](docs/NEOVIM_BEHAVIOR_AUDIT.md) for simulator differences; verify current behavior in CodeMirror before acting on a historical finding.
- **Screens, layout, or focus:** Read [DESIGN.md](DESIGN.md). `App.tsx` selects screens. Screen components own presentation and actions. `GameContext` owns campaign transitions and timing. Keep keyboard focus visible when entering a mission, opening help, or closing a split.
- **Narrative:** Use [narrative design](docs/NARRATIVE_DESIGN.md) for voices and how evidence reaches the player. Use [the story arc](docs/STORY_ARC.md) to check what Ghost can know at each reveal.
- **Reference assets:** Cite the official source in [the reference inventory](resources/neovim-reference/SOURCES.md). Check redistribution rights separately.
- **Shared TypeScript modules:** Use named exports. Give distinct result variants an explicit discriminant.

## Check and publish

- **Application changes:** Run the affected `node:test` files. Use `npm test` for curriculum-wide changes. Run `npx tsc --noEmit` and `npm run build`. Add a focused regression test for new edge cases. Use `package.json` for the supported Node version.
- **Editor or screen changes:** Play the changed flow with real keyboard input. Check relevant cases: `:w` before and after objective completion, read-only help and focus, dirty quit, split routing, retries, and Chapter boundaries. For a redesigned Mission, also try a plausible wrong solution and an alternative valid one.
- **Source changes:** Refresh the local graph with `npm run graphify:update`.
- **Structural changes:** Run Knip and Fallow. Report retained findings without suppressing them.
- **Deployment:** Read [README.md](README.md) for the Pages workflow and preview snapshot.