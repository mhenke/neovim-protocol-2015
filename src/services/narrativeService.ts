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
  };
}

export const narrativeService: NarrativeContent = {
  gameIntro: {
    title: "NEOVIM PROTOCOL: 2015",
    subtitle: "CHAPTER 1 · THE BREACH",
    description: "Aethelgard switchboard / 18:06 / 2015\nOne line lit. The label is in your partner’s handwriting.",
    instructions: "You’re Rook. Your partner Echo has been missing for three days. Their line lights up. You write down the time before you call."
  },

  episodeComplete: (episode: number) => {
    const episodeMessages: Record<number, EpisodeCompleteContent> = {
      "1": {
        title: "THE BREACH COMPLETE",
        summary: "The manifest opens the R&D stairwell. Someone has taped a shift note over the light switch.",
        nextEpisodeTitle: "THE TRACE",
        character: {
          name: "NIGHT PORTER",
          message: "If the hall light comes on, stand still. If it stays off, the Watcher is already looking."
        }
      },
      "2": {
        title: "THE TRACE COMPLETE",
        summary: "Watcher loses the trail. The freight lift accepts the Core address and plays the last note on its recorder.",
        nextEpisodeTitle: "THE CORE",
        character: {
          name: "NIGHT PORTER",
          message: "I carried blankets up to that floor for twenty years. That night all they asked me for was a cable."
        }
      },
      "3": {
        title: "THE CORE COMPLETE",
        summary: "Echo extracted from the mainframe. Mission successful.",
        nextEpisodeTitle: "MISSION COMPLETE",
        character: {
          name: "ECHO",
          message: "Rook, I’m out. Stay on the line with me a little longer."
        }
      }
    };
    
    return episodeMessages[episode.toString()] || episodeMessages["1"];
  },

  gameComplete: {
    title: "MISSION COMPLETE",
    message: "Back at the switchboard, the return light comes on. Rook unfolds ticket 41. The paper crackles against the mouthpiece.",
    characterMessage: "You kept the carbon, Rook. I can hear it. I was afraid I’d forgotten what your end of the line sounds like."
  }
};