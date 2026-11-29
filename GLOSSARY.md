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

**Mission Outcome**:
The change or discovery that fulfills the **Mission Objective**. For example, the printer produces the queued documents, or **Rook** finds evidence that establishes a usable route.
_Avoid_: Task completion, skill demonstration

**Draft Preview**:
Feedback about what a working edit would do if used. A ready **Draft Preview** does not establish a **Mission Outcome**.
_Avoid_: Submission, success

**Task**:
A meaningful step toward a **Mission Objective**. A **Task** can track an outcome or assess a specific action; its **Command Hint** is guidance.
_Avoid_: Objective, subtask

**Outcome Task**:
A **Task** complete while its condition holds, regardless of how the player achieved it. Undoing a repair can reopen it.

**Action Task**:
A **Task** that assesses whether the player performed a specific action. For example, opening a continuation demonstrates access to a second **Virtual File**, regardless of which line the cursor lands on.

**Mission Progress**:
The count of completed **Tasks** in the current **Mission Attempt**. It can decrease if an **Outcome Task** reopens and does not confirm a **Mission Submission** or measure command mastery.

**Command Hint**:
An explanation or example of a Neovim technique that can help with a **Task**. Following a **Command Hint** does not by itself complete the task.

**Mission Submission**:
The successful action that confirms a **Mission Outcome** and ends the **Mission Attempt**. A save that leaves the objective unmet is not a **Mission Submission**.
_Avoid_: Save, draft preview, task completion

**Mission Debrief**:
The account of the **Mission Outcome** after a **Mission Submission**, with a **Lore Reveal** and an opportunity to review editing techniques. It is not proof of mastery.
_Avoid_: Mastery report

**Case File**:
**Rook**'s record of evidence recovered in completed **Missions**, filed once on each **Mission Submission** and reviewed in the **Mission Debrief**. It persists across refreshes and replaces an entry when that Mission is replayed. It is not a score.
_Avoid_: Inventory, achievement list

**Operational Artifact**:
A document a person or machine in Aethelgard actually uses. A print queue tells the spooler what to print; a signed intake record gives **Rook** evidence to weigh against another source.
_Avoid_: Answer field, exercise file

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
A story discovery presented in a **Mission Debrief**, such as evidence the player recovered, a machine's response, or someone's testimony.
_Avoid_: Signal intercept, generated dialogue

**Investigation Lead**:
Evidence that gives **Rook** a reason to take a specific next step. Ticket 41 is a lead when it gives Rook something to bring to the porter.
_Avoid_: Next objective, hint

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
