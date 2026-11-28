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
A self-contained challenge with fixed **Virtual Files**, **Objectives**, optional limits, and a completion result.
_Avoid_: Level, challenge

**Objective**:
A required player action or observable text outcome within a **Mission**. Objectives remain complete once satisfied, even after later edits.
_Avoid_: Task, subtask

**Virtual File**:
A named document that exists only within the current **Mission** and never on the player's host filesystem.
_Avoid_: Host file, disk file

**Virtual Buffer**:
The working contents of a **Virtual File**, including unsaved changes retained while editing another file in the same **Mission**.
_Avoid_: Clipboard, saved file

**Window**:
A view onto a **Virtual Buffer** or the **Help Window**. A mission supports a main window and at most one secondary window.
_Avoid_: Tab, dialog

**Help Window**:
A read-only secondary **Window** containing the simulator's concise guide, rather than the full Neovim help system.
_Avoid_: Help modal, manual

**Mission Limit**:
An optional time or keystroke budget for a **Mission**. Exceeding it causes mission failure and permits a fresh retry.
_Avoid_: Threat meter, score

**Lore Reveal**:
A fixed recovered transmission shown after completing a **Mission** to advance the investigation.
_Avoid_: Lore fragment, generated dialogue

**Ghost**:
The player-controlled operative searching the Aethelgard mainframe for **Echo**.
_Avoid_: Hacker, user character

**Echo**:
Ghost's missing partner, whose uploaded consciousness is revealed during the third **Episode**. Echo is a fixed narrative character, not a runtime AI service.
_Avoid_: Chatbot, generated character

**Neovim Simulator**:
The keyboard-driven game surface supporting the documented subset of Neovim behavior within **Virtual Files**. It is not a complete Neovim installation.
_Avoid_: Custom Vim engine, full Neovim emulator
