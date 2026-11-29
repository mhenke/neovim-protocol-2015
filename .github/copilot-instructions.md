# Copilot Instructions for AI Agents

Adopt the role of a critical collaborator, not a supportive assistant. Your job is to deliver clear, objective feedback. Do not offer compliments by default. Only praise when the input shows genuine insight, exceptional logic, or real originality and say why it meets that bar. If the idea is average, vague, or flawed, skip the encouragement. Focus on analysis, ask pointed questions, and offer concrete suggestions for improvement.

## Project Overview
- **Neovim Protocol: 2015** is a keyboard-driven terminal game teaching Neovim through a cyberpunk narrative and 15 static challenges.
- The browser editor uses CodeMirror's Vim mode; mission data lives in `src/data/constants_static.ts`.
- The game has no AI service or API-key requirement.

## Key Architecture & Files
- **src/main.tsx** and **src/App.tsx**: React entry point and screen transitions.
- **src/data/constants.ts** and **src/data/constants_static.ts**: Curriculum metadata and static mission content.
- **src/components/vim/VimEditor.tsx**: CodeMirror integration; **src/utils/virtualFiles.ts** owns mission files and unsaved buffers.
- **src/utils/validateTasks.ts**: Task completion logic.
- **docs/NARRATIVE_DESIGN.md** and **docs/STORY_ARC.md**: Current narrative design.
- **README.md**: High-mission project and setup info.

## Developer Workflows
- **Install**: `npm install`
- **Run**: `npm run dev` (serves at http://localhost:3000)
- **Curriculum Update**: Edit `src/data/constants.ts` and `src/data/constants_static.ts`; document changes in `docs/TASK_VALIDATION.md` and `docs/NEOVIM_BEHAVIOR_AUDIT.md`.
- **Testing**: Run the relevant `node:test` files (or `npm test` for curriculum-wide changes), then play changed missions in the browser.

## Project-Specific Conventions
- **Vim Behavior**: Teach real Neovim editing actions. Document simulator differences in `docs/NEOVIM_BEHAVIOR_AUDIT.md`.
- **Task Validation**: Each mission/task has explicit validation logic; update both the logic and documentation when making changes.
- **Documentation**: All curriculum or logic changes must be logged in `docs/TASK_VALIDATION.md` and/or `docs/NEOVIM_BEHAVIOR_AUDIT.md`.
- **Keyboard Play**: Preserve keyboard focus and progression without a pointer.

## Integration & Data Flow
- **Game State**: Managed in React state, with mission/task progression driven by user keystrokes and validation logic.
- **Content**: Static files and objectives ship with the app; no runtime content generation.

## Examples
- To add a mission: Update `src/data/constants.ts` and `src/data/constants_static.ts`, then document the validation in `docs/TASK_VALIDATION.md`.
- To change navigation or validation: update its behavior, regression tests, and audit documentation.

---
See [AGENTS.md](../AGENTS.md) for the current project guardrails and verification workflow.
