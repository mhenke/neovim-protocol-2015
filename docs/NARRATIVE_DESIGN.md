# Narrative Design

This document defines how the cyberpunk story supports learning. [STORY_ARC.md](STORY_ARC.md) contains the full plot and spoilers; [LEVEL.md](LEVEL.md) maps it to the current missions.

## Premise and tone

In 2015, Ghost enters the decaying Aethelgard Biologics mainframe to find a missing partner, Echo. The interface is a working surface: logs, configuration files, security notices, and recovered fragments tell the story while giving the player something specific to edit.

The tone is investigative and tense, not a parody of hacking. Early evidence should suggest a disappearance without explaining the final reveal. Security processes are obstacles with recognizable jobs, not arbitrary villains. A successful edit should advance both the technical objective and the investigation.

## Cast and voices

| Source | Role | Voice |
| --- | --- | --- |
| Ghost | Human operative and player | Action expressed through commands and edits, not invented player dialogue |
| Echo | Missing partner; the object of the search | Fragmented, technical recovered logs that become more personal as evidence accumulates |
| Watchdog | Aethelgard security process | Restrained alerts and operational language |
| Aethelgard | Corporate research environment | Incident logs, manifests, configuration, and traces of institutional decisions |

Echo is a fictional character associated with an experimental uploaded consciousness. That story element does **not** imply a chatbot, generative narrative, API call, or AI integration in the product. Text is hand-authored and deterministic.

## Narrative delivery

- **Episode screens:** fixed briefings establish the situation and transition between acts.
- **Mission buffers:** filenames and editable text communicate the immediate threat and provide the actual learning exercise.
- **Objectives and hints:** use ordinary Neovim terms for required actions; the story should not obscure what to type or where to act.
- **In-mission signal intercept:** completing an objective displays that task's `loreFragment` in a non-blocking strip below the editor so each edit visibly advances the trace without interrupting keyboard flow.
- **Level completion:** a fixed recovered log advances the investigation.
- **Failure:** existing time and keystroke limits can end a mission; retry returns the player to its starting state. Do not imply an implemented threat meter, live antagonist, branching conversation, or audio cue.

## Consistency rules

1. Keep Ghost's initial goal clear: locate Echo, not solve the later reveal in advance.
2. Let evidence accumulate in Episodes 1 and 2; disclose the upload in the Episode 3 introduction.
3. Use period-appropriate system language. Avoid modern chatbot or model terminology.
4. Keep all destructive actions inside the virtual mission files. Story stakes must not imply that the player's real files were changed.
5. Update this document and the story arc when changing shipped narrative, rather than treating historical design ideas in [THEATRE.md](../THEATRE.md) as implemented features.
