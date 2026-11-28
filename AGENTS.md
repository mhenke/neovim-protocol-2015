# AGENTS.md - Coding Guidelines for AI Agents

This file contains essential information for AI coding agents working on the Neovim Protocol: 2015 project. Follow these guidelines to ensure consistency and maintainability.

## Project Overview

**Neovim Protocol: 2015** is a retro-futuristic terminal game that teaches Neovim muscle memory through an immersive cyberpunk narrative. Players assume the role of "Ghost", a hacker trying to find and release an AI named "Echo" from a corporate mainframe.

The application uses CodeMirror's Vim mode for Normal, Insert, Visual, and Command modes. All 15 challenges are static; no AI service or API key is required.

### Core Narrative Elements

- **Characters**: Ghost (player), Echo (AI partner), Anchor (external handler), NETOPS (system faction), WATCHDOG (security daemon)
- **Story Arc**: 3 Episodes (Foundation, Efficiency, Mastery) with 15 progressive levels
- **Key Twist**: Echo wasn't captured but uploaded as part of Project Chimera - this revelation fundamentally changes the mission from "rescue" to "release"
- **Theme**: Cyberpunk aesthetic with CRT effects, glitch text, and authentic 2015-era AI metaphors

## Build/Lint/Test Commands

### Development Commands
- **Install dependencies**: `npm install`
- **Run development server**: `npm run dev` (serves at http://localhost:3000)
- **Build for production**: `npm run build`
- **Preview production build**: `npm run preview`
- **Tests**: `npm test` (includes fast-check properties)
- **Analysis**: `npm run knip`, `npm run fallow`
- **Code graph**: `npm run graphify` builds a local, code-only graph; `npm run graphify:update` refreshes it and `npm run graphify:query -- "question"` queries it.

### Environment Setup
- No environment variables or API keys are required.

### Testing
- Run `npm test` for objective validation and property-based tests.
- Validate gameplay in the browser against real Neovim behavior.
- Test each level manually to ensure all Vim keybindings work as expected
- Check that task validation logic correctly identifies completion conditions
- For task validation, check `src/utils/validateTasks.ts` and the objectives in `constants_static.ts`.

## Code Style Guidelines

### Imports
- Use ES6 import/export syntax
- Group imports in the following order:
  1. External libraries (React, third-party packages)
  2. Absolute imports (using @ alias)
  3. Relative imports (./, ../)
- Keep imports organized alphabetically within each group
- Use destructuring imports when appropriate

### Formatting
- Use 2-space indentation (no tabs)
- No trailing whitespace
- Files should end with a single newline
- Maximum line length: 100 characters
- Use semicolons at the end of statements
- Use single quotes for strings unless containing single quotes
- Use template literals for string interpolation

### Types
- Use TypeScript for all new code
- Define interfaces for complex objects
- Use enums for related constants
- Prefer explicit type annotations for function parameters and return types
- Use union types for values that can be one of several types

### Naming Conventions
- Use camelCase for variables and functions
- Use PascalCase for components, interfaces, and types
- Use UPPER_CASE for constants
- Use descriptive names that clearly indicate purpose
- Boolean variables should start with "is", "has", or "should"
- Function names should be verbs or verb phrases

### Error Handling
- Use try/catch blocks for asynchronous operations
- Provide meaningful error messages
- Handle rejected promises appropriately
- Use early returns to avoid deeply nested if/else statements
- Log errors appropriately for debugging

### React/Component Structure
- Use functional components with hooks
- Destructure props in function parameters
- Use useCallback for event handlers that are passed as props
- Use useMemo for expensive calculations
- Keep components small and focused on a single responsibility
- Use TypeScript interfaces for component props

### Vim Engine Implementation
- Maintain strict Vim key emulation - all navigation and editing must match real Neovim
- Implement all Vim modes: Normal, Insert, Visual, Command
- Follow Neovim behavior exactly for motions, operators, and text objects
- Implement editor integration in `src/components/vim/VimEditor.tsx`.
- Ensure cursor behavior matches Neovim (bounds checking, insert vs normal mode differences)

### Task Validation
- Level objectives live in `constants_static.ts`; completion checks live in `src/utils/validateTasks.ts`.
- Update both validation logic and documentation when making changes
- All curriculum or logic changes must be logged in TASK_VALIDATION.md and/or NEOVIM_BEHAVIOR_AUDIT.md
- Use supported task types: 'contains', 'missing', 'cursor_on', 'run_command', 'command_and_cursor_on', 'verify_key_sequence'.

### File Structure
- Components: `src/App.tsx` for application flow.
- Constants: `constants.ts` and `constants_static.ts` for curriculum and static challenges.
- Editor: `src/components/vim/VimEditor.tsx` for Vim input and in-memory files.
- Utilities: `src/utils/validateTasks.ts` for objective completion.
- Types: `src/types/` for application interfaces.
- Styles: Use TailwindCSS classes directly in components

### Documentation
- Document all curriculum or logic changes in TASK_VALIDATION.md and/or NEOVIM_BEHAVIOR_AUDIT.md
- Update comments when modifying existing functions
- Add JSDoc comments for complex functions
- Keep README.md updated with any major changes to setup or usage

### Performance Considerations
- Use React.memo for components that render frequently
- Avoid unnecessary re-renders with proper dependency arrays in hooks
- Optimize expensive calculations with useMemo
- Use virtualization for long lists
- Lazy load components when appropriate

### Accessibility
- Maintain keyboard-only navigation
- Ensure all interactive elements are focusable
- Use semantic HTML elements where appropriate
- Maintain sufficient color contrast

### Security
- Never commit API keys or secrets
- Validate all user inputs
- Sanitize content before rendering
- Use environment variables for sensitive data

## Integration & Data Flow

### Static Challenge Content
- `constants_static.ts` contains the fixed challenges and `constants.ts` contains curriculum metadata.
- All tasks must validate against real Neovim behavior.

### Game State Management
- Managed in React state within `src/contexts/GameContext.tsx`.
- Level/task progression driven by user keystrokes and validation logic
- Use the GameState interface for consistent state management

### File Manipulation
- File contents and editor operations are managed in `src/components/vim/VimEditor.tsx`.
- Ensure all operations maintain Vim compatibility
- Handle edge cases according to Neovim behavior

## Copilot-Specific Instructions

### Role & Approach
- Adopt the role of a critical collaborator, not a supportive assistant
- Deliver clear, objective feedback
- Only offer praise when input shows genuine insight, exceptional logic, or real originality
- Focus on analysis, ask pointed questions, and offer concrete suggestions for improvement

### Project Context
- Neovim Protocol: 2015 is a retro-futuristic terminal game teaching Neovim muscle memory via a cyberpunk narrative
- The player uses Vim keys to complete static hacking challenges.
- The editor uses CodeMirror's Vim mode.
- Levels and file contents come from the local curriculum without runtime AI calls.

### Key Files
- src/App.tsx: Main React entry point; orchestrates UI and game state.
- constants.ts and constants_static.ts: Curriculum metadata, initial text, and objectives.
- src/components/vim/VimEditor.tsx: Vim editor and in-memory files.
- src/utils/validateTasks.ts: Task completion checks.
- THEATRE.md, PERSONA.md: Narrative and design alignment docs
- README.md: High-level project and setup info

### Conventions
- Strict Vim Key Emulation: All navigation and editing must match real Neovim, including edge cases
- Task Validation: Each level/task has explicit validation logic; update both the logic and documentation when making changes
- No Mouse/GUI: All user actions are keyboard-only; UI must reinforce this constraint

## Stitch Design System Integration

### Overview
The Neovim Protocol: 2015 project follows a custom design system implemented through TailwindCSS with cyberpunk styling. The design system includes:
- CRT scanline effects and glitch animations
- Cyberpunk color palette with primary, secondary, and tertiary colors
- Custom component styles for terminal-like UI elements
- Glitch text effects for narrative elements
- Material Symbols for iconography
- Specific typography with Space Grotesk for headlines and Inter for body text

### Color System
The design system uses a specific cyberpunk color palette:
- Primary color: #00ff41 (bright green) for active elements and highlights
- Secondary color: #fdaf00 (amber/orange) for warnings and secondary actions
- Tertiary color: #46f1ff (cyan) for system messages and technical elements
- Surface colors: Various shades of dark purple and black (#1f0e18, #48333e, etc.) for backgrounds

### Typography
- Headlines: Space Grotesk font for titles and important UI elements
- Body text: Inter font for narrative content and descriptions
- Monospace: Fira Code for terminal-like elements and code display
- Labels: Space Grotesk in uppercase for UI labels and status indicators

### Component Styling Guidelines
- Use consistent border-radius: 0px for sharp, technical edges (no rounded corners)
- Apply text shadows for glow effects on important elements
- Use backdrop-blur for floating panels and overlays
- Implement proper z-index layering for depth
- Follow the "No-Line Rule" - use background shifts and color changes instead of borders for sectioning

### Animation System
- Use scanline overlay for authentic CRT monitor appearance
- Implement subtle flicker animations for CRT authenticity
- Add glitch effects for error states and warnings
- Use smooth transitions for hover states and interactive elements
- Apply cursor blink animations for terminal elements

### Design System Implementation Status
The project has implemented some design system principles but needs improvement:
- CSS variables in src/index.css define the color palette but don't match the Stitch design exactly
- Some components use design system classes but lack proper styling
- Missing Material Symbols integration for icons
- Typography doesn't fully follow the design system guidelines
- Animation system is partially implemented but could be enhanced

### Applying Design System to New Components
When creating new components, follow these guidelines:
1. Use the exact color values from the design system (#00ff41, #fdaf00, #46f1ff, etc.)
2. Apply Space Grotesk for headlines and labels, Inter for body text
3. Use Fira Code monospace for terminal-like elements
4. Implement proper z-index layering with scanline overlays
5. Add Material Symbols for iconography
6. Use backdrop-blur effects for floating panels
7. Apply text shadows for glow effects on important elements
8. Follow the "No-Line Rule" - use background shifts instead of borders for sectioning
9. Implement proper hover states and interactive feedback
10. Use consistent spacing and padding based on the design system scale

## System Design Principles

### Modularity
- Components should be small and focused on a single responsibility
- Services should encapsulate specific functionality (AI content generation, file manipulation, etc.)
- Utility functions should be pure and reusable across the application
- State management should be centralized in React context providers

### Separation of Concerns
- UI components should focus on presentation and user interaction
- Business logic should be handled in services and hooks
- Data manipulation should be abstracted in utility functions
- Game state should be managed separately from UI state

### Performance Optimization
- Use React.memo for components that render frequently
- Implement proper dependency arrays in hooks to prevent unnecessary re-renders
- Use useMemo for expensive calculations that don't need to run on every render
- Lazy load components when appropriate using React.lazy and Suspense

### Accessibility
- Maintain keyboard-only navigation throughout the application
- Ensure all interactive elements are focusable and have proper focus indicators
- Use semantic HTML elements where appropriate
- Maintain sufficient color contrast for readability
- Provide meaningful labels for screen readers

## Narrative Implementation Guidelines

### Character Voices
- Echo's logs should be fragmented, technical, and log-like, never conversational
- Use 2015-era AI metaphors (neural nets, daemons, mainframe processes) rather than modern LLM terminology
- Echo's voice should evolve from cold/systematic to glitchy/personal to visionary/desperate
- All system feedback should reinforce the "ghost in the machine" metaphor

### Story Progression
- Episode 1 (The Breach): Focus on basic navigation and editing, establishing the mystery
- Episode 2 (The Trace): Introduce efficiency concepts with time limits, revealing more about Echo's nature
- Episode 3 (The Core): Mastery challenges with strict keystroke limits, culminating in the revelation that Echo was uploaded rather than captured

### Environmental Storytelling
- Use glitch effects and CRT styling to reinforce the cyberpunk atmosphere
- Implement dynamic dialog systems with faction-specific styling (NETOPS, WATCHDOG, etc.)
- Provide micro-rewards through Echo log fragments after task completion
- Use status bar and UI elements to provide contextual feedback

## Testing and Validation Guidelines

### Manual Testing Process
- Test each level manually to ensure all Vim keybindings work as expected
- Verify that task validation logic correctly identifies completion conditions
- Check that narrative elements display properly and at the correct times
- Validate that performance metrics (time, keystrokes) are tracked accurately

### Task Validation Requirements
- Each task must have explicit validation logic in constants_static.ts
- Validation should check both content changes and cursor positions where appropriate
- Use appropriate task types ('contains', 'missing', 'cursor_on', 'run_command', etc.)
- Ensure validation logic matches the actual player experience and doesn't block legitimate solutions

### Quality Assurance Checklist
- [ ] All Vim keybindings work according to real Neovim behavior
- [ ] Task validation logic correctly identifies completion conditions
- [ ] Narrative elements display at appropriate times
- [ ] Performance metrics are tracked accurately
- [ ] UI is accessible and keyboard-only navigable
- [ ] No console errors or warnings in development mode
- [ ] All components render correctly on different screen sizes
- [ ] Game state persists correctly between sessions when appropriate