# AGENTS.md - Coding Guidelines for AI Agents

This file contains essential information for AI coding agents working on the Neovim Protocol: 2015 project. Follow these guidelines to ensure consistency and maintainability.

## Build/Lint/Test Commands

### Development Commands
- **Install dependencies**: `npm install`
- **Run development server**: `npm run dev` (serves at http://localhost:3000)
- **Build for production**: `npm run build`
- **Preview production build**: `npm run preview`

### Environment Setup
- Requires `.env` file with `GEMINI_API_KEY` for Google Gemini API access
- Example `.env` content:
  ```
  GEMINI_API_KEY=your_google_gemini_api_key_here
  ```

### Testing
- No formal test suite exists
- Validate by running the app and verifying level/task logic matches real Neovim behavior
- Test each level manually to ensure all Vim keybindings work as expected
- Check that task validation logic correctly identifies completion conditions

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
- Use the fsHelpers.ts utility functions for file/text manipulation
- Ensure cursor behavior matches Neovim (bounds checking, insert vs normal mode differences)

### Task Validation
- Each level/task has explicit validation logic in constants_static.ts
- Update both validation logic and documentation when making changes
- All curriculum or logic changes must be logged in TASK_VALIDATION.md and/or NEOVIM_BEHAVIOR_AUDIT.md
- Use appropriate task types: 'contains', 'missing', 'cursor_on', 'run_command', 'command_and_cursor_on', 'sequence', 'verify_key_sequence'

### File Structure
- Components: App.tsx for main application logic
- Constants: constants_static.ts for level structure and validation
- Services: geminiService.ts for AI content generation
- Utilities: fsHelpers.ts for file/text manipulation
- Types: types.ts for shared TypeScript interfaces and enums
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

### AI Content Generation
- services/geminiService.ts handles all communication with the Google GenAI SDK
- Dynamic content must conform to the curriculum defined in constants_static.ts
- All tasks must validate against real Neovim behavior

### Game State Management
- Managed in React state within App.tsx
- Level/task progression driven by user keystrokes and validation logic
- Use the GameState interface for consistent state management

### File Manipulation
- Use utility functions in utils/fsHelpers.ts for all file/text operations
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
- The player uses Vim keys to complete AI-generated hacking challenges
- The core is a custom Vim engine in TypeScript (not WASM), supporting Normal, Insert, Visual, and Command modes
- Levels and file contents are dynamically generated using the Google Gemini API, but must follow a strict curriculum

### Key Files
- App.tsx: Main React entry point; orchestrates UI and game state
- constants_static.ts: Defines level structure, initialText, and validation logic
- services/geminiService.ts: Handles all communication with the Google GenAI SDK for dynamic content
- utils/fsHelpers.ts: File and text manipulation utilities
- THEATRE.md, PERSONA.md: Narrative and design alignment docs
- README.md: High-level project and setup info

### Conventions
- Strict Vim Key Emulation: All navigation and editing must match real Neovim, including edge cases
- Task Validation: Each level/task has explicit validation logic; update both the logic and documentation when making changes
- No Mouse/GUI: All user actions are keyboard-only; UI must reinforce this constraint