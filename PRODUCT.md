# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

New Neovim users who want to build muscle memory before editing real files. Play is designed around a physical keyboard; touch-only play is not a requirement.

## Product Purpose

Teach editing actions players can apply in real Neovim. The cyberpunk campaign motivates practice; finishing the story is not a substitute for learning the keys.

## Positioning

A fixed, 15-mission campaign teaches Neovim through observable editing outcomes, not a reference quiz. The first episode starts with help and basic editing, the second introduces timed practice, and the third limits keystrokes.

## Operating Context

Players read a briefing, use Vim keys to edit mission files, then write with `:w` to submit completed objectives. The game runs in a browser without an account, API key, or runtime AI service. Files and progress are held in memory; reloading restarts the campaign.

## Capabilities and Constraints

- The simulator supports a documented subset of Neovim in a mission sandbox. It cannot edit host files, and its local help window is not the full manual.
- Each mission has hand-authored content and objectives. Changes to the curriculum must preserve the correspondence between the action taught and the outcome validated.
- Use [GLOSSARY.md](GLOSSARY.md) for domain terms and [docs/LEVEL.md](docs/LEVEL.md) for the curriculum.

## Brand Commitments

Neovim Protocol: 2015 uses a fixed cyberpunk investigation. Ghost searches for the missing Echo. Preserve the staged reveals; do not spoil the conclusion in the introduction.

## Evidence on Hand

- [Runnable campaign](README.md), [learning design](docs/LEARNING_DESIGN.md), and [official reference sources](resources/neovim-reference/SOURCES.md).
- [Objective validation](docs/TASK_VALIDATION.md) and [simulator behavior audit](docs/NEOVIM_BEHAVIOR_AUDIT.md).

## Product Principles

1. Teach real editing actions and document where the simulator differs.
2. Introduce skills before applying time or keystroke pressure.
3. Keep mistakes safe inside the current mission and make retries straightforward.
4. Use story as motivation without interrupting keyboard practice.
