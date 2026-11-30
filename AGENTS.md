# AGENTS.md — Neovim Protocol: 2015
> Change architecture guardrails only with maintainer approval.

Keep the 15-mission campaign deterministic, client-only, and playable by keyboard. Ship without accounts, credentials, or runtime content generation.

## Find the right reference

- **Architecture or module ownership:** Query the in-project Graphify graph first when it exists. Use the [project scan](.claude/pipeline/project-doc.md) for the architecture map.
- **Product scope or input requirements:** Read [PRODUCT.md](PRODUCT.md).
- **Domain names:** Use [GLOSSARY.md](GLOSSARY.md) for campaign and editor terms.

## Change a Mission

1. **Gameplay:** Before changing an objective, required action, outcome, or Chapter transition, read [gameplay design](docs/GAMEPLAY_DESIGN.md). Define what Rook needs, which artifact Rook uses, what changes visibly, and why that result matters before choosing a command to teach.
2. **Continuity:** Check the affected entry in the [mission map](docs/LEVEL.md). Distinguish playable behavior from proposals. Update the briefing, starting files, and debrief together when their facts change; check that the next Mission uses the lead Rook earned.
3. **Learning:** Use the [learning progression](docs/LEARNING_DESIGN.md#foundation--efficiency--mastery) when changing a checklist or introducing a command. Explain new techniques on first use and leave familiar techniques as reminders. Mission 15 uses previously taught skills.
4. **Validation:** Use [technical validation](docs/TASK_VALIDATION.md) when changing task evidence or submission. Accept equivalent solutions to Outcome Tasks; require a specific action only for an Action Task. Verify the Mission Outcome independently of checklist progress.
5. **Content location:** Keep curriculum config in `src/data/constants.ts`, narrative and content in `src/data/constants_static.ts`, and flow in `src/App.tsx` + `GameContext`. `resolveMissionLoad` assembles them. Put per-Mission facts in data; reuse the shared intro, editor, and debrief screens instead of adding per-Mission screens.

## Change the simulator or presentation

- **Vim commands, files, or windows:** CodeMirror owns Vim input; `VimEditor.tsx` integrates it with React. Keep mission loading, validation, virtual files, and window policy in `src/utils/`. Preserve unsaved buffers across file switches. Resolve Ex file arguments only within the mission’s virtual file set, never as host paths or shell commands. Consult the [behavior audit](docs/NEOVIM_BEHAVIOR_AUDIT.md) for simulator differences; verify current behavior in CodeMirror before acting on a historical finding.
- **Screens, layout, or focus:** Read [DESIGN.md](DESIGN.md). `App.tsx` selects screens. Screen components own presentation and actions. `GameContext` owns campaign transitions, timing, and the validated snapshot that resumes the current Mission Attempt after refresh. Keep keyboard focus visible when entering a mission, opening help, or closing a split.
- **Narrative:** Read [narrative design](docs/NARRATIVE_DESIGN.md) for dialogue, evidence delivery, and pacing. Check the [story arc](docs/STORY_ARC.md) before moving or adding a reveal.
- **Cinematic artwork:** Check [placement and spoilers](docs/NARRATIVE_DESIGN.md#cinematic-artwork) before adding or moving a still. Use existing narrative screens and keep keyboard controls immediately available.
- **Neovim reference assets:** Cite the official source in the [reference inventory](resources/neovim-reference/SOURCES.md). Check redistribution rights separately.
- **Shared TypeScript modules:** Use named exports. Give distinct result variants an explicit discriminant.

## Audit and evidence

- **Platform scope first:** This product is keyboard-only on desktop. When auditing, confirm the target platform before scoring responsive or touch dimensions; skip mobile/touch findings for keyboard-only surfaces and note the exemption.
- **Show your work on evidence:** When interpreting logs, relay records, or other evidence for the user, state the reasoning explicitly (e.g., "NODE-04 has the only OUT/BACK pair; NODE-09 is playback") rather than giving the answer alone. Misreads are catchable only when the reasoning is visible.

## Check and publish

- **Application changes:** Run the affected `node:test` files. Use `npm test` for curriculum-wide changes. Run `npx tsc --noEmit` and `npm run build`. Add a focused regression test for new edge cases. Use `package.json` for the supported Node version.
- **Playwright tests:** Cover every editor/screen change with Playwright tests that include both happy-path and not-happy-path cases (rejected edits, incomplete drafts, undo, insert lock, read-only help, dirty quit, retries). Run `npm run test:e2e`.
- **Editor or screen changes:** Play the changed flow with real keyboard input. Check relevant cases: `:w` before and after objective completion, undo that reopens an Outcome Task, read-only help and focus, dirty quit, split routing, retries, and Chapter boundaries. For a redesigned Mission, also try a plausible wrong solution and an alternative valid one. For resume changes, refresh mid-Mission and verify restored buffers, tasks, cursor, and that a retry starts fresh.
- **Source changes:** Refresh the local graph with `npm run graphify:update`.
- **Structural changes:** Run Knip and Fallow. Report retained findings without suppressing them.
- **Deployment:** Read [README.md](README.md) for the Pages workflow and preview snapshot. `vite.config.ts` pins the `/neovim-protocol-2015/` base path for production/Pages; `npm run dev` overrides it with `--base /` so localhost serves at the root. Playwright uses the root `baseURL` too; check built asset URLs keep the prefix.
