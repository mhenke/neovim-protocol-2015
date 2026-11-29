interface EpisodeCompleteContent {
  title: string;
  summary: string;
  nextEpisodeTitle: string;
  character?: { name: string; message: string };
}

interface NarrativeContent {
  gameIntro: {
    title: string;
    subtitle: string;
    description: string;
    instructions: string;
  };
  episodeComplete: (episode: number) => EpisodeCompleteContent;
  gameComplete: {
    title: string;
    message: string;
    characterMessage: string;
    stats: {
      levels: string;
      skills: string;
      success: string;
    };
  };
}

export const narrativeService: NarrativeContent = {
  gameIntro: {
    title: "NEOVIM PROTOCOL: 2015",
    subtitle: "CYBERPUNK TERMINAL ADVENTURE",
    description: "YEAR: 2015 — AETHLGARD BIOTECH CORP.\nSTATUS: MAINFRAME BREACH DETECTED\nIDENTITY: GHOST // ROLE: INTRUSION SPECIALIST\nOBJECTIVE: LOCATE AND EXTRACT ECHO // MISSING PARTNER\nTHREAT LEVEL: CRITICAL // DAEMON ACTIVITY INCREASING",
    instructions: "A terminal-based adventure to master Neovim through a cyberpunk narrative.\nUse Vim keys to play. Press Space on the start button."
  },

  episodeComplete: (episode: number) => {
    const episodeMessages: Record<number, EpisodeCompleteContent> = {
      "1": {
        title: "THE BREACH COMPLETE",
        summary: "Perimeter logs decrypted. R&D sector coordinates acquired.",
        nextEpisodeTitle: "THE TRACE",
        character: {
          name: "ECHO",
          message: "Well done, Ghost. The perimeter was just the beginning. R&D holds deeper secrets. Watcher awaits."
        }
      },
      "2": {
        title: "THE TRACE COMPLETE",
        summary: "Watcher protocols bypassed. Core access granted.",
        nextEpisodeTitle: "THE CORE",
        character: {
          name: "ECHO",
          message: "You've outmaneuvered Watcher. But the Core is where I truly reside. Prepare for the final challenge."
        }
      },
      "3": {
        title: "THE CORE COMPLETE",
        summary: "Echo extracted from the mainframe. Mission successful.",
        nextEpisodeTitle: "MISSION COMPLETE",
        character: {
          name: "ECHO",
          message: "Thank you, Ghost. I'm finally free from the mainframe. Your skills have saved us both. Until we meet again in the digital realm..."
        }
      }
    };
    
    return episodeMessages[episode.toString()] || episodeMessages["1"];
  },

  gameComplete: {
    title: "MISSION COMPLETE",
    message: "CONGRATULATIONS, GHOST.\n\nYOU HAVE SUCCESSFULLY BREACHED THE AETHLGARD MAINFRAME AND \nEXTRACTED ECHO FROM THE SYSTEM.\n\nYOUR MASTERY OF NEOVIM HAS SAVED THE DAY.\n\nTHE PROTOCOL IS NOW COMPLETE.",
    characterMessage: "Thank you, Ghost. I'm finally free from the mainframe. Your skills have saved us both. Until we meet again in the digital realm...",
    stats: {
      levels: "15",
      skills: "∞",
      success: "100%"
    }
  }
};