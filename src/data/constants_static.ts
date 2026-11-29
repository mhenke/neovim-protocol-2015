import type { StaticLevelContent } from '../types';

const CARRIER_NOISE_EVENTS: Record<number, string> = {
  11: '[2015-12-23 18:00:19] WARN: Carrier drift detected // packet dropped',
  23: '[2015-12-23 18:00:34] --- SIGNAL STATIC // FRAME SYNC LOST ---',
  37: '[2015-12-23 18:00:51] ECHO_BEACON: ...re-routing through perimeter relay...',
};

const PERIMETER_CARRIER_NOISE = Array.from({ length: 48 }, (_, index) => {
  const event = CARRIER_NOISE_EVENTS[index];
  if (event) return event;
  const seq = String(index + 1).padStart(2, '0');
  const hex = ((index * 37 + 0x4a) & 0xff).toString(16).padStart(2, '0').toUpperCase();
  return `[CARRIER_NOISE:${seq}] 0x${hex} :: ...fragmented telemetry...`;
});

export const STATIC_LEVELS: Record<number, StaticLevelContent> = {
  // --- EPISODE 1: FOUNDATION ---
  1: {
    briefing: "AGENT 'Echo' IS DARK. Pull Echo's dead drop from the local manual, inject the uplink handshake, and trace the perimeter log.",
    initialText: [
      "",
      "// Agent Echo - Last Transmission",
      "",
      "[2015-12-23 18:00:01] BOOT: System nominal.",
      "[2015-12-23 18:00:02] STATUS: Connection to main server... OFFLINE.",
      "[2015-12-23 18:00:03] Attempting to TRACE route... [MISALIGNED].",
      "[2015-12-23 18:00:04] Packet stream... CONNECTION LOST.",
      "[2015-12-23 18:00:05] Fallback to last known NODE: ALPHA.",
      "",
      "// END OF TRANSMISSION",
      ...PERIMETER_CARRIER_NOISE,
      "// RD_SECTOR_TRACE: NODE-04 // SIGNAL LOCKED"
    ],
    targetText: [],
    loreReveal: "LOG_01 DECRYPTED: '...hiding a consciousness... deeper...' [FRAGMENTED, ORIGIN UNCERTAIN] - Echo",
    hints: [
      "Commands start in Normal mode. `:help` opens Echo's dead-drop note in the local manual; `:q` closes it. Press Enter after either command.",
      "`i` enters Insert mode; `Esc` returns to Normal mode.",
      "In Normal mode, `h` moves left, `j` down, `k` up, and `l` right. `w` moves forward by a word.",
      "`Ctrl-d` scrolls down half a page; `Ctrl-u` scrolls up.",
      "`:w` writes the in-memory file and submits completed objectives."
    ],
    tasks: [
      {
        description: "Pull Echo's dead-drop note from the local manual with `:help` and Enter.",
        type: "run_command", value: [":help", ":help nvim"], loreFragment: "LOG_00: 'Backdoor found. Echo hid the handshake in the local manual.'", keyHint: ":help"
      },
      {
        description: "Read Echo's handshake in the manual, then close it with `:q` and Enter.",
        type: "run_command", value: ":q", loreFragment: "LOG_01A: 'Manual cleared. Returning to the perimeter log.'", keyHint: ":q"
      },
      {
        description: "On the empty first line, enter Insert mode and inject Echo's handshake `// GHOST ONLINE`, then press Esc.",
        type: "contains", value: "// GHOST ONLINE", requiresNormalMode: true, loreFragment: "LOG_01B: 'Handshake accepted. Perimeter uplink active.'", keyHint: "i Esc"
      },
      {
        description: "Move the cursor onto `Agent` on the next line to inspect the header.",
        type: "cursor_on", value: "Agent", loreFragment: "LOG_01C: 'Echo left a trace in the perimeter header.'", keyHint: "j 0 w"
      },
      {
        description: "Move onto `STATUS` in the perimeter log to verify the uplink drop.",
        type: "cursor_on", value: "STATUS", loreFragment: "LOG_01D: 'Main server cut off 72 hours ago. Checking deeper telemetry.'", keyHint: "3j 0 fS"
      },
      {
        description: "Repeat `Ctrl-d` until the cursor reaches the `RD_SECTOR_TRACE` line. Then press `0` and `w` to land on the marker.",
        type: "cursor_on", value: "RD_SECTOR_TRACE", loreFragment: "LOG_01E: 'Signal locked on NODE-04. R&D sector coordinates acquired.'", keyHint: "Ctrl-d, then 0 w"
      }
    ]
  },

  2: {
    briefing: "Inject data into a volatile log, correcting typos on the fly without breaking the connection by switching modes.",
    initialText: [
      "// session.log",
      "USER: ghozt",
      "AUTH: PENDING",
      "COMMAND: ",
      ""
    ],
    targetText: [
      "// session.log",
      "USER: ghost",
      "AUTH: PENDING",
      "// TIMESTAMP",
      "COMMAND: BYPASS_AUTH",
    ],
    loreReveal: "LOG_02: 'My signature is in the log. A ghost in the machine.' - Echo",
    hints: [
      "`i` inserts at the cursor; `a` appends after it and `A` appends at the end of the line.",
      "`o` opens a line below; `O` opens one above. Type the new text and press `Esc`.",
      "`r` replaces the character under the cursor."
    ],
    tasks: [
      {
        description: "Correct the username from 'ghozt' to 'ghost' using 'r'.",
        type: "contains", value: "USER: ghost", loreFragment: "LOG_02A: 'My handle. They misspelled it.'", keyHint: "r"
      },
      {
        description: "Append `BYPASS_AUTH` to the COMMAND line, then press Esc.",
        type: "contains", value: "COMMAND: BYPASS_AUTH", loreFragment: "LOG_02B: 'A clean authentication bypass.'", keyHint: "A Esc"
      },
      {
        description: "Open a line above COMMAND and enter `// TIMESTAMP`.",
        type: "contains", value: "// TIMESTAMP\nCOMMAND: BYPASS_AUTH", loreFragment: "LOG_02C: 'Adding a timestamp.'", keyHint: "O Esc"
      }
    ]
  },

  3: {
    briefing: "The system is hostile. Sanitize corrupted data and alter malicious commands to survive and clear a path forward.",
    initialText: [
      "// watchdog_daemon.ini",
      "X-DELETE-ME-X",
      "protocol=HTTP_UNSECURE",
      "action=purge_all_unauth",
      "critical_flag=11",
      "reserve_flag=[11]",
      ""
    ],
    targetText: [
      "// watchdog_daemon.ini",
      "protocol=HTTP_UNSECURE",
      "action=log_all_unauth",
      "critical_flag=1",
      "reserve_flag=[1]"
    ],
    loreReveal: "LOG_03: 'The watchdog is blind, for now. Every edit hides my tracks.' - Echo",
    hints: [
      "`x` deletes the character under the cursor; `dd` deletes a line.",
      "`u` undoes the last edit; `Ctrl-r` redoes it.",
      "`cw` changes a word. An underscore is part of a word; type the whole replacement and press `Esc`.",
      "`.` repeats the last change in Normal mode."
    ],
    tasks: [
      {
        description: "Delete one extra `1` from `critical_flag=11` with `x`.",
        type: "contains", value: "critical_flag=1\n", loreFragment: "LOG_03A: 'Correcting the duplicated flag.'", keyHint: "x"
      },
      {
        description: "Immediately undo that deletion with `u`.",
        type: "verify_key_sequence", expectedKeySequence: ["x", "u"], target: { kind: "line", text: "critical_flag=11" }, loreFragment: "LOG_03B: 'The original flag is restored.'", keyHint: "u"
      },
      {
        description: "Immediately redo the deletion with `Ctrl-r`.",
        type: "verify_key_sequence", expectedKeySequence: ["x", "u", "Ctrl-r"], target: { kind: "line", text: "critical_flag=1" }, loreFragment: "LOG_03C: 'Correction restored.'", keyHint: "Ctrl-r"
      },
      {
        description: "Before making another edit, repeat the deletion with `.` on the extra `1` in `reserve_flag=[11]`.",
        type: "verify_key_sequence", expectedKeySequence: ["."], target: { kind: "line", text: "reserve_flag=[1]" }, loreFragment: "LOG_03F: 'Repeating the correction.'", keyHint: "."
      },
      {
        description: "Remove the `X-DELETE-ME-X` line.",
        type: "contains", value: "// watchdog_daemon.ini\nprotocol=HTTP_UNSECURE", loreFragment: "LOG_03D: 'A stray daemon process. Erase it.'", keyHint: "dd"
      },
      {
        description: "Replace the action value with `log_all_unauth`.",
        type: "contains", value: "action=log_all_unauth", loreFragment: "LOG_03E: 'Hide the intrusion without deleting the evidence.'", keyHint: "cw"
      }
    ]
  },

  4: {
    briefing: "Replicate valid security keys in the target configuration using Vim's unnamed register.",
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
    briefing: "Surgically edit delimited data within complex configuration files to bypass security without triggering alarms.",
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
    briefing: "The investigation spans multiple systems. Manage and view several files at once to correlate intel.",
    initialText: ["// main.log", "See credentials.cfg"],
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

