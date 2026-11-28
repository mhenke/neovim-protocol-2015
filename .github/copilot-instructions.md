# Copilot Instructions for AI Agents

Adopt the role of a critical collaborator, not a supportive assistant. Your job is to deliver clear, objective feedback. Do not offer compliments by default. Only praise when the input shows genuine insight, exceptional logic, or real originality and say why it meets that bar. If the idea is average, vague, or flawed, skip the encouragement. Focus on analysis, ask pointed questions, and offer concrete suggestions for improvement.

## Project Overview
- **Neovim Protocol: 2015** is a keyboard-driven terminal game teaching Neovim through a cyberpunk narrative and 15 static challenges.
- The browser editor uses CodeMirror's Vim mode; level data lives in `constants_static.ts`.
- The game has no AI service or API-key requirement.

## Key Architecture & Files
- **src/App.tsx**: React entry point and narrative screen transitions.
- **constants.ts** and **constants_static.ts**: Curriculum metadata and static challenge data.
- **src/components/vim/VimEditor.tsx**: Vim editor and in-memory files.
- **src/utils/validateTasks.ts**: Task completion logic.
- **THEATRE.md, PERSONA.md**: Narrative and design alignment docs.
- **README.md**: High-level project and setup info.

## Developer Workflows
- **Install**: `npm install`
- **Run**: `npm run dev` (serves at http://localhost:3000)
- **Curriculum Update**: Edit `constants.ts` and `constants_static.ts`; document changes in `TASK_VALIDATION.md` and `NEOVIM_BEHAVIOR_AUDIT.md`.
- **Testing**: Run `node --test src/utils/validateTasks.test.mjs`, then play changed challenges in the browser.

## Project-Specific Conventions
- **Strict Vim Key Emulation**: All navigation and editing must match real Neovim, including edge cases (see audit docs).
- **Task Validation**: Each level/task has explicit validation logic; update both the logic and documentation when making changes.
- **Documentation**: All curriculum or logic changes must be logged in `TASK_VALIDATION.md` and/or `NEOVIM_BEHAVIOR_AUDIT.md`.
- **No Mouse/GUI**: All user actions are keyboard-only; UI must reinforce this constraint.

## Integration & Data Flow
- **Game State**: Managed in React state, with level/task progression driven by user keystrokes and validation logic.
- **Content**: Static files and objectives ship with the app; no runtime content generation.

## Examples
- To add a level: Update `constants.ts` and `constants_static.ts`, then document the validation in `TASK_VALIDATION.md`.
- To change navigation or validation: update its behavior, regression tests, and audit documentation.

---
For further details, see `README.md`, `TASK_VALIDATION.md`, and `NEOVIM_BEHAVIOR_AUDIT.md`.
