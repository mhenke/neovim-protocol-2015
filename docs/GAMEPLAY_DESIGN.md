# Gameplay design

Use this reference to decide what the player does, what the machine does in response, and why Rook takes the next step. Design priorities are gameplay 40%, narrative 30%, learning 30%: a way to settle trade-offs, not a division of screen time. If a command checklist or a longer briefing makes the investigation worse, change the encounter first; then find a better place to teach the skill.

## First contact and Chapter openings

Give the player an action in the first minute. Let its response raise a specific question about Echo that Rook can investigate immediately. For example: Rook calls Echo; the line answers in Rook's own voice. Calling again is a plausible instinct. Give that choice a revealing response rather than another paragraph about the relay. A returned voice is evidence about the line, not proof that Echo is alive or speaking.

At a Chapter boundary, carry forward something the player recovered. Let a person or machine react to it in a way that changes the player's next decision. A title can orient the player; an extra acknowledgement screen cannot substitute for that reaction.

## Design a Mission before mapping a skill

### Operational Authenticity Principle

Every required edit must have a believable purpose beyond satisfying a validator. The file must represent an artifact a person or machine in the story actually uses. Changing the artifact must produce a corresponding, observable consequence. This is a requirement for every mission.

Read-only investigation also qualifies: Rook needs the evidence to make a decision, and that decision changes what they do next. Never require writing an unchanged file, transcribing a known answer into a field, or performing a motion whose only effect is checking off a lesson. If a quiz box could replace the editor without changing the experience, redesign the encounter.

Before approving a mission, explain why Rook opens the file, what needs inspection or repair, what the action accomplishes, why an editor helps, what changes on screen, and why Rook wants to continue. Use the [stalled printer](LEVEL.md#1--the-stalled-printer--keep) as the benchmark: an ordinary artifact, a real reason to fix it, a safe mistake, and visible output that becomes the next lead.

1. Name what Rook wants now, why it matters personally, and the obstacle the player can act on. Give the player something to try before asking them to compare records.
2. Work through two plausible attempts. What can the player see or hear after each? A wrong guess should distinguish possibilities or expose a risk; a correct one should change what is available, protected, or believed. Let that change supply the reason to continue.
3. Choose the Neovim technique that makes the action easier. Teach an unfamiliar operation on a safe, reversible edit. Then leave a related decision to the player, with help still available. Distinguish the world outcome from evidence that the player used the technique.

Keep the mission goal visible in the briefing and beside the editor. Show the next action without giving away a clue. Use the debrief to show what changed and give Rook a reason to follow the next lead.

Give each mission roughly three to five meaningful tasks. Show progress, highlight the current task without moving editor focus, and cross out completed tasks automatically. A step can make a real repair easier to understand; it cannot turn a particular motion, a deliberate mistake, or an acknowledgment into a gate. At submission, verify the actual outcome independently.

Teach according to what is new to the player. **Foundation** walks through basic commands. **Efficiency** shows why a new technique saves work in a real file and offers a place to practice it; familiar commands can move to optional help. **Mastery** asks players to choose and combine tools. The final release is a cumulative challenge with no new commands. See the [learning progression](LEARNING_DESIGN.md#foundation--efficiency--mastery).

### Color Roles

The game uses semantic color coding to distinguish system actors and status:

- **Primary (Green):** Rook, the active editor, authorized operations. Distinguish system status, active objectives, and completed tasks.
- **Secondary (Amber):** Supporting actions, warnings, and restricted operations. Distinguish warnings and restricted operations.
- **Tertiary (Cyan):** Echo, recovered transmissions, system communication. Distinguish recovered evidence and system communication.
- **Neutral (Wine-black):** Instructions, evidence, and supporting information.
- **Error (Red):** Failures and rejected operations. Distinguish system failures and rejected operations.

## Make the work worth doing

Operational authenticity is the floor. Each mission must also change what Rook can do, what Rook believes, or what Rook owes someone. If its only reward is the next broken file, revise the handoff. Alternate pressure with quiet encounters; a conversation or a read-only discovery can be the right follow-up to a close call.

Build reversals from evidence the player exposed. The earlier reading should make sense at the time and remain legible afterward. Escalate what could be lost, from a piece of paper to a route and then to Echo's ability to leave. Keep that pressure in the fiction unless a timer is genuinely useful to the lesson.

Open and close Chapters with a distinct image and a playable next action or a consequence the player earned. An existing briefing or debrief can carry the moment. Never require waiting for artwork, animation, or a transmission to finish.

## Playtest decision

Start cold at the title and play with the keyboard. Record the first surprising response, the first decision the hint did not make for the player, and the first consequence visible outside a congratulations message. Ask the player what they want to try next and why. If their only reason is "the objective told me to," revise the obstacle or the response before adding dialogue. A scripted keyboard check can establish that a consequence happens; a first-time player is needed to judge whether it makes sense and creates curiosity.

## Case File

A **Mission Submission** files one case file entry with the Mission number, Mission Objective, and evidence observed in the attempt. The record appears in the Mission Debrief for review before the next handoff; a replay replaces that Mission's entry. It tracks campaign continuity without becoming a score or a mastery check.
