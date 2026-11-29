# Technical validation

Choose the evidence after the [mission](LEVEL.md) is defined. Check the effect Rook needs; check the operation only when using it is itself the exercise.

## Submission

In the playable campaign, a write saves the current virtual file and `:w` also asks the game to submit. If the solution is incomplete, keep focus in the editor and report what still fails. A draft preview predicts an outcome: making a valid change and then undoing it before submission must not count as success. In a proposed read-only mission, the confirming action should use the discovery without requiring a write.

| Opening encounter | Accept | Reject or distinguish |
| --- | --- | --- |
| Stalled printer | Remove or comment out the failed job and keep both waiting documents in order | An unchanged queue stays stalled. Missing, changed, added, or reordered jobs prevent restart. |
| Claim | Preserve the carbon copies; give the ticket operator (ECHO), accepted timestamp, and destination on the slip | Collector's name (ROOK), cancelled handoff, rewritten source, missing or duplicate fields. Field order and editing technique are immaterial. |
| Night sort | Both paths hold ticket 41; ordinary tickets are discarded | A primary-only fix, blanket hold, contradictory duplicate settings. A targeted hold exception and a repaired default can both work. |

`openingOutcomes.ts` evaluates the current draft. Observed modes, commands and history events come from the attempt. Suggested keys are review material, not a proficiency score.

## Existing action lessons

Missions 4–15 use `validateTasks.ts`: test from the first incomplete task; earlier completions remain recorded. Text already in place may satisfy the next text check. For an explicitly assessed motion or command, use evidence from the correct context: an executed Ex command, a Normal-mode key suffix, an inclusive Vim cursor, or movement into the requested window. Typing `:w` as file text is not a write; a yank notification is not a command prompt.

Make every required outcome visible in the buffer or current objective. Validate the whole promised result: both relay keys, all three disabled routines, both purged tokens plus the clean token, the outward jump and return, and every Final Gate layer, including Rook's authorization to release Echo. Do not accept a partial edit merely because its first line or one substring matches.

## Evidence for proposed revisions

These checks describe the [reviewed design](LEVEL.md), not current acceptance rules. Keep the existing simulator. Choose evidence that demonstrates the observable result, and record optional techniques separately when observed. Read-only missions should lead to an evidence-backed action without a dummy write or forced motion.

| Missions | Required evidence | Useful negative case |
| --- | --- | --- |
| 1–5 | The two legitimate jobs print; the corrected working register matches the porter’s inventory; both sorter paths hold ticket 41; the restored index opens the attachment; the continuation establishes an available route. | A dropped job, a changed carbon, fallback disposal, a missing index entry, or a superseded route. |
| 6–10 | The intended transfer remains available; the log evidence identifies the responsible process; the intended branch continues; processing produces the report at its original priority; the report viewer exposes the intact lift entry. | A blanket denial, the wrong process, a stopped daemon, a renamed status without processing, or a deleted route record. |
| 11–15 | Release authority matches Echo's signed intake; the scoped rule is accepted; the bad mappings are skipped while the clean one is loaded; the route reaches the switchboard; the release affects Echo alone and opens the verified channel. | Another intake's authorization, a broad rule, a lost clean mapping, a dead end, or release without one of its prerequisites. |

## Verification

Exercise a plausible wrong solution, a different valid editing path, and a write before and after success. Test current-text decisions independently of the editor; verify real keys, prompt closure, help focus, retries, and Chapter boundaries in the browser. File isolation and simulator differences belong in the [behavior audit](NEOVIM_BEHAVIOR_AUDIT.md).
