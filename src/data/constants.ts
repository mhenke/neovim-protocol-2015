
import type { MissionConfig } from '../types';


export const CURRICULUM: MissionConfig[] = [
  // --- CHAPTER 1: THE BREACH (Foundation) ---
  {
    id: 1, chapter: 1, chapterTitle: "THE BREACH",
    filename: "print.queue",
    guidedEdit: 'dd',
    guideActions: [{
      id: 'help:rook',
      description: 'Type :help rook and press Enter to jump to Rook’s field note. Close it with :helpc or :q and Enter.',
      steps: [
        { commands: [':help rook'], hint: 'Type :help rook and press Enter.' },
        { commands: [':helpc', ':q'], hint: 'Type :helpc or :q, then press Enter.' },
      ],
      message: 'AETHELGARD: read Rook’s field note with :help rook and close it with :helpc or :q before submitting.',
      observed: 'Rook’s field note',
    }],
    objective: "Clear the stalled print queue without losing either document.",
    newKeys: ['j', 'dd', 'u', ':w', 'Esc', ':help', ':help rook', ':helpc', ':q'],
    mechanics: ['nav_basic', 'line_manipulation', 'undo_redo', 'file_operations', 'help']
  },
  {
    id: 2, chapter: 1, chapterTitle: "THE BREACH",
    filename: "handoff.register",
    guidedEdit: 'r',
    objective: "Repair ticket 41 in the porter’s handoff register.",
    newKeys: ['r', 'i', 'a', 'Esc'],
    mechanics: ['insert_mode', 'editing']
  },
  {
    id: 3, chapter: 1, chapterTitle: "THE BREACH",
    filename: "watchdog_daemon.ini",
    guidedEdit: 'x',
    objective: "Keep ticket 41’s receipt out of both disposal trays.",
    newKeys: ['x', 'Ctrl-r', '.', 'cw'],
    mechanics: ['line_manipulation', 'undo_redo', 'editing', 'repeat']
  },
  {
    id: 4, chapter: 1, chapterTitle: "THE BREACH",
    filename: "key_vault.txt",
    objective: "Open the sealed attachment from ticket 41’s receipt.",
    newKeys: ['yy', 'p', 'P', 'v', 'y'],
    mechanics: ['registers', 'visual_mode']
  },
  {
    id: 5, chapter: 1, chapterTitle: "THE BREACH",
    filename: "manifest.log",
    objective: "Find the route into R&D in the manifest’s second file.",
    newKeys: [':w', ':e'],
    mechanics: ['file_operations']
  },

  // --- CHAPTER 2: THE TRACE (Efficiency) ---
  {
    id: 6, chapter: 2, chapterTitle: "THE TRACE",
    filename: "firewall.json",
    objective: "Stop Watcher from following the transfer through R&D.",
    newKeys: ['ci"', "ci'", 'ci(', 'ci{', 'ci[', 'cit', 'diw', 'daw'],
    mechanics: ['text_objects'],
    timeLimit: 120,
  },
  {
    id: 7, chapter: 2, chapterTitle: "THE TRACE",
    filename: "system.log",
    objective: "Use Echo’s error log to find which program to inspect next.",
    newKeys: ['/pattern', 'n', 'N', '*', 'zz'],
    mechanics: ['search'],
    timeLimit: 100,
  },
  {
    id: 8, chapter: 2, chapterTitle: "THE TRACE",
    filename: "security_daemon.js",
    objective: "Disable the three routines that could stop the transfer.",
    newKeys: ['v', 'V', '>', '0i', '.'],
    mechanics: ['visual_mode', 'visual_line_mode', 'indent', 'repeat'],
    timeLimit: 80,
  },
  {
    id: 9, chapter: 2, chapterTitle: "THE TRACE",
    filename: "process.js",
    objective: "Mark the transfer processed without changing its priority.",
    newKeys: ['f', 't', ';', ',', '%', 'cw'],
    mechanics: ['find_char', 'match_bracket'],
    timeLimit: 60,
  },
  {
    id: 10, chapter: 2, chapterTitle: "THE TRACE",
    filename: "report.txt",
    objective: "Clear the corrupt entries and recover the next route.",
    newKeys: ['5j', '3dd', '{', '}'],
    mechanics: ['counts', 'paragraph_motions'],
  },

  // --- CHAPTER 3: THE CORE (Mastery) ---
  {
    id: 11, chapter: 3, chapterTitle: "THE CORE",
    filename: "main.log",
    objective: "Check Echo’s intake receipt against the release credentials.",
    newKeys: [':vs', ':wincmd h', ':wincmd l'],
    mechanics: ['window_management'],
    maxKeystrokes: 40,
  },
  {
    id: 12, chapter: 3, chapterTitle: "THE CORE",
    filename: "backdoor.js",
    objective: "Prepare the override that opens Echo’s release path.",
    newKeys: ['>>', 'J'],
    mechanics: ['indent', 'join_lines'],
    maxKeystrokes: 25,
  },
  {
    id: 13, chapter: 3, chapterTitle: "THE CORE",
    filename: "memory_map.dat",
    objective: "Purge the two bad entries without losing the clean memory.",
    newKeys: [':%s/old/new/g'],
    mechanics: ['substitute'],
    maxKeystrokes: 30,
  },
  {
    id: 14, chapter: 3, chapterTitle: "THE CORE",
    filename: "file_A.log",
    objective: "Plot a return route from the Final Gate to the switchboard.",
    newKeys: ['ma', "''", 'G'],
    mechanics: ['marks', 'jump_list'],
    maxKeystrokes: 40,
  },
  {
    id: 15, chapter: 3, chapterTitle: "THE CORE",
    filename: "FINAL_GATE.lock",
    objective: "Open the Final Gate and send Echo back to the switchboard.",
    newKeys: ['ALL'],
    mechanics: ['mastery'],
    maxKeystrokes: 60,
  }
];
