export const levels = [
  // Episode 1: The Breach
  {
    id: 1,
    episode: 1,
    title: "SYSTEM ACCESS",
    objective: "Navigate to the target file and make the required changes",
    narrative: `> LEVEL 1: SYSTEM ACCESS
> STATUS: INITIAL INFILTRATION

Operative, you've gained access to Aethelgard's outer systems. 
Your first objective is to locate and modify a critical configuration file.

Use hjkl to navigate the file system. Remember, the mouse is disabled. 
The GUI is gone. Welcome to the breach.

// MISSION //
// LOCATE CONFIG FILE //
// MAKE NECESSARY MODIFICATIONS //
`,
    skills: ["h j k l navigation", "Basic file navigation"],
    feedback: "> ACCESS GRANTED // PROCEED TO NEXT OBJECTIVE"
  },
  {
    id: 2,
    episode: 1,
    title: "DATA EXTRACTION",
    objective: "Extract specific data from log files using search and navigation",
    narrative: `> LEVEL 2: DATA EXTRACTION
> STATUS: INTELLIGENCE GATHERING

The system contains encrypted log files that may contain vital intelligence. 
You need to extract specific data points to progress.

Use search (/) to locate key information and navigation commands to move efficiently.

// MISSION //
// SEARCH FOR INTEL //
// EXTRACT KEY DATA //
`,
    skills: ["Search (/)", "Word motions (w b e)", "Line navigation (0 ^ $)"],
    feedback: "> INTELLIGENCE ACQUIRED // DATA SECURED"
  },
  {
    id: 3,
    episode: 1,
    title: "PROTOCOL INJECTION",
    objective: "Inject bypass protocols into system configuration",
    narrative: `> LEVEL 3: PROTOCOL INJECTION
> STATUS: SECURITY BYPASS

To proceed deeper into the system, you need to inject bypass protocols 
into the main configuration file. This requires precise editing without disrupting 
existing system functions.

Use insert mode (i) and change commands (c) to make the necessary modifications.

// MISSION //
// INJECT BYPASS PROTOCOLS //
// MAINTAIN SYSTEM STABILITY //
`,
    skills: ["Insert mode (i)", "Change commands (c)", "Delete commands (d x)"],
    feedback: "> PROTOCOLS INJECTED // SECURITY BARRIERS WEAKENING"
  },
  {
    id: 4,
    episode: 1,
    title: "SECURITY OVERRIDE",
    objective: "Override security protocols using substitution commands",
    narrative: `> LEVEL 4: SECURITY OVERRIDE
> STATUS: ACCESS CONTROL

The system's security protocols are preventing further access. 
You need to override these protocols using global substitution commands.

Use :%s/old/new/g to make system-wide changes to the security configuration.

// MISSION //
// OVERRIDE SECURITY //
// GRANT ACCESS //
`,
    skills: ["Substitution (:s)", "Global substitution (:%s)", "Command mode (:)"],
    feedback: "> SECURITY OVERRIDDEN // ACCESS GRANTED"
  },
  {
    id: 5,
    episode: 1,
    title: "SYSTEM INTEGRATION",
    objective: "Integrate extracted data with system functions",
    narrative: `> LEVEL 5: SYSTEM INTEGRATION
> STATUS: MISSION PROGRESS

The intelligence you've gathered must be integrated with the system's 
core functions to unlock the next layer of access.

Use yank (y) and paste (p) commands to move data between files and locations.

// MISSION //
// INTEGRATE INTEL //
// UNLOCK NEXT LAYER //
`,
    skills: ["Yank (y)", "Paste (p P)", "File navigation (:e :w :q)"],
    feedback: "> SYSTEM INTEGRATION COMPLETE // READY FOR ADVANCED OPERATIONS"
  },
  
  // Episode 2: The Trace
  {
    id: 6,
    episode: 2,
    title: "DEEP SYSTEM ACCESS",
    objective: "Navigate complex file structures using advanced motions",
    narrative: `> LEVEL 6: DEEP SYSTEM ACCESS
> STATUS: ADVANCED INFILTRATION

The deeper systems require more sophisticated navigation techniques. 
You'll need to master text objects and advanced motions to move efficiently 
through complex file structures.

Time is limited. Each delay increases the risk of detection.

// MISSION //
// NAVIGATE COMPLEX STRUCTURES //
// MASTER ADVANCED MOTIONS //
`,
    skills: ["Text objects (iw aw)", "Advanced motions (f F t T)", "Counts (5j 3w)"],
    feedback: "> DEEP ACCESS ACHIEVED // SECURITY PROTOCOLS ADAPTING"
  },
  {
    id: 7,
    episode: 2,
    title: "VISUAL SELECTION",
    objective: "Select and modify multiple lines using Visual mode",
    narrative: `> LEVEL 7: VISUAL SELECTION
> STATUS: PRECISION EDITING

The system's defenses are becoming more complex. You'll need to 
use Visual mode to select and modify multiple lines simultaneously to 
bypass advanced security measures.

Precision is critical. One mistake could trigger an alarm.

// MISSION //
// SELECT MULTIPLE LINES //
// EXECUTE PRECISE EDITS //
`,
    skills: ["Visual mode (v V)", "Visual Block (Ctrl+v)", "Multi-line edits"],
    feedback: "> VISUAL SELECTION SUCCESSFUL // SECURITY MEASURES BYPASSED"
  },
  {
    id: 8,
    episode: 2,
    title: "NAVIGATION MASTERY",
    objective: "Navigate efficiently using marks and jumps",
    narrative: `> LEVEL 8: NAVIGATION MASTERY
> STATUS: SYSTEM MAPPING

The system's complexity requires mastery of navigation techniques. 
Use marks to create waypoints and jumps to move efficiently between 
different sections of the codebase.

The system is watching. Make every movement count.

// MISSION //
// MASTER NAVIGATION //
// MAP SYSTEM STRUCTURE //
`,
    skills: ["Marks (m{a-z})", "Jumps (`` `a)", "Jumplist (Ctrl+o Ctrl+i)"],
    feedback: "> NAVIGATION MASTERY ACHIEVED // SYSTEM MAPPING COMPLETE"
  },
  {
    id: 9,
    episode: 2,
    title: "AUTOMATION PROTOCOL",
    objective: "Automate repetitive tasks using macros and registers",
    narrative: `> LEVEL 9: AUTOMATION PROTOCOL
> STATUS: EFFICIENCY CRITICAL

The final security layer requires repetitive modifications that 
would take too long to perform manually. You'll need to record and 
execute macros to complete the task within the time limit.

Efficiency is the key to survival.

// MISSION //
// RECORD MACROS //
// AUTOMATE REPETITIVE TASKS //
`,
    skills: ["Macros (q{a} @{a})", "Registers (\"ay)", "System clipboard (\"+)"],
    feedback: "> AUTOMATION PROTOCOL SUCCESSFUL // FINAL BARRIER APPROACHING"
  },
  {
    id: 10,
    episode: 2,
    title: "SYSTEM CONFIGURATION",
    objective: "Configure advanced system settings using init.lua",
    narrative: `> LEVEL 10: SYSTEM CONFIGURATION
> STATUS: CORE ACCESS

The system's core requires advanced configuration to unlock the 
final access protocols. You'll need to modify the init.lua file to 
enable the necessary features.

This is the last step before reaching Echo.

// MISSION //
// CONFIGURE SYSTEM //
// ENABLE CORE ACCESS //
`,
    skills: ["init.lua configuration", "Plugin management", "Key mappings"],
    feedback: "> SYSTEM CONFIGURATION COMPLETE // ACCESS TO ECHO GRANTED"
  },
  
  // Episode 3: The Core
  {
    id: 11,
    episode: 3,
    title: "MOTION GAUNTLET",
    objective: "Navigate complex systems under time pressure",
    narrative: `> LEVEL 11: MOTION GAUNTLET
> STATUS: ULTIMATE TEST

The core systems are protected by a gauntlet that tests your 
navigation skills under extreme time pressure. You'll need to 
demonstrate mastery of all motion commands to progress.

Failure is not an option. The system is counting down.

// MISSION //
// DEMONSTRATE MASTERY //
// BEAT THE CLOCK //
`,
    skills: ["Compound motions", "Advanced navigation", "Speed drills"],
    feedback: "> MOTION GAUNTLET CLEARED // CORE ACCESS PROTOCOLS ENABLED"
  },
  {
    id: 12,
    episode: 3,
    title: "TEXT OBJECT MASTERY",
    objective: "Perform complex edits using text objects and operators",
    narrative: `> LEVEL 12: TEXT OBJECT MASTERY
> STATUS: PRECISION CRITICAL

The core requires precise edits that can only be accomplished 
using advanced text object combinations. You'll need to demonstrate 
mastery of operator + object patterns to modify the system safely.

One mistake could corrupt the entire system.

// MISSION //
// MASTER TEXT OBJECTS //
// EXECUTE COMPLEX EDITS //
`,
    skills: ["Operator + object combos", "Surround patterns", "Visual Block edits"],
    feedback: "> TEXT OBJECT MASTERY ACHIEVED // CORE STABILITY MAINTAINED"
  },
  {
    id: 13,
    episode: 3,
    title: "CODE INTELLIGENCE",
    objective: "Navigate and modify code using LSP features",
    narrative: `> LEVEL 13: CODE INTELLIGENCE
> STATUS: AI CONFRONTATION

The core systems are protected by advanced code intelligence 
features that require mastery of LSP navigation and editing commands. 
You'll need to use these features to understand and modify the system.

The AI is watching your every move.

// MISSION //
// NAVIGATE CODE INTELLIGENCE //
// MODIFY SYSTEM CORE //
`,
    skills: ["LSP navigation (gd gr K)", "Diagnostics ([d ]d)", "Code actions"],
    feedback: "> CODE INTELLIGENCE INTEGRATED // SYSTEM UNDERSTANDING ACHIEVED"
  },
  {
    id: 14,
    episode: 3,
    title: "WORKFLOW MASTERY",
    objective: "Complete workflow challenges using complete skill set",
    narrative: `> LEVEL 14: WORKFLOW MASTERY
> STATUS: FINAL CHALLENGE

The final challenge requires mastery of the complete Neovim 
workflow, including terminal integration, Git operations, and 
multi-file editing techniques.

This is it, operative. Make every keystroke count.

// MISSION //
// DEMONSTRATE COMPLETE MASTERY //
// PREPARE FOR FINAL CONFRONTATION //
`,
    skills: ["Terminal integration", "Git operations", "Folds and navigation"],
    feedback: "> WORKFLOW MASTERY ACHIEVED // FINAL BARRIER APPROACHING"
  },
  {
    id: 15,
    episode: 3,
    title: "THE NEOVIM WAY",
    objective: "Complete the final challenge using all learned skills",
    narrative: `> LEVEL 15: THE NEOVIM WAY
> STATUS: MISSION CRITICAL

This is the ultimate test of your Neovim mastery. You'll need 
to combine all the skills you've learned to complete the final challenge 
and recover Echo before the system self-destructs.

The fate of the mission rests on your skills.

// MISSION //
// RECOVER ECHO //
// PREVENT SYSTEM DESTRUCTION //
`,
    skills: ["Complete skill set", "Advanced workflow", "Problem solving"],
    feedback: "> MISSION COMPLETE // ECHO RECOVERED // SYSTEM SECURED"
  }
];