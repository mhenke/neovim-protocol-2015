
import type { LevelConfig } from '../types';


export const CURRICULUM: LevelConfig[] = [
  // --- EPISODE 1: THE BREACH (Foundation) ---
  {
    id: 1, episode: 1, episodeTitle: "THE BREACH",
    filename: "signal_trace.log",
    objective: "Find the relay that answered Echo. Enter its address after ASK:.",
    newKeys: [':help', ':q', 'i', 'Esc', 'h', 'j', 'k', 'l', 'w', 'Ctrl-d', ':w'],
    mechanics: ['help', 'insert_mode', 'nav_basic', 'nav_word', 'file_operations']
  },
  {
    id: 2, episode: 1, episodeTitle: "THE BREACH",
    filename: "session.log",
    objective: "Claim ticket 41 using the accepted handoff. Leave the source tape intact.",
    newKeys: ['r', 'i', 'a', 'o', 'O', 'A', 'Esc'],
    mechanics: ['insert_mode', 'editing']
  },
  {
    id: 3, episode: 1, episodeTitle: "THE BREACH",
    filename: "watchdog_daemon.ini",
    objective: "Hold ticket 41 on both spools. Keep ordinary mail moving.",
    newKeys: ['x', 'dd', 'u', 'Ctrl-r', '.', 'cw'],
    mechanics: ['line_manipulation', 'undo_redo', 'editing']
  },
  {
    id: 4, episode: 1, episodeTitle: "THE BREACH",
    filename: "key_vault.txt",
    objective: "Copy lines and selected text using Vim's unnamed register.",
    newKeys: ['yy', 'p', 'P', 'v', 'y'],
    mechanics: ['registers', 'visual_mode']
  },
  {
    id: 5, episode: 1, episodeTitle: "THE BREACH",
    filename: "manifest.log",
    objective: "Save the manifest and open its next file.",
    newKeys: [':w', ':e'],
    mechanics: ['file_operations']
  },

  // --- EPISODE 2: THE TRACE (Efficiency) ---
  {
    id: 6, episode: 2, episodeTitle: "THE TRACE",
    filename: "firewall.json",
    objective: "Patch firewall JSON rules to reopen diagnostic channels without breaking structure.",
    newKeys: ['ci"', "ci'", 'ci(', 'ci{', 'ci[', 'cit', 'diw', 'daw'],
    mechanics: ['text_objects'],
    timeLimit: 120,
  },
  {
    id: 7, episode: 2, episodeTitle: "THE TRACE",
    filename: "system.log",
    objective: "Search the logs for Echo's error signature.",
    newKeys: ['/pattern', 'n', 'N', '*', 'zz'],
    mechanics: ['search'],
    timeLimit: 100,
  },
  {
    id: 8, episode: 2, episodeTitle: "THE TRACE",
    filename: "security_daemon.js",
    objective: "Indent and disable hostile code with visual selections.",
    newKeys: ['v', 'V', 'Ctrl-v', '>', 'I'],
    mechanics: ['visual_mode', 'visual_line_mode', 'visual_block_mode', 'indent'],
    timeLimit: 80,
  },
  {
    id: 9, episode: 2, episodeTitle: "THE TRACE",
    filename: "process.js",
    objective: "Use precise motions to edit and inspect a function call.",
    newKeys: ['f', 't', ';', ',', '%', 'cw'],
    mechanics: ['find_char', 'match_bracket'],
    timeLimit: 60,
  },
  {
    id: 10, episode: 2, episodeTitle: "THE TRACE",
    filename: "report.txt",
    objective: "Use counts and paragraph motions to clean up repeated errors.",
    newKeys: ['5j', '3dd', '{', '}'],
    mechanics: ['counts', 'paragraph_motions'],
  },

  // --- EPISODE 3: THE CORE (Mastery) ---
  {
    id: 11, episode: 3, episodeTitle: "THE CORE",
    filename: "main.log",
    objective: "Open a second file in a split and switch between windows.",
    newKeys: [':vs', ':wincmd h', ':wincmd l'],
    mechanics: ['window_management'],
    maxKeystrokes: 40,
  },
  {
    id: 12, episode: 3, episodeTitle: "THE CORE",
    filename: "backdoor.js",
    objective: "Indent and join the backdoor code.",
    newKeys: ['>>', 'J'],
    mechanics: ['indent', 'join_lines'],
    maxKeystrokes: 25,
  },
  {
    id: 13, episode: 3, episodeTitle: "THE CORE",
    filename: "memory_map.dat",
    objective: "Replace a malicious token throughout the file.",
    newKeys: [':%s/old/new/g'],
    mechanics: ['substitute'],
    maxKeystrokes: 30,
  },
  {
    id: 14, episode: 3, episodeTitle: "THE CORE",
    filename: "file_A.log",
    objective: "Mark a location and return to it through the jump list.",
    newKeys: ['ma', "''", 'G'],
    mechanics: ['marks', 'jump_list'],
    maxKeystrokes: 20,
  },
  {
    id: 15, episode: 3, episodeTitle: "THE CORE",
    filename: "FINAL_GATE.lock",
    objective: "Combine all learned techniques to decrypt the Final Gate and release Echo from the Core.",
    newKeys: ['ALL'],
    mechanics: ['mastery'],
    maxKeystrokes: 60,
  }
];

