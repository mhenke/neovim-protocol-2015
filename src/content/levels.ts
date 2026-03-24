export const levels = [
  // Episode 1: The Breach
  {
    id: 1,
    episode: 1,
    title: "System Access",
    objective: "Navigate to the target file and make the required changes",
    narrative: `Operative, you've gained access to Aethelgard's outer systems. 
Your first objective is to locate and modify a critical configuration file.

Use hjkl to navigate the file system. Remember, the mouse is disabled. 
The GUI is gone. Welcome to the breach.`,
    skills: ["h j k l navigation", "Basic file navigation"],
    feedback: "Excellent work, operative. You've successfully accessed the system."
  },
  {
    id: 2,
    episode: 1,
    title: "Data Extraction",
    objective: "Extract specific data from log files using search and navigation",
    narrative: `The system contains encrypted log files that may contain vital intelligence. 
You need to extract specific data points to progress.

Use search (/) to locate key information and navigation commands to move efficiently.`,
    skills: ["Search (/)", "Word motions (w b e)", "Line navigation (0 ^ $)"],
    feedback: "Data extraction successful. The intelligence will prove valuable."
  },
  {
    id: 3,
    episode: 1,
    title: "Protocol Injection",
    objective: "Inject bypass protocols into system configuration",
    narrative: `To proceed deeper into the system, you need to inject bypass protocols 
into the main configuration file. This requires precise editing without disrupting 
existing system functions.

Use insert mode (i) and change commands (c) to make the necessary modifications.`,
    skills: ["Insert mode (i)", "Change commands (c)", "Delete commands (d x)"],
    feedback: "Protocol injection successful. Security barriers are weakening."
  },
  {
    id: 4,
    episode: 1,
    title: "Security Override",
    objective: "Override security protocols using substitution commands",
    narrative: `The system's security protocols are preventing further access. 
You need to override these protocols using global substitution commands.

Use :%s/old/new/g to make system-wide changes to the security configuration.`,
    skills: ["Substitution (:s)", "Global substitution (:%s)", "Command mode (:)"],
    feedback: "Security override complete. Access granted to deeper systems."
  },
  {
    id: 5,
    episode: 1,
    title: "System Integration",
    objective: "Integrate extracted data with system functions",
    narrative: `The intelligence you've gathered must be integrated with the system's 
core functions to unlock the next layer of access.

Use yank (y) and paste (p) commands to move data between files and locations.`,
    skills: ["Yank (y)", "Paste (p P)", "File navigation (:e :w :q)"],
    feedback: "System integration successful. You're ready for advanced operations."
  },
  
  // Episode 2: The Trace
  {
    id: 6,
    episode: 2,
    title: "Deep System Access",
    objective: "Navigate complex file structures using advanced motions",
    narrative: `The deeper systems require more sophisticated navigation techniques. 
You'll need to master text objects and advanced motions to move efficiently 
through complex file structures.

Time is limited. Each delay increases the risk of detection.`,
    skills: ["Text objects (iw aw)", "Advanced motions (f F t T)", "Counts (5j 3w)"],
    feedback: "Deep system access achieved. Security protocols are adapting."
  },
  {
    id: 7,
    episode: 2,
    title: "Visual Selection",
    objective: "Select and modify multiple lines using Visual mode",
    narrative: `The system's defenses are becoming more complex. You'll need to 
use Visual mode to select and modify multiple lines simultaneously to 
bypass advanced security measures.

Precision is critical. One mistake could trigger an alarm.`,
    skills: ["Visual mode (v V)", "Visual Block (Ctrl+v)", "Multi-line edits"],
    feedback: "Visual selection successful. Security measures bypassed."
  },
  {
    id: 8,
    episode: 2,
    title: "Navigation Mastery",
    objective: "Navigate efficiently using marks and jumps",
    narrative: `The system's complexity requires mastery of navigation techniques. 
Use marks to create waypoints and jumps to move efficiently between 
different sections of the codebase.

The system is watching. Make every movement count.`,
    skills: ["Marks (m{a-z})", "Jumps (`` `a)", "Jumplist (Ctrl+o Ctrl+i)"],
    feedback: "Navigation mastery achieved. System mapping complete."
  },
  {
    id: 9,
    episode: 2,
    title: "Automation Protocol",
    objective: "Automate repetitive tasks using macros and registers",
    narrative: `The final security layer requires repetitive modifications that 
would take too long to perform manually. You'll need to record and 
execute macros to complete the task within the time limit.

Efficiency is the key to survival.`,
    skills: ["Macros (q{a} @{a})", "Registers (\"ay)", "System clipboard (\"+)"],
    feedback: "Automation protocol successful. Final barrier approaching."
  },
  {
    id: 10,
    episode: 2,
    title: "System Configuration",
    objective: "Configure advanced system settings using init.lua",
    narrative: `The system's core requires advanced configuration to unlock the 
final access protocols. You'll need to modify the init.lua file to 
enable the necessary features.

This is the last step before reaching Echo.`,
    skills: ["init.lua configuration", "Plugin management", "Key mappings"],
    feedback: "System configuration complete. Access to Echo granted."
  },
  
  // Episode 3: The Core
  {
    id: 11,
    episode: 3,
    title: "Motion Gauntlet",
    objective: "Navigate complex systems under time pressure",
    narrative: `The core systems are protected by a gauntlet that tests your 
navigation skills under extreme time pressure. You'll need to 
demonstrate mastery of all motion commands to progress.

Failure is not an option. The system is counting down.`,
    skills: ["Compound motions", "Advanced navigation", "Speed drills"],
    feedback: "Motion gauntlet cleared. Core access protocols enabled."
  },
  {
    id: 12,
    episode: 3,
    title: "Text Object Mastery",
    objective: "Perform complex edits using text objects and operators",
    narrative: `The core requires precise edits that can only be accomplished 
using advanced text object combinations. You'll need to demonstrate 
mastery of operator + object patterns to modify the system safely.

One mistake could corrupt the entire system.`,
    skills: ["Operator + object combos", "Surround patterns", "Visual Block edits"],
    feedback: "Text object mastery achieved. Core stability maintained."
  },
  {
    id: 13,
    episode: 3,
    title: "Code Intelligence",
    objective: "Navigate and modify code using LSP features",
    narrative: `The core systems are protected by advanced code intelligence 
features that require mastery of LSP navigation and editing commands. 
You'll need to use these features to understand and modify the system.

The AI is watching your every move.`,
    skills: ["LSP navigation (gd gr K)", "Diagnostics ([d ]d)", "Code actions"],
    feedback: "Code intelligence integrated. System understanding achieved."
  },
  {
    id: 14,
    episode: 3,
    title: "Workflow Mastery",
    narrative: `The final challenge requires mastery of the complete Neovim 
workflow, including terminal integration, Git operations, and 
multi-file editing techniques.

This is it, operative. Make every keystroke count.`,
    skills: ["Terminal integration", "Git operations", "Folds and navigation"],
    feedback: "Workflow mastery achieved. Final barrier approaching."
  },
  {
    id: 15,
    episode: 3,
    title: "The Neovim Way",
    objective: "Complete the final challenge using all learned skills",
    narrative: `This is the ultimate test of your Neovim mastery. You'll need 
to combine all the skills you've learned to complete the final challenge 
and recover Echo before the system self-destructs.

The fate of the mission rests on your skills.`,
    skills: ["Complete skill set", "Advanced workflow", "Problem solving"],
    feedback: "Mission complete. Echo recovered. System secured."
  }
];