# Story Arc

**Spoilers for all three episodes.** This is the campaign's narrative reference; [NARRATIVE_DESIGN.md](NARRATIVE_DESIGN.md) defines voice and delivery, and [LEVEL.md](LEVEL.md) maps each mission to the playable curriculum.

## Premise

Ghost enters the Aethelgard Biologics mainframe in 2015 after partner Echo disappears. The apparent rescue becomes an investigation into what Aethelgard did to Echo and what it means to release them.

## Three acts

| Episode | Player understanding | Story movement | Learning movement |
| --- | --- | --- | --- |
| 1 — The Breach, levels 1–5 | Echo is missing; the perimeter holds a trail. | Follow the signal, establish a foothold, blind a watchdog, copy credentials, and open the next manifest. | Learn help, modes, navigation, scrolling, edits, undo/redo, repeat, selection, yank/put, and virtual file operations. |
| 2 — The Trace, levels 6–10 | R&D and its security systems are protecting something more complicated than a captive. | Patch the firewall, trace errors, neutralize hostile code, inspect calls, and clear corrupted reports. | Practice text objects, search, selections, precise motions, and counts. |
| 3 — The Core, levels 11–15 | Echo was uploaded and has become part of the system. | Correlate credentials, restore a backdoor, purge hostile tokens, trace the route, and open the final gate. | Combine split windows, edits, substitution, marks, and earlier skills under keystroke limits. |

## Reveal and ending

The Episode 3 introduction makes the upload explicit. The mission shifts from finding a missing partner to releasing a consciousness embedded in the mainframe. The final gate combines prior skills; its completion log reports that Echo is free, and the ending marks the breach as complete.

Earlier direction in [THEATRE.md](../THEATRE.md) calls the research Project Chimera and sketches a broader mainframe history. Those details are background design, not all established by the current playable text. The shipped story is linear and scripted: there are no generated branches or runtime AI calls.

## Delivery constraints

- Preserve the mystery in the landing screen and early briefings; this document itself is intentionally spoiler-bearing.
- Place clues in mission buffers and recovered logs, with a clear player action attached to each mission.
- Episode transitions and completion screens use fixed authored text. Do not describe unused character systems or speculative dialogue as shipped.
- The story's risks are fictional. The editor operates on in-memory mission files rather than the player's filesystem.
