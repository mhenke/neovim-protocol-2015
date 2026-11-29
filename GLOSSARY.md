# Neovim Protocol Domain

The game combines a fixed Neovim-learning curriculum with a deterministic cyberpunk investigation. This is one domain context spanning its missions and narrative.

## Language

**Campaign**:
The complete progression through all three **Episodes**, from Ghost's arrival to Echo's release.
_Avoid_: Playthrough, session

**Episode**:
One of three narrative and learning acts containing five **Missions**.
_Avoid_: Chapter, act

**Mission**:
A self-contained Neovim exercise with starting **Virtual Files**, fixed **Objectives**, and an optional **Mission Limit**.
_Avoid_: Level, challenge

**Mission Attempt**:
One try at a **Mission**, with its own **Objective** progress, **Virtual File** changes, and applicable **Mission Limit**. A retry starts a fresh **Mission Attempt** at the same **Mission**.

**Objective**:
A required player action or observable text outcome within a **Mission**. **Objectives** complete in order during a **Mission Attempt**, starting from the first incomplete **Objective**, and stay complete even after later edits.
_Avoid_: Task, subtask

**Mission Submission**:
The final write that successfully ends a **Mission Attempt** once all **Objectives** are complete. A write with objectives remaining saves the **Virtual File** without submitting the **Mission**.
_Avoid_: Save, objective completion

**Mission Debrief**:
The result shown after a **Mission Submission**, with the **Lore Reveal**, attempt statistics, and commands to review. It confirms objective completion, not mastery of every listed command.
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
An optional time or keystroke budget for a **Mission Attempt**. Running out of time or exceeding the keystroke budget ends that attempt; where untimed play is offered, it removes the time budget without changing the **Objectives** or **Campaign** progression.
_Avoid_: Threat meter, score

**Lore Reveal**:
A fixed recovered transmission shown after completing a **Mission** to advance the investigation.
_Avoid_: Signal intercept, generated dialogue

**Signal Intercept**:
A brief recovered log entry shown during a **Mission Attempt** when an **Objective** completes.
_Avoid_: Lore fragment, toast, dialog

**Ghost**:
The player-controlled operative searching the Aethelgard mainframe for **Echo**.
_Avoid_: Hacker, user character

**Echo**:
Ghost's missing partner, whose uploaded consciousness is revealed during the third **Episode**. Echo is a fixed narrative character, not a runtime AI service.
_Avoid_: Chatbot, generated character

**Neovim Simulator**:
The keyboard-driven game surface supporting the documented subset of Neovim behavior within **Virtual Files**. It is not a complete Neovim installation.
_Avoid_: Custom Vim engine, full Neovim emulator
