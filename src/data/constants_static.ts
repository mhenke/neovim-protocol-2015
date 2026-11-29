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
      'In Normal mode h/j/k/l move, w moves by a word, and Ctrl-d / Ctrl-u scroll. gg returns to the first line.',
      'Type :help and press Enter for Echo’s field note about the board. Close it with :q and Enter.',
    ],
  },

  2: {
    briefing: 'Ticket 41 brings up two carbon copies. The night porter stamped one and crossed out the other. Fix the claim slip for the parcel Echo actually handed over. Leave the tape intact.',
    initialText: [...intakeTape, '--- CLAIM SLIP ---', 'OPERATOR: ECH0', 'DESK: '],
    targetText: [], tasks: [], inspectDraft: fileReceipt,
    loreReveal: 'PORTER / CLAIM 41: “They took the parcel upstairs. Left me the lid.” Inside the lid is an archive tag. Its disposal box is already ticked.',
    hints: [
      'Start with the smudged operator: move onto the zero in ECH0 and type rO. Use the stamped ticket to finish the slip.',
      'r replaces one character. A appends to a line. O opens a line above; use it to add AT: and the recorded time anywhere on the slip.',
      'Press Esc after typing. Write with :w and Enter to claim the receipt.',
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
    briefing: "The attachment under Echo’s archive tag has two key slots. Complete the relay configuration with the keys from the vault.",
    initialText: [
      "// key_vault.txt",
      "primary_key: 8c6f-a1e4-b3d8-2a9f",
      "secondary_key: aaaa-bbbb-cccc-dddd",
      "// target_config.cfg",
      "auth_key: [PASTE HERE]",
      "external_key: ext_key_from_clipboard",
      "system_key: [PASTE HERE]",
      "secondary_auth: [PASTE FROM REGISTER]",
      "signal: ECHO",
      "relay: "
    ],
    targetText: [],
    loreReveal: "LOG_04: 'Keys swapped. The system sees my signature as valid.' - Echo",
    hints: [
      "`yy` yanks the current line into the unnamed register.",
      "`p` puts a yanked line below the cursor; `P` puts it above.",
      "`u` undoes the last change if a key lands in the wrong place.",
      "`v` starts a characterwise selection; move to its end and press `y` to yank it."
    ],
    tasks: [
      {
        description: "Yank the `primary_key` line with `yy`.",
        type: "verify_key_sequence", expectedKeySequence: ["y", "y"], target: { kind: "cursor", value: "primary_key: 8c6f-a1e4-b3d8-2a9f" }, loreFragment: "LOG_04A: 'Got the primary key.'", keyHint: "yy"
      },
      {
        description: "Put the primary key below the `auth_key` field.",
        type: "contains", value: "auth_key: [PASTE HERE]\nprimary_key: 8c6f-a1e4-b3d8-2a9f", loreFragment: "LOG_04B: 'Slotting it in.'", keyHint: "p"
      },
      {
        description: "Yank the `secondary_key` line with `yy`.",
        type: "verify_key_sequence", expectedKeySequence: ["y", "y"], target: { kind: "cursor", value: "secondary_key: aaaa-bbbb-cccc-dddd" }, loreFragment: "LOG_04C: 'Got the secondary key.'", keyHint: "yy"
      },
      {
        description: "Put the secondary key above the `secondary_auth` field.",
        type: "contains", value: "secondary_key: aaaa-bbbb-cccc-dddd\nsecondary_auth", loreFragment: "LOG_04D: 'Using the stored key now.'", keyHint: "P"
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
    briefing: "The second manifest leads to an R&D door that logs every visitor. Deny the watcher’s access before following Echo’s transfer inside.",
    initialText: ["// firewall.json", "{\"policy\": \"allow\", \"ports\": [80], \"desc\": \"<temporary>\"}", "delete_me and_space"],
    targetText: [],
    loreReveal: "LOG_06: 'The firewall config is a web of lies. I've rewoven it.' - Echo",
    hints: ["`ci\"` changes inside double quotes.", "`diw` deletes inner word.", "`daw` deletes a word (with space)."],
    tasks: [
      { description: "Change the policy to 'deny'.", type: "contains", value: '"deny"', loreFragment: "LOG_06A: 'Flipping the policy bit.'", keyHint: "ci\"" },
      { description: "Delete the word 'delete_me' using 'diw'.", type: "missing", value: "delete_me", loreFragment: "LOG_06B: 'Inner word deletion.'", keyHint: "diw" },
      { description: "Delete the word 'and_space' and the space before it using 'daw'.", type: "missing", value: "and_space", loreFragment: "LOG_06C: 'Word and space deletion.'", keyHint: "daw" },
    ]
  },
  7: {
    briefing: "Echo's traces are scattered. Hunt down specific error codes, then center the screen to see the surrounding context.",
    initialText: ["// system.log", ...Array(20).fill("..."), "ERROR: 0xDEADBEEF", "INFO: another ERROR here", ...Array(20).fill("...")],
    targetText: [],
    loreReveal: "LOG_07: 'The error codes are a map. Each one a step closer.' - Echo",
    hints: ["`/` searches forward.", "`n`/`N` for next/previous match.", "`*`/`#` searches for the word under the cursor.", "`:nohl` clears search highlighting.", "`zz` centers the screen."],
    tasks: [
      { description: "Search for the error code '0xDEADBEEF'.", type: "cursor_on", value: "0xDEADBEEF", loreFragment: "LOG_07A: 'There. A signature.'", keyHint: "/" },
      { description: "Center the screen on the error code using 'zz'.", type: "run_command", value: "zz", loreFragment: "LOG_07B: 'Need to see the context.'", keyHint: "zz" },
      { description: "Move to the word 'ERROR' on the next line and search for all occurrences using `*`.", type: "verify_key_sequence", expectedKeySequence: ["*"], target: { kind: "cursor", value: "ERROR" }, loreFragment: "LOG_07C: 'This pattern is repeating.'", keyHint: "*" }
    ]
  },
  8: {
    briefing: "Reformat corrupted code and use visual modes to comment out multiple lines of hostile code at once.",
    initialText: ["// security_daemon.js", "exec_purge();", "exec_alert();", "exec_lockdown();"],
    targetText: ["// security_daemon.js", "//   exec_purge();", "//   exec_alert();", "//   exec_lockdown();"],
    loreReveal: "LOG_08: 'I've declawed their watchdog. It can only bark now.' - Echo",
    hints: ["`v` (visual), `V` (visual-line), `Ctrl-v` (visual-block).", `In visual modes, '>' indents.`, `In visual block mode, 'I' inserts at the start of every selected line.`],
    tasks: [
      { description: "Select lines 2-4 in visual-line mode using 'V'.", type: "run_command", value: "V", loreFragment: "LOG_08A: 'Isolating the hostile routines.'", keyHint: "V" },
      { description: "Indent the selected lines using '>'", type: "contains", value: "  exec_purge()", loreFragment: "LOG_08B: 'Shifting the code block.'", keyHint: ">" },
      { description: "Select the same lines in visual-block mode and insert '// ' to comment them out.", type: "contains", value: "//   exec_purge()", loreFragment: "LOG_08C: 'Neutralized.'", keyHint: "Ctrl-v, I" }
    ]
  },
  9: {
    briefing: "Data streams are dense. Master precise, single-line jumps to edit function calls with surgical accuracy.",
    initialText: ["process(data, 'raw', {priority: 1});"],
    targetText: ["process(data, 'processed', {priority: 9});"],
    loreReveal: "LOG_09: 'The function calls bend to my will.' - Echo",
    hints: ["`f<char>` jumps to char.", "`t<char>` jumps *to* char.", "`;`/`,` repeats last f/t jump.", "`%` jumps to a matching bracket."],
    tasks: [
      { description: "Jump to the 'r' in 'raw' and change the word to 'processed'.", type: "contains", value: "'processed'", loreFragment: "LOG_09A: 'Marking the data as clean.'", keyHint: "f' l cw" },
      { description: "Jump to the closing ')' and use '%' to find its match.", type: "cursor_on", value: "(", loreFragment: "LOG_09B: 'Checking the function scope.'", keyHint: "f)%" }
    ]
  },
  10: {
    briefing: "The mainframe deploys repetitive countermeasures. Use counts and paragraph jumps to automate fixes.",
    initialText: ["// report.txt", "ERROR: Corrupt", "ERROR: Corrupt", "ERROR: Corrupt", "", "---", "", "Final report needed."],
    targetText: [],
    loreReveal: "LOG_10: 'The system's attacks are predictable. I can erase them faster than it can create them.' - Echo",
    hints: ["Prefix a command with a number to repeat it (e.g., `5j`, `d2w`).", "`.` repeats the last change.", "`{`/`}` jumps between paragraphs."],
    tasks: [
      { description: "From the top, move down 5 lines to the separator.", type: "cursor_on", value: "---", loreFragment: "LOG_10B: 'Jumping past the noise.'", keyHint: "5j" },
      { description: "From the final report, jump to the previous paragraph boundary using '{'.", type: "run_command", value: "{", loreFragment: "LOG_10C: 'Back to the source of the problem.'", keyHint: "{" },
      { description: "Delete the 3 corrupt error lines with one command (e.g. `3dd`).", type: "missing", value: "ERROR: Corrupt", loreFragment: "LOG_10A: 'A single command to wipe the slate clean.'", keyHint: "3dd" }
    ]
  },
  // --- EPISODE 3: MASTERY ---
  11: {
    briefing: "The intake register lists no patient bed. Instead, a signed upload receipt names Echo as the running process. There is nobody to carry out. Compare the Core’s release credentials with this record.",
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
      { description: "Replace all instances of 'MALICIOUS' with 'PURGED' using `:%s`.", type: "missing", value: "MALICIOUS", loreFragment: "LOG_13A: 'Cutting the rot out, everywhere at once.'", keyHint: ":%s" }
    ]
  },
  14: {
    briefing: "The final clues are hidden across vast files. Plant markers and navigate the jump history to trace the path without getting lost.",
    initialText: ["// file_A.log", "MARKER_ALPHA", ...Array(50).fill("..."), "// file_B.log", "JUMP_TARGET"],
    targetText: [],
    loreReveal: "LOG_14: 'The path is a tangled thread. But I have marked the way.' - Echo",
    hints: ["`ma` sets mark 'a'.", "`'a` jumps to the line of mark 'a'.", "```a` jumps to the exact position.", "`Ctrl-o`/`Ctrl-i` navigate the jump list.", "`''` jumps to the position before the last jump."],
    tasks: [
      { description: "Set a mark 'a' on the 'MARKER_ALPHA' line.", type: "run_command", value: "ma", loreFragment: "LOG_14A: 'Anchoring my position.'", keyHint: "ma" },
      { description: "Jump to the 'JUMP_TARGET', then jump back to your previous location with `''`.", type: "verify_key_sequence", expectedKeySequence: ["'", "'"], target: { kind: "cursor", value: "MARKER_ALPHA" }, loreFragment: "LOG_14B: 'There and back again.'", keyHint: "''" }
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
      { description: "Replace 'NONE' with 'GHOST' in the AUTH field.", type: "contains", value: "AUTH: [GHOST]", loreFragment: "LOG_15D: 'My identity, my pass.'", keyHint: "ci[" }
    ]
  }
};

