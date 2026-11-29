# Learning Design

Neovim Protocol teaches editing through short, keyboard-driven missions. The active curriculum and checks live in [`constants.ts`](../src/data/constants.ts), [`constants_static.ts`](../src/data/constants_static.ts), and [`validateTasks.ts`](../src/utils/validateTasks.ts); [LEVEL.md](LEVEL.md) maps the current missions. The game is a simulator, not a complete Neovim distribution.

## Teaching principles

- **Explain modes before relying on them.** Normal-mode keys issue commands; `i` enters Insert mode and `Esc` returns to Normal mode. The first lesson introduces help and the command line as well as movement.
- **Teach a useful operation in context.** A log correction or key transfer gives the learner a reason to navigate, edit, undo, or put text.
- **Show the target and a hint.** The first briefing points players to `:help`. The editor keeps each task’s hint alongside the objective, so players do not have to memorize the briefing. Position and text checks accept alternative ways to reach the same result where the precise key is not the skill being assessed.
- **Make recovery normal.** Episode 1 practices `u` and `Ctrl-r` immediately after a deletion. A failed mission can be replayed.
- **Fade guidance deliberately.** Early missions name commands; later missions combine techniques. The current final level still includes per-objective hints, so it is not an unassisted examination.

## Curriculum sequence

| Levels | Focus | Practice |
| --- | --- | --- |
| 1 | Getting started | Local help, quit help, Normal/Insert modes, cursor movement, scrolling, writing |
| 2 | Insertion and replacement | `r`, append, open a line, return to Normal mode |
| 3 | Editing and recovery | `x`, undo, redo, `.`, `dd`, change a word |
| 4 | Yank, put, and Visual mode | Copy lines and selected characters using the unnamed register |
| 5 | Virtual files | Write a file and open the next manifest |
| 6–10 | Efficiency | Text objects, search, visual selection, precise motion, counts |
| 11–15 | Mastery | Splits, indentation, substitution, marks, combined editing |

Selected Episode 2 missions (6–9) default to a timer; **Play without a timer** on their briefing completes the same objectives and advances the campaign. Episode 3 missions show a remaining keystroke budget. Tab and Shift+Tab do not spend it. Episode 1 has neither limit.

## Assessment and feedback

Objectives are checked against the current cursor, text, key sequence, or executed command. Completed objectives remain checked, even if a later undo changes the buffer. A live status announces new completions and command feedback, not cursor movement or time ticks. `:w` both writes the current virtual file and submits a mission when all objectives are checked; otherwise the player must finish them and write again. This submission rule is specific to the game, not Neovim.

## Fidelity boundaries

- The local `:help` window is a concise simulator guide, not the complete Neovim help system. `:q` closes it.
- Files are held in memory for the current mission; neither writing nor completing a mission saves to the host filesystem. Reloading restarts the campaign.
- `:e` opens only supplied mission files and retains modified virtual buffers. At most two windows are available; close the secondary one before quitting the main one.
- The game does not implement Neovim's startup CLI, plugins, configuration, or every command. Do not teach an unsupported command as available.

## Neovim reference coverage

This map follows the official [documentation index](https://neovim.io/doc/user/). A lesson covers the listed subset, not every feature in a reference chapter.

### Basic editing

| Topic | Coverage |
| --- | --- |
| [starting](https://neovim.io/doc/user/starting/#starting) | Level 1 introduces modes and help; the Neovim startup CLI is not simulated. |
| [edit-files](https://neovim.io/doc/user/editing/#edit-files) | `:w` throughout; `:e` in level 5, using virtual files. |
| [motion.txt](https://neovim.io/doc/user/motion/#motion.txt) | Navigation starts in level 1 and recurs throughout. |
| [scrolling](https://neovim.io/doc/user/scroll/#scrolling) | Level 1 introduces `Ctrl-d` and `Ctrl-u`. |
| [insert.txt](https://neovim.io/doc/user/insert/#insert.txt) | Levels 1–2 introduce Insert mode and appending. |
| [change.txt](https://neovim.io/doc/user/change/#change.txt) | Levels 2–3 practice replacement and deletion. |
| [undo-redo](https://neovim.io/doc/user/undo/#undo-redo) | Level 3 practices `u` and `Ctrl-r`. |
| [repeat.txt](https://neovim.io/doc/user/repeat/#repeat.txt) | Level 3 repeats an edit with `.`; scripting and debugging are not taught. |
| [visual-mode](https://neovim.io/doc/user/visual/#visual-mode) | Characterwise selection starts in level 4; line/block selection follows in level 8. |
| [various](https://neovim.io/doc/user/various/#various) | Help and quitting are introduced in level 1; the chapter's full command set is not taught. |
| [crash-recovery](https://neovim.io/doc/user/recover/#crash-recovery) | Neovim swap-file recovery is not simulated; a browser reload restarts the campaign. |

### Advanced editing

| Topic | Coverage |
| --- | --- |
| [cmdline](https://neovim.io/doc/user/cmdline/#cmdline) | Basic Ex commands start in level 1; advanced command-line editing is not taught. |
| [options](https://neovim.io/doc/user/options/#options) | Not taught. |
| [pattern-searches](https://neovim.io/doc/user/pattern/#pattern-searches) | Search in level 7 and substitution in level 13; not a complete Vim-regexp course. |
| [key-mapping](https://neovim.io/doc/user/map/#key-mapping) | Not taught. |
| [tags](https://neovim.io/doc/user/tagsrch/#tags) | Not taught. |
| [windows](https://neovim.io/doc/user/windows/#windows) | A two-window split is practiced in level 11; virtual file opening starts in level 5. |
| [tabpage](https://neovim.io/doc/user/tabpage/#tabpage) | Not taught. |
| [spell](https://neovim.io/doc/user/spell/#spell) | Not taught. |
| [diff](https://neovim.io/doc/user/diff/#diff) | Not taught. |
| [folding](https://neovim.io/doc/user/fold/#folding) | Not taught. |
| [terminal](https://neovim.io/doc/user/terminal/#terminal) | No embedded host terminal; not taught. |

## Primary references

- [Offline chapter PDFs](../resources/neovim-reference/SOURCES.md).

- [Starting Neovim](https://neovim.io/doc/user/starting/) — startup and the intro screen.
- [The first steps in Vim](https://neovim.io/doc/user/usr_02/) — modes, movement, edits, undo, quitting, and help.
- [Moving around](https://neovim.io/doc/user/usr_03/) — motions and counts.
- [Beginner tutor](https://raw.githubusercontent.com/neovim/neovim/master/runtime/tutor/en/vim-01-beginner.tutor) — practice-oriented exercises.
