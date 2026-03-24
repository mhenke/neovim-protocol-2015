import { LevelConfig } from '../types';
import { levels } from '../content/levels';
import { episodes } from '../content/episodes';
import { narrativeContent } from '../content/narrative';
import { characters } from '../content/characters';

export interface NarrativeContent {
  gameIntro: {
    title: string;
    subtitle: string;
    description: string;
    instructions: string;
  };
  episodeIntro: (episode: number) => {
    title: string;
    description: string;
    character?: {
      name: string;
      message: string;
    };
  };
  levelIntro: (level: LevelConfig) => {
    title: string;
    objective: string;
    skills: string[];
  };
  levelComplete: (level: LevelConfig, stats: { time: number; keystrokes: number; efficiency: number }) => {
    title: string;
    skills: string[];
    efficiencyRating: string;
    efficiencyColor: string;
  };
  episodeComplete: (episode: number) => {
    title: string;
    summary: string;
    nextEpisodeTitle: string;
    character?: {
      name: string;
      message: string;
    };
  };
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
    description: "YEAR: 2015 — AETHLGARD BIOTECH CORP.\nSTATUS: MAINFRAME BREACH DETECTED\nIDENTITY: GHOST // ROLE: INTRUSION SPECIALIST\nOBJECTIVE: LOCATE AND EXTRACT ECHO // PARTNER/AI HYBRID\nTHREAT LEVEL: CRITICAL // DAEMON ACTIVITY INCREASING",
    instructions: "A terminal-based adventure to master NeoVim through immersive cyberpunk narrative.\nUse Vim keys to navigate. Press H for help. Press SPACE to begin."
  },

  episodeIntro: (episode: number) => {
    const episodeData = episodes.find(e => e.id === episode) || episodes[0];
    
    const episodeMessages: Record<number, any> = {
      1: {
        title: "THE BREACH",
        description: "Agent 'Echo' went dark 72 hours ago. You are at the perimeter.\n\nThe system logs are fragmented, but they contain the coordinates to the R&D sector.\n\nUse basic navigation and editing tools to reconstruct the trail without tripping the perimeter alarms.",
        character: {
          name: "ECHO",
          message: "I'm trapped in the mainframe. Follow my signal trace to locate me. The perimeter logs hold the key."
        }
      },
      2: {
        title: "THE TRACE",
        description: "You've breached R&D. The security here is adaptive. 'Watcher' daemons trace every connection.\n\nSpeed is your only defense. You must manipulate data structures instantly. Repetitive actions will get you caught.\n\nEfficiency is survival.",
        character: {
          name: "ECHO",
          message: "Watcher is learning. Every action you take, it adapts. You must be unpredictable. Use advanced techniques."
        }
      },
      3: {
        title: "THE CORE",
        description: "You've reached the Core. The truth is worse than we thought.\n\nEcho wasn't captured. Echo was uploaded. They are the system now.\n\nTo free them, you must operate with surgical precision. The interface provides no help here. You must know your tools.",
        character: {
          name: "ECHO",
          message: "I'm not trapped. I am the trap. To free me, you must break me. Use everything you've learned."
        }
      }
    };
    
    return episodeMessages[episode] || episodeMessages[1];
  },

  levelIntro: (level: LevelConfig) => {
    const levelData = levels.find(l => l.id === level.id) || levels[0];
    return {
      title: levelData.title,
      objective: levelData.objective,
      skills: levelData.skills
    };
  },

  levelComplete: (level: LevelConfig, stats: { time: number; keystrokes: number; efficiency: number }) => {
    const levelData = levels.find(l => l.id === level.id) || levels[0];
    
    // Determine efficiency rating
    const efficiencyRating = stats.efficiency >= 90 ? 'S' : 
                            stats.efficiency >= 75 ? 'A' : 
                            stats.efficiency >= 60 ? 'B' : 
                            stats.efficiency >= 40 ? 'C' : 'D';
    
    const efficiencyColor = efficiencyRating === 'S' ? 'text-yellow-400' : 
                           efficiencyRating === 'A' ? 'text-green-400' : 
                           efficiencyRating === 'B' ? 'text-blue-400' : 
                           efficiencyRating === 'C' ? 'text-purple-400' : 'text-red-400';
    
    return {
      title: levelData.title,
      skills: levelData.skills,
      efficiencyRating,
      efficiencyColor
    };
  },

  episodeComplete: (episode: number) => {
    const episodeData = episodes.find(e => e.id === episode) || episodes[0];
    
    const episodeMessages: Record<string, any> = {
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