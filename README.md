
# Neovim Protocol: 2015

> "The mouse is disabled. The GUI is gone. Welcome to the breach."

**Neovim Protocol: 2015** is a retro-futuristic terminal game that teaches Neovim muscle memory through a cyberpunk narrative. You play Rook, an operative searching the Aethelgard Biologics mainframe for a missing partner, Echo.

The game uses 15 static, hand-authored challenges. No AI service or API key is required.

**Play:** https://mhenke.github.io/neovim-protocol-2015/

[GitHub Actions](.github/workflows/ci.yml) tests, type-checks, and builds pull requests to `main` and pushes to `main`. Passing builds from `main` deploy automatically to GitHub Pages. The existing `/preview/` snapshot is copied from `gh-pages`; it is not rebuilt by CI.

## ⚡ Features

*   **Vim Simulation**: A browser-based Vim editor supporting Normal, Insert, Visual, and Command modes.
*   **Connected missions**: Recover a parcel slip from a stalled printer, take it to the night porter, and save its receipt from disposal. The opening three missions check what your edits accomplish, not the keys you choose.
*   **Three Chapters**: The Breach, The Trace, and The Core. Selected missions in The Trace offer timed or untimed play; The Core shows a remaining keystroke budget.
*   **Retro UI**: Static CRT scanlines and a short title effect. Reduced Motion skips decorative animation and shows complete transmissions immediately.

## 🕹️ Controls & Mechanics

### The Core Loop
1. **Call Echo.** Your own voice comes back. Beside the switchboard, a stalled printer still has documents waiting.
2. **Repair.** Remove the failed job from `print.queue`, leave the waiting documents queued, then jump to Rook's note with `:help rook`. Plain `:help` opens the main contents; `:helpc` or `:q` closes help.
3. **Write.** Press `Esc`, type `:w`, then press Enter. The spooler restarts once the queue is safe to print. An early write saves without ending the attempt.
   Files, tasks, and the current attempt are saved in this browser; refreshing the page resumes the mission. Clear site data to start over.


## Campaign references

### Design documents

- [Gameplay design](docs/GAMEPLAY_DESIGN.md)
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
    Open [http://localhost:3000/neovim-protocol-2015/](http://localhost:3000/neovim-protocol-2015/) to view it in the browser. The production build uses the same GitHub Pages base path.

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

## 📝 License

MIT License.
