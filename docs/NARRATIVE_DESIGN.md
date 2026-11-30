# Narrative design

[The story arc](STORY_ARC.md) governs what Rook may know. This document governs who speaks, how their words arrive, and what a player can reasonably infer from them.

| Voice | How it enters play | Direction |
| --- | --- | --- |
| Rook | The player makes the call and the edits. Rook’s notebook records what to do next. | Rook writes down the time before picking up and saves a route on the back of the ticket. Show the practical choice; let the player recognize their own words in the playback. |
| Echo | Handwriting, field notes and recovered logs; the return channel at the end. | Echo asks the porter why he keeps the carbons. Let curiosity about a person leave a clue. Mark earlier notes as recovered: a label saying ECHO is not authentication. |
| Night porter | The claim desk and archived shift notes. | Knows which objects came back and which did not. “Left me the lid” says more than an explanation of research policy. Label an archived note as such. |
| Watcher and the sorters | Access decisions, dispositions, and predicted tray contents. | Respond to the actual edit. Let an ordinary machine doing its job put something Rook cares about at risk. |

Put a clue where the player's action can expose it. Use the debrief for the object or testimony that becomes available on submission, not for an explanation of what the player should have felt. Keep technical hints plain; players learning a command should not have to decode a character's metaphor.

## Carry the evidence forward

Each handoff starts with something the player just recovered or changed. The next person or machine must have a reason to use it. Put errors in the voice of the system that detected them: the printer names a missing job, the sorter shows what each path will discard, and the release controller distinguishes an authorization failure from a broken route. Show what is still possible after a bad edit.

| Chapter | What carries the investigation | Limit on the reveal |
| --- | --- | --- |
| The Breach | A printed slip gives the porter something to match. The lid's disposal tag points to a receipt; the receipt's attachment leads to the R&D manifest. | Echo's name connects the records to the search. Rook recognizes a recording; there is no evidence of a live answer. |
| The Trace | A transfer that still works lets Rook follow a fault to its source. The resulting report contains a route the freight lift can use. | The porter's shift note and lift recording are testimony and clues. Keep Echo's fate open. |
| The Core | Compare signed intake and release authority. The clean memory sketch gives Rook a reason and a starting point to establish a return route. The gate's release receipt and Echo's response confirm the result. | Confirm the upload in Mission 11. Save Echo's direct response for the return channel after release. |

### Case File

The case file is **Rook**'s record of recovered evidence. Each **Mission Submission** files one entry with the **Mission** number, its **Mission Objective**, and the evidence observed during the **Mission Attempt**. The entry is shown in that **Mission Debrief**, where the player can review the campaign so far before the next handoff. Replaying a Mission replaces its entry; retries before a submission do not add one.

Evidence comes from the **Signal Intercepts** recorded by completed **Tasks** and the discoveries observed in the attempt. Do not add a live answer from **Echo** to the case file before the first explicit confirmation in Mission 11, and do not show the case file at the campaign title, where no evidence has been recovered. The chapter banners and existing mission stills are the only artwork; the case file is text on the debrief screen and in the in-editor case file view.

Design precedent: Yazi Quest builds an evidence trail whose meaning changes as later discoveries reinterpret earlier artifacts. Apply that method here — record what each Mission established, attribute discoveries to the artifact and actor that produced them, and let later Missions change their interpretation. Do not copy Yazi Quest's level-specific input paths or gate essential comprehension behind an opaque score; keep progression in explicit campaign orchestration and preserve keyboard input ownership.

The table describes proposed continuity where the [mission review](LEVEL.md) calls for changes. Preserve the existing Chapter boundaries and the carbon's return in the final exchange.

## Pace the encounters

- Give the porter room to hand over the lid before explaining it. His warning returns at the stairwell; his archived voice returns at the lift. Each appearance changes what Rook trusts.
- Let the sorter and daemon each have a clear near miss and a visible moment of relief. The manifest, intake comparison, and memory sketch are quieter. Give them time on screen without enforcing a pause.
- Close The Breach on a threshold, The Trace on a descent, and The Core on a human response. Put the payoff on the existing completion screen. Keep its next action immediately available.

## Cinematic artwork

Use the supplied [chapter banners and mission stills](neovim-protocol-artwork/README.md). The chapter WebPs appear on the existing briefings for Missions 1, 6, and 11: warm paper and green terminals, amber surveillance corridors, then violet server racks. The images establish the setting; text carries every clue. Keep images out of the editing workspace and keyboard order. No full-screen interstitial, animated reveal, or new continue button.

Use these mission stills selectively on the existing narrative screens. The porter still is now on Mission 2’s debrief; the other placements are proposals:

| Still | Placement or review decision |
| --- | --- |
| 1 · Printer | Reserve. The image looks like a paper jam; the playable fault is a missing queued job. The Chapter 1 banner establishes the setting without implying the wrong repair. |
| 2 · Porter; 3 · Sorter | Show the porter and lid after the handoff. The sorter can establish the two trays before the repair, without indicating the outcome. |
| 4 · Attachment | Hold. The two key slots depict the retired puzzle. |
| 5 · Manifest; 6 · Checkpoint | Use the manifest as the stairwell handoff image if the image crop does not suggest a route before it is read. Reserve the checkpoint when the Chapter 2 banner already establishes the same setting. |
| 7 · Monitors; 8 · Control racks; 9 · Transfer station | Favor the monitors at the start of the fault-log investigation. Hold the three-rack image if it implies the old three-routine objective. Hold the medical cart until after the reveal, or omit it if it suggests a physical patient. |
| 10 · Freight lift | Show after the route is recovered, as the threshold into the Core. |
| 11 · Intake; 12 · Cabinet | The intake still may frame document comparison; the Chapter 3 banner takes precedence on entry. Reserve the cabinet if it implies a manual switch instead of an editor repair. |
| 13 · Memory; 14 · Cable tunnel | Use the storage still only after the clean entry opens and only if it doesn't replace the sketch. The tunnel can support the verified-route debrief. |
| 15 · Release | Reserve for the final transmission, once the release receipt is earned. Echo remains a voice. |

## Campaign review before implementation

The proposed sequence alternates repair, conversation, and archival discovery in The Breach; policy, diagnosis, a near loss, and an unsettling discovery in The Trace; comparison, selective repair, and release in The Core. Protect the quieter Missions 5, 11, and 13. If two adjacent scenes only repeat that a record is wrong, cut the repetition or change what the player learns.

Build and playtest one complete handoff at a time. At each Chapter boundary, a cold player should be able to name what changed, what they are risking now, and why they want the next scene. A working command path cannot answer those questions for them.
