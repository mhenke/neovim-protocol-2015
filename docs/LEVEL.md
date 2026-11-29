# Level Overview — Neovim Protocol: 2015

The active level definitions are in [`constants.ts`](../src/data/constants.ts) and [`constants_static.ts`](../src/data/constants_static.ts); this document maps their objectives to the story and the skills actually practiced. Files and progress exist only in the current browser session.

## Episode 1: Foundation (Levels 1-5)
**Goal:** Achieve functional productivity in a single file. The player learns to navigate, edit, and save.

In Episodes 1 and 2, players believe they're rescuing a captured partner. The twist in Episode 3 reveals that Echo was actually uploaded as part of Project Chimera, shifting the mission from "rescue" to "release."

---

### LEVEL 1: FIRST STEPS
**Core Skill:** `:help`, `:q`, `i`, `Esc`, `h/j/k/l`, `w`, `Ctrl-d`, `:w`
**Objectives:** Pull Echo's dead-drop handshake from the local manual (`:help`), close the split (`:q`), inject `// GHOST ONLINE`, navigate to `Agent` and `STATUS`, scroll past the carrier noise to `RD_SECTOR_TRACE`, then submit with `:w`.
**Narrative:** Ghost pulls Echo's hidden handshake from the local manual and follows the perimeter signal trace toward the R&D sector.

---

### LEVEL 2: INSERTION & APPENDING
**Core Skill:** `r`, `A`, `O`, `Esc`
**Objectives:** Correct the username, append an authentication bypass, and insert a timestamp directly above the command.
**Narrative:** Ghost injects a reliable signature into the session log.

---

### LEVEL 3: BASIC EDITING
**Core Skill:** `x`, `u`, `Ctrl-r`, `.`, `dd`, `cw`
**Objectives:** Correct a duplicated flag, undo and redo the change, repeat it on a second flag, remove a daemon entry, and replace the action value. Undo, redo, and repeat check the resulting flag line rather than the caret column.
**Narrative:** Ghost hides the intrusion from the watchdog without losing the evidence.

---

### LEVEL 4: YANK, PUT & VISUAL MODE
**Core Skill:** `yy`, `p`, `P`, `v`, `y`
**Objectives:** Yank and put key lines, then select and copy a signal into the relay.
**Narrative:** Ghost replicates valid keys using the unnamed register; no system clipboard access is required.

---

### LEVEL 5: FILE OPERATIONS
**Core Skill:** `:w`, `:e`
**Objectives:** Write the manifest, open `manifest_part_2.log`, and write again to complete the level. `:q`, `:q!`, and `:wq` close the in-game editor as described in the lesson; nothing is written to disk.
**Narrative:** Ghost commits the foothold and follows the manifest into R&D.

---

## Episode 2: Efficiency (Levels 6-10)
**Goal:** Move beyond basic editing to efficient, precise text manipulation.

---

### LEVEL 6: TEXT OBJECTS
**Core Skill:** `ci"`, `diw`, `daw`
**Narrative:** Ghost edits the firewall configuration to bypass security without triggering alarms.

---

### LEVEL 7: SEARCH & SCREEN POSITIONING
**Core Skill:** `/`, `zz`, `*`
**Narrative:** Echo's traces are scattered. Ghost must hunt down specific error codes, then center the screen (`zz`) to see the surrounding context. You're tracking Echo to the R&D sector, realizing the "security countermeasures" aren't trying to stop you—they are trying to contain something else.

---

### LEVEL 8: VISUAL MODE & VISUAL BLOCK EDITING
**Core Skill:** `V`, `>`, `Ctrl-v`, `I`
**Narrative:** Ghost must select and reformat large blocks of corrupted code, and use visual block mode to comment out multiple lines of hostile code at once. Echo isn't hiding; Echo is leaking into the system, and you're beginning to understand what that means.

---

### LEVEL 9: ADVANCED INTRA-LINE MOTION
**Core Skill:** `f`, `cw`, `%`
**Narrative:** Data streams are becoming denser. Ghost must master precise, single-line jumps to edit function calls and data structures with surgical accuracy. The clues point to something more complex than a simple capture.

---

### LEVEL 10: EFFICIENCY & BLOCK NAVIGATION
**Core Skill:** counts (`5j`, `3dd`) and `{`
**Narrative:** Ghost uses counts and paragraph jumps to clear repetitive countermeasures.

---

## Episode 3: Mastery (Levels 11-15)
**Goal:** Manage complex, multi-file workflows and leverage Neovim's most powerful features.

---

### LEVEL 11: BUFFER & WINDOW MANAGEMENT
**Core Skill:** `:vs`, `:wincmd h`, `:wincmd l`
**Narrative:** The investigation reaches the Core. Ghost compares a log with its credentials as the episode introduction reveals Echo's upload.

---

### LEVEL 12: INDENTATION & LINE JOINING
**Core Skill:** `>>`, `J`
**Narrative:** Ghost repairs and joins a broken backdoor so the route to Echo can be opened.

---

### LEVEL 13: GLOBAL SUBSTITUTION
**Core Skill:** `:%s/old/new/g`
**Narrative:** A rogue AI process is propagating a malicious token across the entire system. Ghost must use a global substitute command to eradicate it everywhere at once. Your mission shifts from "Rescue" to "Release." You must break the final locks to let the Echo AI escape into the wild web.

---

### LEVEL 14: MARKS & JUMPS
**Core Skill:** `ma`, `G`, `''`
**Narrative:** Ghost marks one location and returns to it after jumping through a long log.

---

### LEVEL 15: FINAL GATE
**Core Skill:** Synthesis of all learned commands.
**Narrative:** The Core is protected by the Final Gate, a multi-layered defense mechanism that requires all of Ghost's acquired skills to bypass under pressure. This is the final confrontation to release Echo. They are no longer human—your mission is to set them free.