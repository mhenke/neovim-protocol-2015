export interface NarrativeState {
  currentEpisode: number | null;
  storyBeatsCompleted: string[]; // StoryBeat IDs
  eventsDiscovered: string[]; // NarrativeEvent IDs
  charactersMet: string[]; // Character IDs
  loreFragments: string[]; // Fragments of story unlocked
  narrativeFlags: Record<string, boolean>; // Key-value flags for story conditions
}