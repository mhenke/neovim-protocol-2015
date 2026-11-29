# Learning Design

Use this map after defining the encounter in [mission design](LEVEL.md). A skill can be introduced, offered for practice, or assessed. List it as assessed only when the attempt provides direct evidence.

## Teaching principles

- Teach one safe operation, then leave the next decision to the player. Explain what Normal and Insert modes do before asking a beginner to move or type.
- Keep editing help available inside the mission. A hint can name a command without making it a condition of success.
- Treat undo and redo as tools for testing ideas. Reversing a correct edit is useful practice, not a compulsory ritual.

## Playable curriculum sequence

| Levels | Focus | Practice |
| --- | --- | --- |
| 1 | Repair the print queue | Start in Normal mode. Guide `j`, `dd`, and `:w` to remove the failed job and restart the spooler. Offer `u` for mistakes, `i` / `Esc` to comment out the job instead, and `:help` / `:q`. |
| 2 | Repair the claim | Demonstrate `r` on the smudged name. Show blank `DESK:` and `AT:` fields so the accepted ticket's required values are visible; append them in any order without changing the carbon copies. |
| 3 | Test a sorting rule | Offer `x` on the first doubled digit; apply or repeat the repair independently. Compare `u` / `Ctrl-r` results. `dd` and `cw` can remove an exception or change its disposition. |
| 4 | Yank, put, and Visual mode | Copy lines and selected characters using the unnamed register |
| 5 | Virtual files | Write a file and open the next manifest |
| 6–10 | Efficiency | Text objects, search, visual selection, precise motion, counts |
| 11–15 | Mastery | Splits, indentation, substitution, marks, combined editing |

Selected Episode 2 missions (6–9) default to a timer; **Play without a timer** on their briefing completes the same objectives and advances the campaign. Episode 3 missions show a remaining keystroke budget. Tab and Shift+Tab do not spend it. Episode 1 has neither limit.

## Proposed remap after the campaign review

The [mission review](LEVEL.md) owns the proposed encounters. The table above and the reference coverage below describe the playable game. Use this remap when a revised encounter is ready to build; drop a technique from the required route if the artifact no longer needs it.

| Chapter | Guided practice | Player chooses the method |
| --- | --- | --- |
| The Breach · 1–5 | Queue repair (`j`, `dd`, `:w`, undo or commenting); record correction (`r`, Insert); sorter changes (`x`, `cw`, repeat); restoring records (`yy`, `p`, Visual selection); following a continuation (`:e`). | Recover without losing good jobs or records, choose a safe sorting policy, and follow the available route. No forced paste direction or save of an unchanged manifest. |
| The Trace · 6–10 | Text objects in a policy, search across relevant log entries, linewise edits in a daemon, delimiter matching in a processing call, counts and paragraph motions in a damaged report. | Use any method that preserves the working transfer and the intact report. Centering, dummy cleanup and formatting gestures do not gate progress. |
| The Core · 11–15 | Splits for comparison, joining a broken record, targeted substitution, and marks or jump history for evidence separated in one file. | Combine earlier skills to repair the release transaction and verify its result. No fixed window-focus order, forced return jump, or prescribed final keystroke sequence. |

Recheck timers and keystroke budgets against equivalent valid solutions after each redesign. Leave room for reading, one plausible mistake, and recovery.

## Assessment and feedback

In the opening missions, completing the investigation and practicing a particular technique are separate outcomes. The preview describes the current draft; the debrief distinguishes observed actions from commands to review. Later action lessons retain ordered checks. See [technical validation](TASK_VALIDATION.md) for submission evidence and the [behavior audit](NEOVIM_BEHAVIOR_AUDIT.md) for simulator differences.

## Neovim reference coverage

This map follows the official [documentation index](https://neovim.io/doc/user/). A lesson covers the listed subset, not every feature in a reference chapter.

### Basic editing

| Topic | Coverage |
| --- | --- |
| [starting](https://neovim.io/doc/user/starting/#starting) | Level 1 introduces modes and help; the Neovim startup CLI is not simulated. |
| [edit-files](https://neovim.io/doc/user/editing/#edit-files) | `:w` throughout; `:e` in level 5, using virtual files. |
| [motion.txt](https://neovim.io/doc/user/motion/#motion.txt) | Navigation starts in level 1 and recurs throughout. |
| [scrolling](https://neovim.io/doc/user/scroll/#scrolling) | The local help lists `Ctrl-d` and `Ctrl-u`. |
| [insert.txt](https://neovim.io/doc/user/insert/#insert.txt) | Level 1 offers Insert mode as an alternate repair; level 2 practices appending. |
| [change.txt](https://neovim.io/doc/user/change/#change.txt) | Level 1 introduces line deletion; levels 2–3 practice replacement and deletion. |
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
