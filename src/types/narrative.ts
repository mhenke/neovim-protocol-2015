export interface Character {
  id: string;
  name: string;
  role: string;
  description: string;
  avatar?: string;
  faction: 'CIPHER' | 'NULLSET' | 'NEUTRAL';
  status: 'ACTIVE' | 'COMPROMISED' | 'ELIMINATED' | 'UNKNOWN';
}

export interface NarrativeEvent {
  id: string;
  timestamp: string;
  title: string;
  description: string;
  type: 'LORE' | 'MISSION' | 'CHARACTER' | 'SYSTEM';
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  relatedCharacters: string[]; // Character IDs
  relatedEpisodes: number[]; // Episode numbers
  unlocked: boolean;
}

export interface StoryBeat {
  id: string;
  title: string;
  description: string;
  condition: string; // What needs to happen to unlock this beat
  unlocked: boolean;
  eventType: 'REVEAL' | 'CHOICE' | 'CONSEQUENCE';
}

export interface Episode {
  id: number;
  title: string;
  synopsis: string;
  objectives: string[];
  storyBeats: StoryBeat[];
  characters: Character[];
  events: NarrativeEvent[];
  unlocked: boolean;
}

export interface NarrativeState {
  currentEpisode: number | null;
  storyBeatsCompleted: string[]; // StoryBeat IDs
  eventsDiscovered: string[]; // NarrativeEvent IDs
  charactersMet: string[]; // Character IDs
  loreFragments: string[]; // Fragments of story unlocked
  narrativeFlags: Record<string, boolean>; // Key-value flags for story conditions
}