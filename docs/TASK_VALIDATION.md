# Technical validation

Choose the evidence after the [mission](LEVEL.md) is defined. Check the effect Rook needs; check the operation only when using it is itself the exercise.

## Submission

In the playable campaign, a write saves the current virtual file and `:w` also asks the game to submit. If the solution is incomplete, keep focus in the editor and report what still fails. A draft preview predicts an outcome: making a valid change and then undoing it before submission must not count as success. In a proposed read-only mission, the confirming action should use the discovery without requiring a write.

| Opening encounter | Accept | Reject or distinguish |
| --- | --- | --- |
| Stalled printer | After the assessed edit, keep both waiting documents in order and the failed job out of the active queue | An unchanged queue stays stalled. Missing, changed, added, or reordered jobs prevent restart. |
| Handoff register | After the assessed operator edit, restore ticket 41's desk from the carbon. Preserve the carbon and the cancelled booking. | A partial repair, edited carbon, a removed booking, or a duplicate ticket. The desk repair technique does not matter. |
| Night sort | Both paths hold ticket 41; ordinary tickets are discarded | A primary-only fix, blanket hold, contradictory duplicate settings. A targeted hold exception and a repaired default can both work. |

`openingOutcomes.ts` evaluates the current draft. Observed modes, commands and history events come from the attempt. Suggested keys are review material, not a proficiency score.

Missions 1–3 show a checklist derived from the current draft. Undo or a new mistake can reopen the affected step. Keep unrelated steps complete when their evidence still holds, even if a partial edit blocks submission. The final save stays pending until a valid write advances the mission. Checklist state is presentation; submission still checks readiness from the actual buffer.

## Assessed edits and Aethelgard permissions

Record an assessed editing action only when the Vim adapter resolves the expected operation and an accepted document change produces its intended effect on the intended artifact. A key suffix, an Ex prompt containing a command, a paste of the right result, or an edit denied by policy is not evidence. Keep action evidence for the attempt; always validate the final draft separately. Undo can invalidate the draft even after a technique has been demonstrated.

Yazi Quest separates operation-specific artifact protection (`isProtected` in `src/utils/fsHelpers.ts`) from progress and gives a reason when an operation is refused. Use that distinction here. Apply fictional restrictions when entering a gated mode and at the edit boundary for the relevant artifact. Keep navigation, help, and taught recovery available. Reject denied edits and report what Aethelgard permits in a non-modal message. The simulator should still behave like Neovim elsewhere.

| Mission | Action evidence | Fictional edit policy | Outcome evidence |
| --- | --- | --- | --- |
| 1 · Printer | `dd` removes the failed job line itself, and `:help rook` opens Rook’s field note before `:helpc` or `:q` closes help. | Paused spool permits line removal for the failed job and protects queued documents. Insert and Visual modes are locked. Plain `:help` opens the main contents and does not satisfy the task. | Both waiting jobs remain in order; a valid write restarts the spooler. |
| 2 · Register | `r` changes the operator's `0` to `O`, then a typed Insert-mode edit restores the missing `&` in the desk. | The first repair unlocks Insert mode. The carbon and cancelled booking stay protected even after both actions. | The repaired row matches the carbon. |
| 3 · Sorter | `x` deletes one extra digit from `primary=441`. | The live primary setting initially allows a single-character deletion; that restriction lifts once demonstrated. | Both paths retain ticket 41 and ordinary tickets still go to discard. |

**Campaign unlock map.** Teach a capability at its first useful operation, unlock it there, then leave it available unless an artifact needs protection. Mission 1 grants Normal mode, navigation, line deletion, recovery, and saving; Insert and Visual stay locked. Mission 2 grants single-character replacement, then insertion and appending for the desk repair. Mission 3 grants character deletion, redo, repeat, and `cw`; Mission 4 unlocks yank, put, and Visual mode; Mission 5 unlocks virtual file operations. The Trace explicitly teaches text objects, search, linewise selection, indentation, character finds, and counts; The Core keeps the full learned toolkit and adds splits, substitution, and marks. Later missions still use legacy sequential checks until their redesigns are playable, so this map describes intended availability rather than action evidence for every later technique.

Retest both an accepted edit and a bypass on a real keyboard. Check that the bypass leaves the buffer and demonstrated actions unchanged, that help and undo remain available, and that retries reset the attempt’s permissions. Keep these policies local to their artifacts. Chapter 2 may assess a newly introduced technique with a justified local policy; Chapter 3 should rely on outcomes and protect evidence only where the story requires it.

## Legacy action lessons

Missions 4–15 still use `validateTasks.ts`: earlier completion remains recorded, and some checks use Normal-mode key suffixes and cursor context. Treat those as legacy criteria, not the standard for new Action Tasks. Typing `:w` as file text is not a write; a yank notification is not a command prompt.

Make every required outcome visible in the buffer or current objective. Validate the whole promised result: both relay keys, all three disabled routines, both purged tokens plus the clean token, the outward jump and return, and every Final Gate layer, including Rook's authorization to release Echo. Do not accept a partial edit merely because its first line or one substring matches.

## Evidence for proposed revisions

These checks describe the [reviewed design](LEVEL.md), not current acceptance rules. Keep the existing simulator. Choose evidence that demonstrates the observable result, and record optional techniques separately when observed. Read-only missions should lead to an evidence-backed action without a dummy write or forced motion.

For each redesigned mission, test an equivalent solution, a plausible wrong result, and undo or regression after a checkmark. For any newly taught command, play its exact keyboard path in the browser and verify the actual effect against the Neovim behavior reference. A suggested shortcut must never substitute for checking the result.

| Missions | Required evidence | Useful negative case |
| --- | --- | --- |
| 1–5 | The two legitimate jobs print; the corrected working register matches the porter’s inventory; both sorter paths hold ticket 41; the restored index opens the attachment; the continuation establishes an available route. | A dropped job, a changed carbon, fallback disposal, a missing index entry, or a superseded route. |
| 6–10 | The intended transfer remains available; the log evidence identifies the responsible process; the intended branch continues; processing produces the report at its original priority; the report viewer exposes the intact lift entry. | A blanket denial, the wrong process, a stopped daemon, a renamed status without processing, or a deleted route record. |
| 11–15 | Release authority matches Echo's signed intake; the scoped rule is accepted; the bad mappings are skipped while the clean one is loaded; the route reaches the switchboard; the release affects Echo alone and opens the verified channel. | Another intake's authorization, a broad rule, a lost clean mapping, a dead end, or release without one of its prerequisites. |

## Verification

Exercise a plausible wrong solution, a different valid editing path, and a write before and after success. Test current-text decisions independently of the editor; verify real keys, prompt closure, help focus, retries, and Chapter boundaries in the browser. File isolation and simulator differences belong in the [behavior audit](NEOVIM_BEHAVIOR_AUDIT.md).
