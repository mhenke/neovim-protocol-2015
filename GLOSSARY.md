# Neovim Protocol Domain

Rook investigates Echo's disappearance through the files left on Aethelgard's machines.

## Language

**Campaign**:
The complete progression through all three **Chapters**, from Rook's arrival to Echo's release.
_Avoid_: Playthrough, session

**Chapter**:
One of three narrative and learning acts containing five **Missions**; together, the chapters trace Rook's search from Echo's disappearance to their release.
_Avoid_: Episode, act

**Mission**:
A playable step in the investigation with a **Mission Objective**, starting **Virtual Files**, and sometimes a **Mission Limit**.
_Avoid_: Level, challenge

**Mission Attempt**:
One try at a **Mission**, including Rook's edits and discoveries. Retrying begins a fresh attempt.

**Mission Objective**:
What **Rook** wants to change or discover in a **Mission**.
_Avoid_: Task, checklist item

**Task**:
A required action in a **Mission** that explicitly asks for the action itself. A suggested editing technique is not a **Task**.
_Avoid_: Objective, subtask

**Mission Submission**:
A write that ends a **Mission Attempt** because the solution meets the **Mission Objective**. An earlier write saves the **Virtual File** without ending the attempt.
_Avoid_: Save, task completion

**Mission Debrief**:
The account of what changed after a **Mission Submission**, with a **Lore Reveal** and an opportunity to review editing techniques. It is not proof of mastery.
_Avoid_: Mastery report

**Virtual File**:
A named document that exists only within a **Mission Attempt**, never on the player's host filesystem.
_Avoid_: Host file, disk file

**Virtual Buffer**:
The working contents of a **Virtual File**, including unsaved changes retained while editing another file in the same **Mission Attempt**.
_Avoid_: Clipboard, saved file

**Window**:
A view onto a **Virtual Buffer** or the **Help Window**. A **Mission Attempt** has one main window and at most one secondary window.
_Avoid_: Tab, dialog

**Help Window**:
A read-only secondary **Window** containing the simulator's concise guide, rather than the full Neovim help system.
_Avoid_: Help modal, manual

**Mission Limit**:
An optional time or keystroke budget for a **Mission Attempt**. Timed missions are in Chapter Two; keystroke-limited missions are in Chapter Three. Untimed play removes the time budget without changing **Tasks** or **Campaign** progress.
_Avoid_: Threat meter, score

**Lore Reveal**:
A fixed recovered transmission shown after completing a **Mission** to advance the investigation.
_Avoid_: Signal intercept, generated dialogue

**Signal Intercept**:
A short piece of recovered evidence encountered while working on a **Mission**.
_Avoid_: Lore fragment, toast, dialog

**Rook**:
The player-controlled operative searching the Aethelgard mainframe for **Echo**. Rook keeps records and finds uses for what others discard.
_Avoid_: Hacker, user character

**Echo**:
**Rook**'s missing partner, who leaves questions in the margins of ordinary records. Their uploaded consciousness is revealed in the third **Chapter**.
_Avoid_: Chatbot, generated character

**Neovim Simulator**:
The keyboard-driven game surface supporting the documented subset of Neovim behavior within **Virtual Files**. It is not a complete Neovim installation.
_Avoid_: Custom Vim engine, full Neovim emulator
