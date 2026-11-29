# Mission design and campaign review

This is the encounter map, with spoilers. Each entry distinguishes the playable mission from the proposed design. **KEEP** preserves the central action and consequence. **REFINE** preserves the operational problem and fixes how the player solves it or sees the result. **REDESIGN** replaces a required action that lacks an operational purpose. Mission 2's redesign is playable; proposed changes to Missions 3–15 are review decisions.

The campaign keeps Rook, Echo, 2015, three Chapters, 15 Missions, and the existing Neovim simulator. Design starts with [operational authenticity](GAMEPLAY_DESIGN.md#operational-authenticity-principle); teaching and validation follow in [learning design](LEARNING_DESIGN.md) and [technical validation](TASK_VALIDATION.md).

Missions 1–3 now show the Foundation walkthrough. Extend the visible task format alongside the later redesigns: guide new basic commands in The Breach, demonstrate efficiency techniques at first use in The Trace, then give short outcome checks in The Core. Mission 15 combines prior skills without introducing a new command.

## Chapter 1 · The Breach

**Intimate mystery.** Open on the rain-dark switchboard, one illuminated line, and Rook's own voice. Alternate hands-on repairs with the porter and a quiet archival search. Close on the first step into R&D: the service stairwell is open, but the porter’s note warns that the camera in the dark is the one to watch.

### 1 · The stalled printer — KEEP

- **Artifact and reason:** The spooler opens `print.queue` after Rook's own voice comes back on Echo's line. A parcel slip from that line is trapped behind a missing test page.
- **Work and skills:** Remove the failed job with `dd` in Normal mode. Aethelgard locks Insert mode and seals the remaining queue during recovery. Guide `j` and `:w`; offer `u` for recovery.
- **Checklist:** Jump to Rook’s field note with `:help rook` and close help with `:helpc` or `:q`, remove the failed job, verify the two waiting jobs, then save. Plain `:help` opens the main contents instead. The removal step teaches how to find the line; moving onto it alone does not count as a repair.
- **Consequence and lead:** An unchanged queue stays stalled; dropping the real jobs prevents restart. A valid save produces the shift roster and ticket 41, naming Echo as operator. The printed slip gives Rook a reason to visit the porter.
- **Dramatic beat:** A call fails to reach anyone. A noisy, ordinary printer gives Rook the first tangible lead instead.
- **Verdict:** The spooler uses the edited artifact directly. This is the benchmark for the rest of the campaign.
- **Benchmark check:** Play from the title, verify rejected edits, undo after a valid preview, replay reset, help focus, and the printed slip's handoff to Mission 2. A first-time player playtest is still needed to assess whether the lead creates curiosity.

### 2 · The missing parcel — REDESIGN

- **Playable work and skills:** The porter has an unclaimed item and two records that no longer agree. In `handoff.register`, use `r` on the operator’s smudged name. That unlocks Insert mode to restore the desk’s missing `&`. The carbon and cancelled booking are protected.
- **Checklist:** Restore the operator, restore the desk, preserve the carbon and register, then save.
- **Consequence and lead:** The corrected register matches the porter’s inventory to ticket 41. He can hand over the lid and a carbon copy; the disposal tag in the lid sends Rook to the sorter. A changed original or mismatched row leaves the lid unclaimed.
- **Dramatic beat:** The carbon says *delivered*. The porter sets an empty lid on the counter: “That's all they brought back.” He admits Echo asked him to keep the carbon. The discrepancy turns a delivery into an investigation.
- **Verdict:** The redesign replaces the former claim form with reconciliation of the register the porter actually files.

### 3 · The night sort — KEEP

- **Artifact and reason:** `watchdog_daemon.ini` controls the two sorting paths that could destroy the receipt tagged inside the lid.
- **Work and skills:** Use `x` for the primary spool’s restricted spot repair. The fallback and disposition rules accept any valid edit. Let the player choose between a targeted exception and a safe default.
- **Checklist:** Fix the primary spool, fix the fallback spool, verify the hold and discard policy, then save.
- **Consequence and lead:** The preview distinguishes the primary and fallback paths. On a safe write both paths retain ticket 41 while ordinary tickets still go to discard. The saved receipt contains a sealed attachment.
- **Dramatic beat:** The first path looks safe until the fallback sends the receipt to disposal. On the valid write it lands in the keep tray. That near miss gives way to the surprise of an attachment the porter never saw.
- **Verdict:** The conditions are observable and there is more than one working edit. Keep the rule-based problem and check that the preview matches the submitted outcome.

### 4 · The attachment — REDESIGN

- **Playable:** `key_vault.txt` puts keys, an ECHO label, and their destinations in one buffer. Rook needs the attachment, but copying three given strings teaches registers without explaining why the relay lost that configuration.
- **Proposed work and skills:** The attachment's recovery index is missing whole records after a spool fault. Use the intact duplicate on the receipt to restore the missing entries in the working index, leaving the source and neighboring entries intact. Whole-line yank and put are useful here; introduce Visual selection where only part of a line belongs in the repaired record.
- **Consequence and lead:** The attachment reader can open the manifest; an incomplete or damaged index leaves it sealed. The manifest points Rook toward R&D.
- **Dramatic beat:** The recovered manifest records the parcel as moved *after* its public delivery entry. Echo marked the duplicate to preserve that discrepancy; the paperwork was a way to leave a trail.
- **Verdict:** Preserve the sealed attachment and the copy skills. Replace key stuffing with repair of the index the reader needs.

### 5 · The manifest — REFINE

- **Playable:** `manifest.log` names `manifest_part_2.log`, whose only useful line gives the stairwell route. Opening a continuation is natural; writing an unchanged first file is busywork.
- **Proposed work and skills:** Open the continuation because the current manifest identifies the route but leaves its availability to the continuation. Read the later access note to distinguish the usable service stairwell from a superseded route. `:e` is the natural operation; no write to the evidence is needed.
- **Consequence and lead:** Rook takes the available stairwell into R&D. The route used on the Chapter transition is evidence that the investigation mattered.
- **Dramatic beat:** The obvious staffed route is closed in the continuation. The overlooked service stair is open. At the threshold Rook finds the porter’s warning, which reads differently now that Rook knows the porter kept evidence.
- **Verdict:** Keep the two-file read. Remove the empty save and make the second file change the route decision.

## Chapter 2 · The Trace

**Surveillance thriller.** Open at the bottom of the stairwell. A transfer lamp comes on; its movement also draws Watcher. Alternate policy edits, diagnosis, a near loss, and a quieter reconstruction. Close on an empty freight lift answering from below and a recording that mentions a cable where Rook expected a person.

### 6 · The transfer policy — REFINE

- **Playable:** `firewall.json` has an allow rule relevant to Watcher and two dummy marker words. Changing the policy has a purpose; removing `delete_me` and `and_space` does not.
- **Proposed work and skills:** Rook opens the transfer's access policy because Watcher is following it. Repair the affected rule without breaking the authorized transfer. A quoted value is a natural text-object exercise. Drop dummy cleanup.
- **Consequence and lead:** Show Watcher denied and the intended transfer still available. A malformed or blanket-deny policy should expose what Rook has blocked. The result lets Rook read the fault log.
- **Dramatic beat:** Each movement lights two indicators: the transfer and its observer. The correct policy leaves the transfer lamp lit when Watcher goes dark. The silence buys a chance to investigate.
- **Verdict:** Keep the policy edit; make the transfer's continued operation part of the outcome.

### 7 · The fault log — REFINE

- **Playable:** Search `system.log` for a known code to identify `security_daemon.js`. The dummy filler and required centering and repeat-search motions add no evidence.
- **Proposed work and skills:** Follow the affected transfer through several real entries. Search and repeat search to find the matching failure and its owning process; offer centering only to put surrounding entries in view. Leave the log intact.
- **Consequence and lead:** The correlated entries give Rook a reason to inspect the daemon. The selected source should matter; reaching a particular viewport position should not.
- **Dramatic beat:** Ordinary status entries say the transfer succeeded; the fault log records the same transfer being sent back for recovery. Rook follows the repeated events to the daemon rather than trusting the status display.
- **Verdict:** Keep read-only diagnosis and search. Replace waypoint checks with evidence that identifies the next artifact.

### 8 · The daemon — REFINE

- **Playable:** `security_daemon.js` contains three calls to comment out. Rook has a reason to stop those actions, but mandatory visual selection and indentation change no behavior, and nothing shows that the daemon's useful work survives.
- **Proposed work and skills:** The log identifies a recovery branch running at the wrong stage. Disable that branch while preserving ordinary transfer work. A contiguous block gives linewise selection and repeat a real use; indentation is only useful where the artifact needs it.
- **Consequence and lead:** Show the valid transfer continuing and the destructive branch idle. A broad edit that stops the entire daemon leaves the transfer stalled. The preserved output supplies the incoming material for Mission 9.
- **Dramatic beat:** The recovery branch is about to discard the only surviving transfer copy. The repair leaves the transfer running while that branch goes idle. Let the successful transfer acknowledgment land before the next problem.
- **Verdict:** Keep the daemon repair. Replace formatting gates with a simulated transfer outcome.

### 9 · The transfer repair — REDESIGN

- **Playable:** In `process.js`, Rook swaps `raw` for `processed` and matches parentheses. Renaming a status does not process anything; the matching motion proves no repair.
- **Proposed work and skills:** The transfer worker is sending an intact payload to the wrong processing step. Inspect the nearby calls and repair the broken handoff without changing priority or bypassing processing. Offer character finds to reach arguments and `%` where matching a nested call helps identify its bounds.
- **Consequence and lead:** The worker processes the input and emits a damage report with the original priority. A changed label or a skipped stage does not produce that output.
- **Dramatic beat:** The repaired worker emits a report for an intact payload with no normal destination recorded. Something survived, but the display that called it delivered cannot tell Rook where it went.
- **Verdict:** Replace the manual status stamp with a repair whose output earns the stamp.

### 10 · The damage report — REFINE

- **Playable:** `report.txt` has three identical errors, a separator, and “Final report needed.” Required travel to the separator and paragraph boundary yields no clue. The debrief supplies a lift address the file never contained.
- **Proposed work and skills:** Put intact route records in the report beside a bad repeated block. Rook repairs a working copy so the route viewer can read it. A counted delete handles one contiguous run; targeted substitution can repair a recurring damaged delimiter across intact route records. Teach the efficiency gain on a real portion of the report and let the player choose how to finish.
- **Consequence and lead:** The viewer shows the freight-lift entry that was already present. Deleting intact rows loses the route. The lift result carries directly into Core intake.
- **Dramatic beat:** The report puts the transfer at the underground lift, contradicting its completed delivery status. The car arrives empty. Its recorder plays the porter’s recollection of being asked for a cable. Go down to learn what the cable carried.
- **Verdict:** Keep report repair; give the report real contents, a reader, and a causal handoff.

## Chapter 3 · The Core

**Quiet dread into a rescue.** Open on the scale of the Core, then draw attention to two small records. Mission 11 changes the goal from finding a missing person to getting Echo out. Move from institutional procedure to a personal memory, then bring the risk of a failed release back before the final write. Close on the switchboard again, this time with someone answering.

### 11 · Intake and authorization — REFINE

- **Playable:** `main.log` reveals Echo's signed upload; `credentials.cfg` says access is authorized. A split makes comparison possible, but the documents barely need comparing and switching back left is a mandatory gesture.
- **Proposed work and skills:** Check that the release authorization refers to the same signed intake record, with an older or unrelated entry present to make comparison useful. A split helps keep the two artifacts in view; no edit or fixed focus sequence is needed.
- **Consequence and lead:** Rook can distinguish Echo's eligible release from another record and proceed against the correct request. Keep the first explicit upload confirmation here.
- **Dramatic beat:** The signed intake identifies Echo as the uploaded process. Authorization for that intake establishes a way out, without explaining what choice Echo had going in. Rook crosses out “find Echo” and starts working on release.
- **Verdict:** Preserve the reveal and two-file inspection. Give the split comparison a question only the two sources together can answer.

### 12 · The release rule — REDESIGN

- **Playable:** `backdoor.js` changes indentation and joins lines around an unchanged `unlock_all()` call. Neither operation changes what the JavaScript does.
- **Proposed work and skills:** Use a release controller's rule file with a documented record format. Repair a rule split by a damaged export so the controller can read the condition and action as one record. Joining is useful because the record format requires it. The authorization must apply to Echo's release only.
- **Consequence and lead:** The controller accepts a scoped request and checks the memory map before opening the path. An incomplete rule or one that applies to every intake stays rejected.
- **Dramatic beat:** Authorization is real but the release rule is broken. The working repair brings up a memory check instead of an open gate. Rook learns a release can succeed on paper while taking part of Echo with it.
- **Verdict:** Replace cosmetic reformatting. Keep line joining if a genuine record boundary matters; omit indentation here otherwise.

### 13 · The memory map — REFINE

- **Playable:** `memory_map.dat` asks Rook to change two `MALICIOUS` labels to `PURGED` and preserve `TOKEN_CLEAN`. The clean entry contains Echo's sketch, but changing status words looks like reporting a purge instead of performing one.
- **Proposed work and skills:** Show those entries as load directives the handoff reader actually follows. Remove the bad mappings or change them to the reader's ignore form. Targeted substitution is efficient across repeated directives; the valid memory mapping must survive.
- **Consequence and lead:** The reader skips the bad mappings and still opens Echo's sketch. Show why a blanket edit would discard the way back.
- **Dramatic beat:** Behind the failing mappings is a small sketch of the switchboard, its paper marked by a tea ring. Give the player a moment to look before revealing that Echo drew a way back; the sketch is a practical clue and a piece of someone Rook knows.
- **Verdict:** Keep selective protection and the substitution opportunity. Make the map control what gets loaded.

### 14 · The return route — REDESIGN

- **Playable:** `file_A.log` contains `MARKER_ALPHA`, filler, and `JUMP_TARGET`. Leaving and returning to a marker neither plots nor verifies a route.
- **Proposed work and skills:** Use Echo's sketch to inspect a real route ledger. Compare separated origin and destination records and correct the missing return leg in the working route. Marks and jump history help keep the origin in view while checking the far end; they do not establish connectivity.
- **Consequence and lead:** The gate preview can trace a continuous path back to the switchboard. A dead-end route leaves the return channel unavailable. The verified route becomes an input to the final release.
- **Dramatic beat:** One plausible return leg ends at the loop that replayed Rook’s call in Mission 1. Establish this from the ledger and route preview. The verified leg reaches the real switchboard; Rook now understands why the opening call could never reach Echo.
- **Verdict:** Replace placeholder navigation with route verification people and machines can use.

### 15 · The final release — REDESIGN

- **Playable:** `FINAL_GATE.lock` asks for status, key, signature and redirect placeholders, with the key already printed in the same file. The release receipt is a strong payoff to a final task that mostly batches answer fields.
- **Proposed work and skills:** An interrupted release left a stale attempt queued ahead of the corrected one and the corrected record missing its return leg. Compare the transaction with the signed authorization and route ledger across buffers, remove the stale attempt, restore the verified leg, and submit the scoped release. Preserve the selective memory handoff and other intakes. This is the cumulative challenge: the player chooses from previously taught skills, with no new commands.
- **Consequence and lead:** Distinguish a stale attempt, an authorization failure, and an unavailable route. A valid submission produces the release receipt and opens the return channel. Echo hears the carbon Rook kept.
- **Dramatic beat:** The stale attempt can still go first and return the release to the old path. The repaired write produces a receipt, then the return light comes on. The paper crackles. Echo recognizes it before saying Rook’s name, giving Rook an answer no system status could supply.
- **Verdict:** Preserve Rook's responsibility for the release and the final exchange. Replace unlocking by transcription with a transaction whose outcome depends on the work of the Chapter.

## Case File

One entry is filed on each **Mission Submission**, keyed by Mission number. It records the Mission Objective and the evidence observed during the attempt, and appears in the Mission Debrief. Replaying that Mission replaces the entry. The record persists across refreshes and gives the player campaign progress without a score. See [narrative design](NARRATIVE_DESIGN.md#case-file) for the evidence rules and reveal limits.
