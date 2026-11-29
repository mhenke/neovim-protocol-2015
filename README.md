
# Neovim Protocol: 2015

> "The mouse is disabled. The GUI is gone. Welcome to the breach."

**Neovim Protocol: 2015** is a retro-futuristic terminal game that teaches Neovim muscle memory through a cyberpunk narrative. You play Ghost, an operative searching the Aethelgard Biologics mainframe for a missing partner, Echo.

The game uses 15 static, hand-authored challenges. No AI service or API key is required.

**Play:** https://mhenke.github.io/neovim-protocol-2015/

[GitHub Actions](.github/workflows/ci.yml) tests, type-checks, and builds pull requests to `main` and pushes to `main`. Passing builds from `main` deploy automatically to GitHub Pages. The existing `/preview/` snapshot is copied from `gh-pages`; it is not rebuilt by CI.

## ⚡ Features

*   **Vim Simulation**: A browser-based Vim editor supporting Normal, Insert, Visual, and Command modes.
*   **Static Levels**: Fifteen self-contained challenges with fixed objectives and file contents.
*   **Narrative Progression**: A 3-Episode arc (Foundation, Efficiency, Mastery) with unfolding lore.
*   **Practice Limits**: Selected Episode 2 levels offer timed and untimed play with the same progression. Final-episode levels show their remaining keystroke budget while you play.
*   **Retro UI**: Static CRT scanlines and a short title effect. Reduced Motion skips decorative animation and shows complete transmissions immediately.

## 🕹️ Controls & Mechanics

### The Core Loop
1.  **Read the Briefing**: The first mission starts with `:help`, then Enter. The guide is local to the simulator.
2.  **Navigate & Edit**: Use Vim keys (`h`, `j`, `k`, `l`, `i`, `Esc`, etc.). The mission objectives show hints beside the tasks.
3.  **Submit Changes**: Type `:w` and press Enter. The mission advances once all objectives are complete.
   Files and progress are held in memory; reloading the page restarts the campaign.


## 📚 Curriculum

### Episode 1: THE BREACH (Foundation)
*Focus: Movement & Basic Editing*
*   **Lvl 1-5**: Help, navigation, scrolling, insertion, undo/redo, repeat, Visual selection, registers, and file commands.

### Episode 2: THE TRACE (Efficiency)
*Focus: Speed & Precision (Time Limits)*
*   **Lvl 6-10**: Text objects, search, visual selections, precise motions, and counts.

### Episode 3: THE CORE (Mastery)
*Focus: Complex Manipulation (Keystroke max limits enforced)*
*   **Lvl 11-15**: Split windows, indentation, substitution, marks, and a final challenge.

### Design documents

- [Levels and objectives](docs/LEVEL.md)
- [Learning design](docs/LEARNING_DESIGN.md)
- [Narrative design](docs/NARRATIVE_DESIGN.md)
- [Story arc](docs/STORY_ARC.md) — contains spoilers
- [Task validation](docs/TASK_VALIDATION.md)
- [Neovim behavior audit](docs/NEOVIM_BEHAVIOR_AUDIT.md)

## 🛠️ Installation & Setup

Requires Node.js 22.18 or later.

1.  **Clone the repository**
    ```bash
    git clone https://github.com/mhenke/neovim-protocol-2015.git
    cd neovim-protocol-2015
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Run the application**
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## 🏗️ Tech Stack

*   **Frontend**: React 19, TypeScript
*   **Styling**: TailwindCSS with a shared CRT shell and responsive mission panes
*   **Fonts**: Space Grotesk, Inter, and Fira Code (Google Fonts)

## 👨‍💻 Development

See [AGENTS.md](AGENTS.md) for project guardrails, [PRODUCT.md](PRODUCT.md) for product intent, [DESIGN.md](DESIGN.md) for interface conventions, and [the project scan](.claude/pipeline/project-doc.md) for architecture and test scope.

### Analysis and tests

```bash
npm test                         # Example and fast-check property tests
npm run knip                     # Unused files, dependencies, and exports
npm run fallow                   # Code health, duplication, and dead code
npm run graphify                 # Build an offline, code-only graph
npm run graphify:update          # Refresh the graph after edits
npm run graphify:query -- "How are levels validated?"
```

Graphify requires `uv tool install graphifyy==0.9.103`. Its generated `graphify-out/` directory is local and ignored by Git. Knip and Fallow report existing findings without modifying files and exit nonzero when findings remain.


## 📖 Project Overview

**Neovim Protocol: 2015** is a retro-futuristic terminal game that teaches Neovim/Vim keyboard shortcuts through an immersive cyberpunk narrative.

### Core Concept
- Players assume the role of Ghost, a hacker searching a corporate mainframe for a missing partner named Echo.
- Gameplay involves solving hacking challenges using authentic Vim keybindings (hjkl navigation, insert mode, text objects, etc.)
- The interface is a stylized terminal with CRT effects, glitch text, and cyberpunk aesthetics

### Technical Implementation
- **Frontend**: React 19 + TypeScript with TailwindCSS for styling
- **Vim Engine**: CodeMirror with Vim keybindings
- **Level Content**: Static, hand-authored challenges with no AI integration
- **Game Structure**: 3 Episodes (Foundation, Efficiency, Mastery) with 15 progressive levels teaching Vim skills

### Key Features
- Authentic Vim keybinding simulation with accurate cursor behavior and text manipulation
- Scripted episode briefings and recovered level-completion logs
- Task validation system that checks for specific text changes or cursor positions
- Performance tracking with time limits and keystroke counts
- Static CRT texture and keyboard-revealable story transmissions

### Educational Approach
- Levels introduce related Vim skills through progressively harder challenges.
- Tasks progress from basic navigation (hjkl) to registers, marks, and global substitution.
- Recovered transmissions provide narrative feedback after each completed level.
- Curriculum-aligned challenges that match real Neovim behavior

### Development Guidelines
- Strict adherence to authentic Vim behavior for all operations
- TypeScript for type safety with explicit interfaces
- Level content in `src/data/constants_static.ts` and objective validation in `src/utils/validateTasks.ts`, with corresponding documentation
- No mouse/GUI interactions - pure keyboard-driven gameplay
- Performance optimized with React.memo, useMemo, and proper state management

This project combines technical implementation of a Vim engine with narrative design to create an engaging way to learn Vim muscle memory through gameplay.

## 📝 License

MIT License.
