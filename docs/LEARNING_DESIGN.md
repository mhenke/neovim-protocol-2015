# Learning Design

Use this map after defining the encounter in [mission design](LEVEL.md). A skill can be introduced, offered for practice, or assessed. List it as assessed only when the attempt provides direct evidence.

## Teaching principles

- Teach one safe operation, then leave the next decision to the player. Explain what Normal and Insert modes do before asking a beginner to move or type.
- Keep editing help available inside the mission. A hint can name a command without making it a condition of success.
- Treat undo and redo as tools for testing ideas. Reversing a correct edit is useful practice, not a compulsory ritual.
- On first use, name the new command, explain what it changes and what it saves, and show one useful example. Let the player choose how to make the next similar edit. Provide optional hints for skills already taught.
- Make the first guided use of a required technique an Action Task. Observe the executed command and its intended effect. Use Outcome Tasks for subsequent application, where equivalent edits are welcome.

## Playable curriculum sequence

| Missions | Focus | Practice |
| --- | --- | --- |
| 1 | Repair the print queue | Guide `j`, assess `dd` on the failed job, require jumping to Rook’s field note with `:help rook` and closing help with `:helpc` or `:q`, then write with `:w`. Plain `:help` still opens the main contents. Offer `u` for recovery. |
| 2 | Repair the handoff register | Assess `r` on the smudged operator, then unlock Insert mode and assess restoring the desk’s missing `&`. The original and cancelled booking are protected. |
| 3 | Test a sorting rule | Assess `x` on the primary spool’s extra digit, then accept any valid fallback and policy repairs. Offer `u` / `Ctrl-r` for recovery and `cw` as an optional shortcut. |
| 4 | Yank, put, and Visual mode | Copy lines and selected characters using the unnamed register |
| 5 | Virtual files | Write a file and open the next manifest |
| 6–10 | Efficiency | Text objects, search, visual selection, precise motion, counts |
| 11–15 | Mastery | Splits, indentation, substitution, marks, combined editing |

Selected Chapter 2 missions (6–9) default to a timer; **Play without a timer** on their briefing completes the same objectives and advances the campaign. Chapter 3 missions show a remaining keystroke budget. Tab and Shift+Tab do not spend it. Chapter 1 has neither limit.

## Foundation → Efficiency → Mastery

The [mission review](LEVEL.md) owns the proposed encounters. The playable table above and reference coverage below describe current behavior. The guided checklist is implemented in Missions 1–3; later missions keep their current presentation until their rollout.

| Chapter | Introduce and reinforce | How to guide |
| --- | --- | --- |
| The Breach · 1–5 | **Foundation:** modes, movement, insertion, deletion, undo and redo, yank and put, save and open. | Show the command and its effect. Assess the first required use in context, then accept equivalent edits on Outcome Tasks. Keep the Command Reference visible and update the checklist automatically. |
| The Trace · 6–10 | **Efficiency:** text objects and operators on a policy or worker call; search across relevant log events; repeat on equivalent daemon edits; counts on a contiguous damaged block; substitution on repeated damage with intact records to preserve. | Explain and assess each newly required technique at its first useful operation. Make hints optional for familiar commands and give the player another useful edit to apply the new technique. |
| The Core · 11–15 | **Mastery:** combine those tools across buffers; use splits to compare evidence, marks or jump history to relate distant records, and previously taught editing techniques to prepare the release. | Judge outcomes and let the player choose the tools. Make previously taught capabilities available, with only artifact-specific evidence protection. Mission 15 introduces no command and requires a release that preserves Echo, respects the scope of authorization, and reaches the verified return channel. |

### Color Roles in Gameplay

The game uses semantic color coding to provide visual feedback about system state and player progress:

- **Primary (Green):** Rook, the active editor, authorized operations. Used for highlighting completed objectives and successful operations.
- **Secondary (Amber):** Supporting actions, warnings, and restricted operations. Used for hint disclosures and warning states.
- **Tertiary (Cyan):** Echo, recovered transmissions, system communication. Used for displaying recovered evidence and connection status.
- **Neutral (Wine-black):** Instructions, evidence, and supporting information. Used for body text and neutral displays.
- **Error (Red):** Failures and rejected operations. Used for error messages and failed operation feedback.

**Opening lesson audit.** Mission 1 assesses `dd` and the `:help rook` / `:helpc` round trip, and keeps Insert mode locked; preserving legitimate jobs is an Outcome Task. Mission 2 assesses `r` on the operator, then unlocks insertion and appending for the desk Action Task. Preserving the records is an Outcome Task. Mission 3 keeps Insert mode available and assesses `x` on the primary spool; fallback and policy edits accept equivalent solutions. Redo and repeat are available there for practice. Visual mode unlocks at Mission 4. Undo and redo are recovery tools, not compulsory mistakes. The game labels these restrictions as Aethelgard policy, separate from the normal capabilities of Neovim.

**Efficiency examples.** In Mission 6, `ci"` replaces a policy value while keeping its quotes. Mission 7 uses `/` and repeat search to correlate events at different places in the log. In Mission 8, `.` can repeat the same edit on several lines. In Mission 9, a text object such as `di(` can remove the broken contents of a call while preserving its parentheses, if that is the repair the artifact needs. In Mission 10, a counted delete handles a known bad block and substitution repairs repeated damage only where it occurs. Reuse those tools in the Core.

**Fidelity gate.** Visual Block (`Ctrl-v`) is a candidate for aligned edits in The Trace. Macros are a candidate for repeated multi-action repairs early in The Core. Teach either only after verifying the browser can deliver the keys and the simulator matches Neovim on the actual operation. Use a supported linewise, repeat, or substitution workflow otherwise. Do not introduce or require an unverified feature in Mission 15.

Recheck timers and keystroke budgets against equivalent valid solutions after each redesign. Leave room for reading, one plausible mistake, and recovery.

## Assessment and feedback

In the opening missions, completing the investigation and practicing a particular technique are separate outcomes. The preview describes the current draft; the debrief distinguishes observed actions from commands to review. Later action lessons retain ordered checks. See [technical validation](TASK_VALIDATION.md) for submission evidence and the [behavior audit](NEOVIM_BEHAVIOR_AUDIT.md) for simulator differences.

## Neovim reference coverage

This map follows the official [documentation index](https://neovim.io/doc/user/). A lesson covers the listed subset, not every feature in a reference chapter.

### Basic editing

| Topic | Coverage |
| --- | --- |
| [starting](https://neovim.io/doc/user/starting/#starting) | Mission 1 introduces modes and help; the Neovim startup CLI is not simulated. |
| [edit-files](https://neovim.io/doc/user/editing/#edit-files) | `:w` throughout; `:e` in mission 5, using virtual files. |
| [motion.txt](https://neovim.io/doc/user/motion/#motion.txt) | Navigation starts in mission 1 and recurs throughout. |
| [scrolling](https://neovim.io/doc/user/scroll/#scrolling) | The local help lists `Ctrl-d` and `Ctrl-u`. |
| [insert.txt](https://neovim.io/doc/user/insert/#insert.txt) | Mission 2 unlocks Insert mode after the operator repair and teaches it by restoring the desk. |
| [change.txt](https://neovim.io/doc/user/change/#change.txt) | Mission 1 introduces line deletion; missions 2–3 practice replacement and deletion. |
| [undo-redo](https://neovim.io/doc/user/undo/#undo-redo) | Mission 3 practices `u` and `Ctrl-r`. |
| [repeat.txt](https://neovim.io/doc/user/repeat/#repeat.txt) | Mission 3 repeats an edit with `.`; scripting and debugging are not taught. |
| [visual-mode](https://neovim.io/doc/user/visual/#visual-mode) | Characterwise selection starts in mission 4; linewise selection follows in mission 8. Visual Block is not a required playable lesson. |
| [various](https://neovim.io/doc/user/various/#various) | Help and quitting are introduced in mission 1; the chapter's full command set is not taught. |
| [crash-recovery](https://neovim.io/doc/user/recover/#crash-recovery) | Neovim swap-file recovery is not simulated; a browser reload restarts the campaign. |

### Advanced editing

| Topic | Coverage |
| --- | --- |
| [cmdline](https://neovim.io/doc/user/cmdline/#cmdline) | Basic Ex commands start in mission 1; advanced command-line editing is not taught. |
| [options](https://neovim.io/doc/user/options/#options) | Not taught. |
| [pattern-searches](https://neovim.io/doc/user/pattern/#pattern-searches) | Search in mission 7 and substitution in mission 13; not a complete Vim-regexp course. |
| [key-mapping](https://neovim.io/doc/user/map/#key-mapping) | Not taught. |
| [tags](https://neovim.io/doc/user/tagsrch/#tags) | Not taught. |
| [windows](https://neovim.io/doc/user/windows/#windows) | A two-window split is practiced in mission 11; virtual file opening starts in mission 5. |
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
