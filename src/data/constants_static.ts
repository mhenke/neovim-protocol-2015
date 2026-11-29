import type { StaticMissionContent } from '../types';

import { handoffRegister, previewArchive, previewHandoffRegister, previewPrintQueue, printQueue } from '../utils/openingOutcomes.ts';

export const STATIC_MISSIONS: Record<number, StaticMissionContent> = {
  // --- CHAPTER 1: FOUNDATION ---
  1: {
    briefing: '“Are you there?” Three seconds later, you hear it in your own voice. Beside the switchboard, the desk printer flashes STALLED. A missing test page blocks a parcel slip from Echo’s line. The paused spooler allows removal of the failed job only. Save the repaired queue to restart it.',
    initialText: printQueue,
    targetText: [], tasks: [], inspectDraft: previewPrintQueue,
    loreReveal: 'The printer starts up. Out come the parcel slip and the shift roster. The slip reads: TICKET 41 / OPERATOR: ECHO / ACCEPTED. Take it to the night porter and ask who signed for the parcel.',
    hints: [
      'The editor starts in Normal mode, where keys act on the file. Press j to move down to the failed test page, then dd to remove that line. Leave the parcel slip and shift roster queued.',
      'In Normal mode, k moves up and u undoes a change. Try undoing if you remove a document by mistake.',
      'The spool is sealed during recovery. You can inspect it, but only a whole-line removal of the failed job is accepted.',
      'Type :help rook and press Enter to jump to Rook’s field note. Plain :help opens the main contents. Close help with :helpc or :q and Enter.',
    ],
  },

  2: {
    briefing: 'You bring ticket 41 to the night porter. “Book says delivered,” he says. “Something came back, but I can’t sign it out against this.” He shows you a damaged row in his working register and slides the intact carbon under the window.',
    initialText: handoffRegister,
    targetText: [], tasks: [], inspectDraft: previewHandoffRegister,
    loreReveal: 'The porter files the repaired register and sets an empty lid on the counter. “That’s all they brought back. Echo asked me to keep the carbon. Here. Take it.” Inside the lid, a tag puts ticket 41’s receipt in tonight’s disposal run.',
    hints: [
      'Leave the carbon and the cancelled booking intact. In the working register, move to the zero in ECH0. Press r, then Shift+O to replace that character. Compare the rest of ticket 41’s row with the carbon.',
      'r replaces the character under the cursor and stays in Normal mode. That correction unlocks Insert mode. Press i to insert before the cursor, a to append after it, and Esc to return to Normal mode.',
      'Use j and k to move between rows and h and l to move within a row. Press u in Normal mode to undo a mistake.',
    ],
  },

  3: {
    briefing: 'The porter kept the parcel lid. Inside was a tag for ticket 41’s receipt, marked for disposal. The night sort checks the receipt twice.',
    initialText: ['# NIGHT SORT / ticket 41', '# Both spools need the ticket number. An exception overrides its hold.', 'primary=441', 'fallback=441', 'exception=discard:41', 'receipt=discard', 'ordinary=discard'],
    targetText: [], tasks: [], inspectDraft: previewArchive,
    loreReveal: 'Both sorters spare ticket 41’s receipt. It carries a sealed attachment with two key slots, one marked ECHO and one left for you.',
    hints: [
      'Set primary and fallback to 41. Check that the preview shows hold on both paths and discard for ordinary tickets.',
      'The primary spool allows a single-character deletion first. Use x to remove a doubled digit. Press u to undo or Ctrl-r to redo a repair.',
      'The exception overrides receipt. Either change the exception or remove it and set receipt=hold. As an optional shortcut, cw changes a word and enters Insert mode.',
    ],
  },

  4: {
    briefing: "The relay needs both vault keys and the ECHO signal. Copy them into the relay settings. Leave the original vault lines in place.",
    initialText: [
      "// VAULT — copy, do not cut",
      "primary_key: 8c6f-a1e4-b3d8-2a9f",
      "secondary_key: aaaa-bbbb-cccc-dddd",
      "// RELAY CONFIG",
      "[secondary_auth]",
      "[auth]",
      "signal: ECHO",
      "relay: "
    ],
    targetText: [],
    loreReveal: "The relay opens the attachment. It’s a manifest. The first page names a second file.",
    hints: [
      "On primary_key, press yy to copy the line. On [auth], press p to paste it below.",
      "On secondary_key, press yy. On [auth], press P to paste it above, under [secondary_auth].",
      "On the E in signal: ECHO, press v, e, then y to select and copy ECHO. On relay:, press $ then p to paste at the end.",
      "Press u to undo a misplaced copy. Write with :w after all three copies are in place."
    ],
    tasks: [
      {
        description: "Copy the whole primary_key line from the vault.",
        type: "verify_key_sequence", expectedKeySequence: ["y", "y"], target: { kind: "cursor", value: "primary_key: 8c6f-a1e4-b3d8-2a9f" }, loreFragment: "LOG_04A: 'Got the primary key.'", keyHint: "yy"
      },
      {
        description: "Paste the primary_key line below [auth].",
        type: "contains", value: "[auth]\nprimary_key: 8c6f-a1e4-b3d8-2a9f", loreFragment: "LOG_04B: 'Primary key in place.'", keyHint: "p"
      },
      {
        description: "Copy the whole secondary_key line from the vault.",
        type: "verify_key_sequence", expectedKeySequence: ["y", "y"], target: { kind: "cursor", value: "secondary_key: aaaa-bbbb-cccc-dddd" }, loreFragment: "LOG_04C: 'Got the secondary key.'", keyHint: "yy"
      },
      {
        description: "Paste the secondary_key line above [auth], under [secondary_auth].",
        type: "contains", value: "[secondary_auth]\nsecondary_key: aaaa-bbbb-cccc-dddd\n[auth]", loreFragment: "LOG_04D: 'Secondary key in place.'", keyHint: "P"
      },
      {
        description: "Move to the E in signal: ECHO and start a Visual selection.",
        type: "verify_key_sequence", expectedKeySequence: ["v"], target: { kind: "cursor", value: "ECHO" }, loreFragment: "LOG_04E: 'Selecting the signal.'", keyHint: "v"
      },
      {
        description: "Copy the whole word ECHO. Paste it at the end of relay:.",
        type: "contains", value: "relay: ECHO", loreFragment: "LOG_04F: 'The relay carries the signal.'", keyHint: "e then y; on relay: press $ then p"
      }
    ]
  },

  5: {
    briefing: "The attachment contains a manifest in two files. Write the first file, then open the continuation it names.",
    initialText: ["// manifest.log", "Route into R&D continues in manifest_part_2.log."],
    files: {
      "manifest_part_2.log": "// manifest_part_2.log\nR&D ENTRY: service stairwell",
    },
    targetText: [],
    loreReveal: "ROOK / notebook: “R&D stairwell. Copied the route onto the back of ticket 41. If the screen goes dark, I can still get there.”",
    hints: [
      "`:w` writes the current in-memory file. Press Enter to execute a colon command.",
      "`:q` closes the current window; it refuses to discard unsaved changes.",
      "`:wq` writes and quits; `:q!` quits without saving.",
      "Leaving the campaign from the main window requires confirmation. Closing help does not.",
      "`:e <filename>` opens an available in-game file."
    ],
    tasks: [
      {
        description: "Write manifest.log before opening the continuation.",
        type: "run_command", value: ":w", loreFragment: "LOG_05A: 'Committing my trace.'", keyHint: ":w"
      },
      {
        description: "Open manifest_part_2.log to read the R&D route.",
        type: "run_command", value: ":e manifest_part_2.log", loreFragment: "LOG_05B: 'Following the breadcrumbs.'", keyHint: ":e manifest_part_2.log"
      }
    ]
  },
  // --- CHAPTER 2: EFFICIENCY ---
  6: {
    briefing: "The stairwell leads to Watcher’s access rule. Set policy to deny and remove both temporary words from marker. Keep the quotes and braces.",
    initialText: ["// firewall.json", "{\"policy\": \"allow\", \"ports\": [80], \"desc\": \"<temporary>\", \"marker\": \"delete_me and_space\"}"],
    targetText: [],
    loreReveal: "ROOK / notebook: “Watcher can’t follow the transfer now. I can read the system log without leaving it a new trail.”",
    hints: ["On allow, use ci\" then type deny and press Esc.", "On delete_me, use diw to delete just the word.", "On and_space, use daw to delete the word and its adjacent space. Leave the marker’s quotes in place."],
    tasks: [
      { description: "Set the policy value to deny. Keep it in quotes.", type: "contains", value: '"policy": "deny"', loreFragment: "LOG_06A: 'Watcher denied.'", keyHint: 'On allow: ci", type deny, Esc' },
      { description: "Remove delete_me from inside marker.", type: "missing", value: "delete_me", loreFragment: "LOG_06B: 'Inner word deletion.'", keyHint: "diw" },
      { description: "Remove and_space and its adjacent space. Leave the marker’s quotes in place.", type: "missing", value: "and_space", loreFragment: "LOG_06C: 'Temporary marker cleared.'", keyHint: "daw" },
    ]
  },
  7: {
    briefing: "With Watcher blocked, you can check a fault Echo noted. Find the code, center its line, then search again from ERROR on the next line.",
    initialText: ["// system.log", ...Array(20).fill("..."), "ERROR: 0xDEADBEEF", "INFO: another ERROR here (security_daemon.js)", ...Array(20).fill("...")],
    targetText: [],
    loreReveal: "The INFO entry names security_daemon.js. Echo had circled it: “Why does this ERROR say INFO? I nearly skipped it.”",
    hints: ["Type /0xDEADBEEF and press Enter to find the exact code.", "Press zz on the code to center the line.", "Move onto ERROR on the INFO line below. Press * to search for the same word."],
    tasks: [
      { description: "Find the exact error code 0xDEADBEEF.", type: "cursor_on", value: "0xDEADBEEF", loreFragment: "LOG_07A: 'There. A signature.'", keyHint: "/0xDEADBEEF then Enter" },
      { description: "Center the line while the cursor is still on 0xDEADBEEF.", type: "verify_key_sequence", expectedKeySequence: ["z", "z"], target: { kind: "cursor", value: "0xDEADBEEF" }, loreFragment: "LOG_07B: 'Need to see the context.'", keyHint: "zz" },
      { description: "Move onto ERROR in the INFO line below. Search for the same word.", type: "verify_key_sequence", expectedKeySequence: ["*"], target: { kind: "cursor", value: "ERROR" }, loreFragment: "LOG_07C: 'This pattern is repeating.'", keyHint: "j0fE then *" }
    ]
  },
  8: {
    briefing: "The log points to the security daemon. Indent its three routines together. Comment them out without deleting the lines.",
    initialText: ["// security_daemon.js", "exec_purge();", "exec_alert();", "exec_lockdown();"],
    targetText: ["// security_daemon.js", "//   exec_purge();", "//   exec_alert();", "//   exec_lockdown();"],
    loreReveal: "The daemon can no longer purge, flag, or lock the transfer. Rook leaves the three routines in the file for the next shift to read.",
    hints: ["On line 2, press V, then 2j to select all three routines. Press > to indent them together.", "On the first indented routine, press 0i//, then Space and Esc.", "Press j0. to repeat the comment on the next line. Press j0. again for the last line."],
    tasks: [
      { description: "Start a whole-line selection on the first routine.", type: "run_command", value: "V", loreFragment: "LOG_08A: 'Isolating the hostile routines.'", keyHint: "V on line 2" },
      { description: "Extend the selection to all three routines and indent them together.", type: "contains", value: ["  exec_purge();", "  exec_alert();", "  exec_lockdown();"], loreFragment: "LOG_08B: 'Shifting the code block.'", keyHint: "2j then >" },
      { description: "Add // and a space at the start of each indented routine.", type: "contains", value: ["//   exec_purge();", "//   exec_alert();", "//   exec_lockdown();"], loreFragment: "LOG_08C: 'Neutralized.'", keyHint: "0i//, Space, Esc; then j0. twice" }
    ]
  },
  9: {
    briefing: "The daemon is quiet. Change the transfer’s status, then check the matching parentheses before writing.",
    initialText: ["process(data, 'raw', {priority: 1});"],
    targetText: ["process(data, 'processed', {priority: 1});"],
    loreReveal: "The transfer comes back stamped PROCESSED, still at its original priority. Clipped to it is a damage report.",
    hints: ["From the start of the line, press f' to reach the first quote. Move onto raw and use cw to change the word.", "Press f) to move to the closing parenthesis. Press % to jump to its match."],
    tasks: [
      { description: "Change raw to processed. Leave priority: 1 as it is.", type: "contains", value: "'processed'", loreFragment: "LOG_09A: 'Marking the data as clean.'", keyHint: "f' l cw, type processed, Esc" },
      { description: "Move to the closing parenthesis and jump to its matching opening parenthesis.", type: "verify_key_sequence", expectedKeySequence: ["%"], target: { kind: "cursor", value: "(" }, loreFragment: "LOG_09B: 'Checking the function scope.'", keyHint: "f) then %" }
    ]
  },
  10: {
    briefing: "The processed transfer came with a damage report. Inspect the separator and the final paragraph, then remove the three corrupt entries.",
    initialText: ["// report.txt", "ERROR: Corrupt", "ERROR: Corrupt", "ERROR: Corrupt", "", "---", "", "Final report needed."],
    targetText: [],
    loreReveal: "Under the three corrupt entries is the address for the freight lift. Rook writes it beside the stairwell route.",
    hints: ["From the first line, 5j moves down five lines to the separator.", "G goes to the last line. { jumps back to the start of its paragraph.", "On the first corrupt line, 3dd deletes three lines."],
    tasks: [
      { description: "From the top line, move five lines down to the --- separator.", type: "cursor_on", value: "---", loreFragment: "LOG_10B: 'Jumping past the noise.'", keyHint: "gg then 5j" },
      { description: "Go to the final report line, then jump back to its paragraph boundary.", type: "run_command", value: "{", loreFragment: "LOG_10C: 'Back to the source of the problem.'", keyHint: "G then {" },
      { description: "On the first ERROR line, delete all three corrupt entries at once.", type: "missing", value: "ERROR: Corrupt", loreFragment: "LOG_10A: 'A single command to wipe the slate clean.'", keyHint: "2G then 3dd" }
    ]
  },
  // --- CHAPTER 3: MASTERY ---
  11: {
    briefing: "The freight lift brought you to Core intake. Echo’s signed receipt says UPLOAD COMPLETE. Check whether the credentials authorize release.",
    initialText: ["// main.log — CORE INTAKE", "ECHO / UPLOAD COMPLETE / RELEASE PENDING / SIGNED: ECHO", "See credentials.cfg"],
    files: {
      "credentials.cfg": "// credentials.cfg\naccess=authorized\nsource=main.log",
    },
    targetText: [],
    loreReveal: "The credentials authorize a release. ROOK / notebook: “Crossed out ‘find Echo.’ Had to put the pencil down for a minute. Next: open the gate.”",
    hints: ["`:vs <file>` opens a vertical split.", "`:wincmd h` focuses the left window; `:wincmd l` focuses the right."],
    tasks: [
      { description: "Open credentials.cfg beside main.log. Look for access=authorized.", type: "run_command", value: ":vs credentials.cfg", loreFragment: "LOG_11A: 'Comparing the log to the key file.'", keyHint: ":vs credentials.cfg" },
      { description: "Return to the main.log window on the left. No edits needed.", type: "run_command", value: ":wincmd h", loreFragment: "LOG_11B: 'Cross-referencing.'", keyHint: ":wincmd h" }
    ]
  },
  12: {
    briefing: "The credentials let you request release. Put the override rule on one line so its condition and action are together.",
    initialText: ["// backdoor.js", "if (key === 'override') {", "  unlock_all()", "}"],
    targetText: ["if (key === 'override') { unlock_all() }"],
    loreReveal: "In the margin of the release code, a note from Echo: “Someone put a way out in here. I wish I knew their name.”",
    hints: ["On unlock_all(), press >> to indent the line.", "On the if line, press J twice to join it with the two lines below."],
    tasks: [
      { description: "Indent the unlock_all() line one level.", type: "contains", value: "    unlock_all()", loreFragment: "LOG_12A: 'Proper structure reveals intent.'", keyHint: "3G then >>" },
      { description: "Join the if line with the two lines below it.", type: "contains", value: "if (key === 'override') { unlock_all() }", loreFragment: "LOG_12B: 'Consolidating the logic.'", keyHint: "2G then JJ" }
    ]
  },
  13: {
    briefing: "The release path passes through this memory map. Change MALICIOUS to PURGED in both flagged entries. Leave TOKEN_CLEAN as it is.",
    initialText: ["// memory_map.dat", "TOKEN_MALICIOUS_A", "TOKEN_MALICIOUS_B", "TOKEN_CLEAN"],
    targetText: ["// memory_map.dat", "TOKEN_PURGED_A", "TOKEN_PURGED_B", "TOKEN_CLEAN"],
    loreReveal: "The clean entry opens. It’s Echo’s sketch of the switchboard. A tea ring cuts right through the return light.",
    hints: ["Use :%s/MALICIOUS/PURGED/g and press Enter to change both flagged entries."],
    tasks: [
      { description: "Make TOKEN_PURGED_A and TOKEN_PURGED_B. Keep TOKEN_CLEAN unchanged.", type: "contains", value: "TOKEN_PURGED_A\nTOKEN_PURGED_B\nTOKEN_CLEAN", loreFragment: "LOG_13A: 'Both hostile tokens purged; clean memory preserved.'", keyHint: ":%s/MALICIOUS/PURGED/g" }
    ]
  },
  14: {
    briefing: "Echo’s switchboard sketch gives you a starting point. Mark it, find the gate in the same log, then use the last jump to return.",
    initialText: ["// file_A.log", "MARKER_ALPHA", ...Array(50).fill("..."), "// FINAL GATE", "JUMP_TARGET"],
    targetText: [],
    loreReveal: "ROOK / notebook: “Marked the way back to the switchboard. No point opening the gate if we can’t find our way home.”",
    hints: ["Move to MARKER_ALPHA and press ma to set mark 'a'.", "Find JUMP_TARGET with /JUMP_TARGET and Enter.", "Press '' (two apostrophes) to return to the position before that jump.", "`'a` jumps back to mark a; Ctrl-o / Ctrl-i navigate older and newer jumps."],
    tasks: [
      { description: "Set mark `a` while the cursor is on MARKER_ALPHA.", type: "verify_key_sequence", expectedKeySequence: ["m", "a"], target: { kind: "cursor", value: "MARKER_ALPHA" }, loreFragment: "LOG_14A: 'Anchoring my position.'", keyHint: "ma" },
      { description: "Visit JUMP_TARGET near the end of the log (try `/JUMP_TARGET` and Enter).", type: "cursor_on", value: "JUMP_TARGET", loreFragment: "LOG_14B: 'Target found. Now trace the way back.'", keyHint: "/JUMP_TARGET" },
      { description: "Return to MARKER_ALPHA with `''` after visiting the target.", type: "verify_key_sequence", expectedKeySequence: ["'", "'"], target: { kind: "cursor", value: "MARKER_ALPHA" }, loreFragment: "LOG_14C: 'There and back again.'", keyHint: "''" }
    ]
  },
  15: {
    briefing: "The gate needs four entries: unlocked status, the master key, your callsign in AUTH, and an active REDIRECT for Echo.",
    initialText: [
        "// FINAL_GATE.lock", 
        "1 STATUS: [LOCKED]", 
        "2 KEY: [REDACTED]", 
        "3 AUTH: [NONE]",
        "4 REDIRECT: [inactive]",
        "// MASTER KEY: 8c6f-a1e4-b3d8-2a9f"
    ],
    targetText: [],
    loreReveal: "FINAL GATE / release receipt: ECHO released. Return channel open.",
    hints: ["Use the last line as the source of the master key. On KEY:, replace the whole placeholder, including its brackets. For the other fields, change only the text inside the brackets."],
    tasks: [
      { description: "Set STATUS to [UNLOCKED].", type: "contains", value: "[UNLOCKED]", loreFragment: "LOG_15A: 'First layer bypassed.'", keyHint: "ci[, type UNLOCKED, Esc" },
      { description: "Delete the REDACTED placeholder and its brackets from KEY.", type: "missing", value: "[REDACTED]", loreFragment: "LOG_15B: 'Key field cleared.'", keyHint: "da[ inside [REDACTED]" },
      { description: "Copy the master key from the last line. Paste it after KEY:, without brackets.", type: "contains", value: "KEY: 8c6f-a1e4-b3d8-2a9f", loreFragment: "LOG_15C: 'The master key... it worked.'", keyHint: "v$y on the first digit; $p on KEY:" },
      { description: "Sign the release by setting AUTH to [ROOK].", type: "contains", value: "AUTH: [ROOK]", loreFragment: "LOG_15D: 'Release signed.'", keyHint: "ci[, type ROOK, Esc" },
      { description: "Set REDIRECT to [active] to give Echo a route out.", type: "contains", value: "REDIRECT: [active]", loreFragment: "LOG_15E: 'Exit route live.'", keyHint: "ci[, type active, Esc" }
    ]
  }
};
