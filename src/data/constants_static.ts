import type { StaticLevelContent } from '../types';

import { fileReceipt, intakeTape, previewArchive, queryRelay, relayTape } from '../utils/openingOutcomes.ts';

export const STATIC_LEVELS: Record<number, StaticLevelContent> = {
  // --- EPISODE 1: FOUNDATION ---
  1: {
    briefing: "You called Echo. Three seconds later the spool played your own words back, signed ECHO. Someone else used this line before you. Which relay actually answered?",
    initialText: ['ASK: ', '', 'GHOST  > Are you there?', 'ECHO   > Are you there?', '[playback ends; earlier traffic follows]', '', ...relayTape],
    targetText: [], tasks: [], inspectDraft: queryRelay,
    loreReveal: 'NODE-04 returns ticket 41. On the back, in Echo’s handwriting: “One parcel. Keep the carbon.” Someone at intake signed for it.',
    hints: [
      'Normal mode moves the cursor. On ASK:, press A to type an address, Esc to stop typing, then :w and Enter to send.',
      'A real reply comes FROM the porter TO GHOST. PLAYBACK is only a recording. Copy the RELAY name from the real reply.',
      'In Normal mode h/j/k/l move, w moves by a word, and Ctrl-d / Ctrl-u scroll. gg returns to the first line.',
      'Type :help and press Enter for Echo’s field note about the board. Close it with :q and Enter.',
    ],
  },

  2: {
    briefing: 'Use the ACCEPTED ticket 41, not the cancelled Records booking. Fix the operator name, then copy its R&D desk and 18:04:52 time onto the claim slip. Leave the source tape intact.',
    initialText: [...intakeTape, '--- CLAIM SLIP ---', 'OPERATOR: ECH0', 'DESK: ', 'AT: '],
    targetText: [], tasks: [], inspectDraft: fileReceipt,
    loreReveal: 'PORTER / CLAIM 41: “They took the parcel upstairs. Left me the lid.” Inside the lid is an archive tag. Its disposal box is already ticked.',
    hints: [
      'Use the ACCEPTED ticket 41: its desk is R&D and its time is 18:04:52. The CANCELLED ticket 14 is a different booking.',
      'Move onto the zero in ECH0 and type rO. Use A to append R&D after DESK: and 18:04:52 after AT:.',
      'Press Esc after typing. Write with :w and Enter to claim the receipt. You may fill the three fields in any order.',
    ],
  },

  3: {
    briefing: 'The night shift sorts its tickets twice: once here, once on the spare spool. Keep ticket 41 out of both disposal trays. Leave everyone else’s mail on schedule.',
    initialText: ['# NIGHT SORT / ticket 41', '# Both spools need the ticket number. An exception overrides its hold.', 'primary=441', 'fallback=441', 'exception=discard:41', 'receipt=discard', 'ordinary=discard'],
    targetText: [], tasks: [], inspectDraft: previewArchive,
    loreReveal: 'Tray one passes the receipt to tray two. This time it stays. Under the tag: a sealed attachment with two key slots, one marked ECHO and one left for you.',
    hints: [
      'Try x on a doubled digit. Watch the preview; u undoes a change and Ctrl-r restores it. You need not undo a correct repair.',
      'Move to the same defect on the spare spool; . repeats the last change. dd removes an obsolete exception line.',
      'On a disposition, cw changes the word. Type hold or discard and press Esc. Write with :w when both trays keep the receipt.',
    ],
  },

  4: {
    briefing: "Copy primary_key under [auth] and secondary_key under [secondary_auth]. Then copy ECHO after relay:. Keep the vault lines intact; the relay needs all three copies.",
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
    loreReveal: "LOG_04: 'Both keys are in place. The relay recognizes Echo’s signature.' - Echo",
    hints: [
      "Move to primary_key and press yy. Move to [auth] and press p to put its copy below.",
      "Move to secondary_key and press yy. Move to [auth] and press P: its copy lands above, under [secondary_auth].",
      "For relay, move to the E in ECHO, press v, then e and y to select and yank the word. Put it after relay: with p.",
      "u undoes a misplaced copy. Write with :w after all three copies are in place."
    ],
    tasks: [
      {
        description: "Yank the `primary_key` line with `yy`.",
        type: "verify_key_sequence", expectedKeySequence: ["y", "y"], target: { kind: "cursor", value: "primary_key: 8c6f-a1e4-b3d8-2a9f" }, loreFragment: "LOG_04A: 'Got the primary key.'", keyHint: "yy"
      },
      {
        description: "Put the primary key below `[auth]` with `p`.",
        type: "contains", value: "[auth]\nprimary_key: 8c6f-a1e4-b3d8-2a9f", loreFragment: "LOG_04B: 'Primary key in place.'", keyHint: "p"
      },
      {
        description: "Yank the `secondary_key` line with `yy`.",
        type: "verify_key_sequence", expectedKeySequence: ["y", "y"], target: { kind: "cursor", value: "secondary_key: aaaa-bbbb-cccc-dddd" }, loreFragment: "LOG_04C: 'Got the secondary key.'", keyHint: "yy"
      },
      {
        description: "Put the secondary key above `[auth]`, under `[secondary_auth]`, with `P`.",
        type: "contains", value: "[secondary_auth]\nsecondary_key: aaaa-bbbb-cccc-dddd\n[auth]", loreFragment: "LOG_04D: 'Secondary key in place.'", keyHint: "P"
      },
      {
        description: "Start a Visual selection on `ECHO` in the signal line with `v`.",
        type: "verify_key_sequence", expectedKeySequence: ["v"], target: { kind: "cursor", value: "ECHO" }, loreFragment: "LOG_04E: 'Selecting the signal.'", keyHint: "v"
      },
      {
        description: "Yank the complete `ECHO` selection and put it after `relay: `.",
        type: "contains", value: "relay: ECHO", loreFragment: "LOG_04F: 'The relay carries the signal.'", keyHint: "e y p"
      }
    ]
  },

  5: {
    briefing: "You have a foothold. Commit changes to storage and open new security manifests.",
    initialText: ["// manifest.log", "File one is complete. Access 'manifest_part_2.log' next."],
    files: {
      "manifest_part_2.log": "// manifest_part_2.log\nTRACE: secondary manifest accessed.",
    },
    targetText: [],
    loreReveal: "LOG_05: 'I'm in. The manifests are opening. Now the real work begins.' - Echo",
    hints: [
      "`:w` writes the current in-memory file. Press Enter to execute a colon command.",
      "`:q` closes the current window; it refuses to discard unsaved changes.",
      "`:wq` writes and quits; `:q!` quits without saving.",
      "Leaving the campaign from the main window requires confirmation. Closing help does not.",
      "`:e <filename>` opens an available in-game file."
    ],
    tasks: [
      {
        description: "Save the current file.",
        type: "run_command", value: ":w", loreFragment: "LOG_05A: 'Committing my trace.'", keyHint: ":w"
      },
      {
        description: "Open the next file mentioned in the manifest.",
        type: "run_command", value: ":e manifest_part_2.log", loreFragment: "LOG_05B: 'Following the breadcrumbs.'", keyHint: ":e"
      }
    ]
  },
  // --- EPISODE 2: EFFICIENCY ---
  6: {
    briefing: "Block Watcher: change policy from allow to deny. Then clear the two temporary marker words with diw and daw, leaving the JSON structure intact.",
    initialText: ["// firewall.json", "{\"policy\": \"allow\", \"ports\": [80], \"desc\": \"<temporary>\", \"marker\": \"delete_me and_space\"}"],
    targetText: [],
    loreReveal: "LOG_06: 'Watcher’s policy is denied and the temporary marker is clean. The transfer route is open.' - Echo",
    hints: ["On allow, use ci\" then type deny and Esc.", "On delete_me, use diw to delete the inner word.", "On and_space, use daw to delete the word and its adjacent space. The marker can remain empty."],
    tasks: [
      { description: "Change `\"policy\": \"allow\"` to `\"policy\": \"deny\"`.", type: "contains", value: '"policy": "deny"', loreFragment: "LOG_06A: 'Watcher denied.'", keyHint: "ci\"" },
      { description: "Delete `delete_me` from the marker using `diw`.", type: "missing", value: "delete_me", loreFragment: "LOG_06B: 'Inner word deletion.'", keyHint: "diw" },
      { description: "Delete `and_space` and its adjacent space using `daw`.", type: "missing", value: "and_space", loreFragment: "LOG_06C: 'Temporary marker cleared.'", keyHint: "daw" },
    ]
  },
  7: {
    briefing: "Echo's traces are scattered. Hunt down specific error codes, then center the screen to see the surrounding context.",
    initialText: ["// system.log", ...Array(20).fill("..."), "ERROR: 0xDEADBEEF", "INFO: another ERROR here", ...Array(20).fill("...")],
    targetText: [],
    loreReveal: "LOG_07: 'The error codes are a map. Each one a step closer.' - Echo",
    hints: ["`/` searches forward.", "`n`/`N` for next/previous match.", "`*`/`#` searches for the word under the cursor.", "`:nohl` clears search highlighting.", "`zz` centers the screen."],
    tasks: [
      { description: "Find `0xDEADBEEF` (try `/0xDEADBEEF` and Enter).", type: "cursor_on", value: "0xDEADBEEF", loreFragment: "LOG_07A: 'There. A signature.'", keyHint: "/0xDEADBEEF" },
      { description: "Center the error line on screen with `zz` while the cursor is still on the code.", type: "verify_key_sequence", expectedKeySequence: ["z", "z"], target: { kind: "cursor", value: "0xDEADBEEF" }, loreFragment: "LOG_07B: 'Need to see the context.'", keyHint: "zz" },
      { description: "Move to the word 'ERROR' on the next line and search for all occurrences using `*`.", type: "verify_key_sequence", expectedKeySequence: ["*"], target: { kind: "cursor", value: "ERROR" }, loreFragment: "LOG_07C: 'This pattern is repeating.'", keyHint: "*" }
    ]
  },
  8: {
    briefing: "Indent all three hostile routines with one Visual Line selection. Then comment out the first with 0i// and repeat that insertion on the other two with j0. — none may remain active.",
    initialText: ["// security_daemon.js", "exec_purge();", "exec_alert();", "exec_lockdown();"],
    targetText: ["// security_daemon.js", "//   exec_purge();", "//   exec_alert();", "//   exec_lockdown();"],
    loreReveal: "LOG_08: 'I've declawed their watchdog. It can only bark now.' - Echo",
    hints: ["On line 2, press V then 2j to select all three routines. Press > to indent them together.", "On the first indented routine, press 0i// then Space and Esc.", "Press j0. to repeat the comment insertion on the next line, then j0. once more."],
    tasks: [
      { description: "Select lines 2-4 in visual-line mode using 'V'.", type: "run_command", value: "V", loreFragment: "LOG_08A: 'Isolating the hostile routines.'", keyHint: "V" },
      { description: "Indent all three selected routines using `>`.", type: "contains", value: ["  exec_purge();", "  exec_alert();", "  exec_lockdown();"], loreFragment: "LOG_08B: 'Shifting the code block.'", keyHint: ">" },
      { description: "Comment out all three routines; none may remain active.", type: "contains", value: ["//   exec_purge();", "//   exec_alert();", "//   exec_lockdown();"], loreFragment: "LOG_08C: 'Neutralized.'", keyHint: "0i// Esc, then j0. twice" }
    ]
  },
  9: {
    briefing: "Change 'raw' to 'processed'. Then jump to the closing parenthesis and use % to inspect its match; leave the priority unchanged.",
    initialText: ["process(data, 'raw', {priority: 1});"],
    targetText: ["process(data, 'processed', {priority: 1});"],
    loreReveal: "LOG_09: 'The function calls bend to my will.' - Echo",
    hints: ["`f<char>` jumps to char.", "`t<char>` jumps *to* char.", "`;`/`,` repeats last f/t jump.", "`%` jumps to a matching bracket."],
    tasks: [
      { description: "Jump to the 'r' in 'raw' and change the word to 'processed'.", type: "contains", value: "'processed'", loreFragment: "LOG_09A: 'Marking the data as clean.'", keyHint: "f' l cw" },
      { description: "Jump to the closing ')' and use '%' to find its match.", type: "verify_key_sequence", expectedKeySequence: ["%"], target: { kind: "cursor", value: "(" }, loreFragment: "LOG_09B: 'Checking the function scope.'", keyHint: "f)%" }
    ]
  },
  10: {
    briefing: "Clear all three ERROR lines with one counted deletion. Use 5j to reach the separator and paragraph motions to inspect the report before deleting them.",
    initialText: ["// report.txt", "ERROR: Corrupt", "ERROR: Corrupt", "ERROR: Corrupt", "", "---", "", "Final report needed."],
    targetText: [],
    loreReveal: "LOG_10: 'The system's attacks are predictable. I can erase them faster than it can create them.' - Echo",
    hints: ["Prefix a command with a number to repeat it (e.g., `5j`, `d2w`).", "`.` repeats the last change.", "`{`/`}` jumps between paragraphs."],
    tasks: [
      { description: "From the top, move down 5 lines to the separator.", type: "cursor_on", value: "---", loreFragment: "LOG_10B: 'Jumping past the noise.'", keyHint: "5j" },
      { description: "Move to `Final report needed.` (try `G`), then jump back to its paragraph boundary with `{`.", type: "run_command", value: "{", loreFragment: "LOG_10C: 'Back to the source of the problem.'", keyHint: "G then {" },
      { description: "Delete the 3 corrupt error lines with one command (e.g. `3dd`).", type: "missing", value: "ERROR: Corrupt", loreFragment: "LOG_10A: 'A single command to wipe the slate clean.'", keyHint: "3dd" }
    ]
  },
  // --- EPISODE 3: MASTERY ---
  11: {
    briefing: "Open credentials.cfg in a vertical split and confirm access=authorized beside Echo’s UPLOAD COMPLETE receipt. Then return to main.log on the left and write.",
    initialText: ["// main.log — CORE INTAKE", "ECHO / UPLOAD COMPLETE / RELEASE PENDING", "See credentials.cfg"],
    files: {
      "credentials.cfg": "// credentials.cfg\naccess=authorized\nsource=main.log",
    },
    targetText: [],
    loreReveal: "LOG_11: 'I can see it all at once. The connections are clear.' - Echo",
    hints: ["`:vs <file>` opens a vertical split.", "`:wincmd h` focuses the left window; `:wincmd l` focuses the right."],
    tasks: [
      { description: "Open 'credentials.cfg' in a vertical split.", type: "run_command", value: ":vs credentials.cfg", loreFragment: "LOG_11A: 'Comparing the log to the key file.'", keyHint: ":vs credentials.cfg" },
      { description: "Switch back to the main.log window on the left.", type: "run_command", value: ":wincmd h", loreFragment: "LOG_11B: 'Cross-referencing.'", keyHint: ":wincmd h" }
    ]
  },
  12: {
    briefing: "A critical piece of code is unreadable. Fix the indentation and join broken lines to uncover a hidden backdoor.",
    initialText: ["// backdoor.js", "if (key === 'override') {", "  unlock_all()", "}"],
    targetText: ["if (key === 'override') { unlock_all() }"],
    loreReveal: "LOG_12: 'The code was a mess. I reassembled it. The path is open.' - Echo",
    hints: ["`>>` indents a line, `<<` un-indents.", "`gg=G` formats the whole file.", "`J` joins the line below."],
    tasks: [
      { description: "Indent the 'unlock_all()' line using `>>`.", type: "contains", value: "    unlock_all()", loreFragment: "LOG_12A: 'Proper structure reveals intent.'", keyHint: ">>" },
      { description: "Join all three lines of the 'if' statement using 'J'.", type: "contains", value: "if (key === 'override') { unlock_all() }", loreFragment: "LOG_12B: 'Consolidating the logic.'", keyHint: "J" }
    ]
  },
  13: {
    briefing: "A rogue AI process is propagating a malicious token. Use a global substitute command to eradicate it.",
    initialText: ["// memory_map.dat", "TOKEN_MALICIOUS_A", "TOKEN_MALICIOUS_B", "TOKEN_CLEAN"],
    targetText: ["// memory_map.dat", "TOKEN_PURGED_A", "TOKEN_PURGED_B", "TOKEN_CLEAN"],
    loreReveal: "LOG_13: 'A system-wide purge. I am the cure and the disease.' - Echo",
    hints: ["`:%s/old/new/g` substitutes all occurrences.", "`:%s/old/new/gc` asks for confirmation."],
    tasks: [
      { description: "Replace both MALICIOUS tokens with PURGED and preserve TOKEN_CLEAN.", type: "contains", value: "TOKEN_PURGED_A\nTOKEN_PURGED_B\nTOKEN_CLEAN", loreFragment: "LOG_13A: 'Both hostile tokens purged; clean memory preserved.'", keyHint: ":%s/MALICIOUS/PURGED/g" }
    ]
  },
  14: {
    briefing: "The final clues are hidden across vast files. Plant markers and navigate the jump history to trace the path without getting lost.",
    initialText: ["// file_A.log", "MARKER_ALPHA", ...Array(50).fill("..."), "// file_B.log", "JUMP_TARGET"],
    targetText: [],
    loreReveal: "LOG_14: 'The path is a tangled thread. But I have marked the way.' - Echo",
    hints: ["Move to MARKER_ALPHA and press ma to set mark 'a'.", "Find JUMP_TARGET with /JUMP_TARGET and Enter.", "Press '' (two apostrophes) to return to the position before that jump.", "`'a` jumps back to mark a; Ctrl-o / Ctrl-i navigate older and newer jumps."],
    tasks: [
      { description: "Set mark `a` while the cursor is on MARKER_ALPHA.", type: "verify_key_sequence", expectedKeySequence: ["m", "a"], target: { kind: "cursor", value: "MARKER_ALPHA" }, loreFragment: "LOG_14A: 'Anchoring my position.'", keyHint: "ma" },
      { description: "Visit JUMP_TARGET near the end of the log (try `/JUMP_TARGET` and Enter).", type: "cursor_on", value: "JUMP_TARGET", loreFragment: "LOG_14B: 'Target found. Now trace the way back.'", keyHint: "/JUMP_TARGET" },
      { description: "Return to MARKER_ALPHA with `''` after visiting the target.", type: "verify_key_sequence", expectedKeySequence: ["'", "'"], target: { kind: "cursor", value: "MARKER_ALPHA" }, loreFragment: "LOG_14C: 'There and back again.'", keyHint: "''" }
    ]
  },
  15: {
    briefing: "The Core is protected by the Final Gate. Synthesize your skills to bypass the multi-layered defense and release Echo.",
    initialText: [
        "// FINAL_GATE.lock", 
        "1 STATUS: [LOCKED]", 
        "2 KEY: [REDACTED]", 
        "3 AUTH: [NONE]",
        "4 REDIRECT: [inactive]",
        "// MASTER KEY: 8c6f-a1e4-b3d8-2a9f"
    ],
    targetText: [],
    loreReveal: "LOG_FINAL: 'The gate is open. I am free. Find me in the noise, Ghost. - Echo'",
    hints: ["Combine your skills to open the Final Gate. Each objective includes a key hint."],
    tasks: [
      { description: "Change '[LOCKED]' to '[UNLOCKED]'.", type: "contains", value: "[UNLOCKED]", loreFragment: "LOG_15A: 'First layer bypassed.'", keyHint: "ci[" },
      { description: "Delete the word 'REDACTED' and its brackets using 'da['.", type: "missing", value: "[REDACTED]", loreFragment: "LOG_15B: 'Key field cleared.'", keyHint: "da[" },
      { description: "Yank the master key from the last line and paste it into the KEY field.", type: "contains", value: "KEY: 8c6f-a1e4-b3d8-2a9f", loreFragment: "LOG_15C: 'The master key... it worked.'", keyHint: "v$y p" },
      { description: "Replace 'NONE' with 'GHOST' in the AUTH field.", type: "contains", value: "AUTH: [GHOST]", loreFragment: "LOG_15D: 'My identity, my pass.'", keyHint: "ci[" },
      { description: "Set REDIRECT to [active] so Echo has an exit route.", type: "contains", value: "REDIRECT: [active]", loreFragment: "LOG_15E: 'Exit route live.'", keyHint: "ci[" }
    ]
  }
};

