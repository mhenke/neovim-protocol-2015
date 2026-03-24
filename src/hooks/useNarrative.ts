import { useContext } from 'react';
import { useNarrativeContext } from '../contexts/NarrativeContext';
import { NarrativeState } from '../types/narrative';

/**
 * Custom hook for accessing and managing narrative state
 * Provides a simplified interface for components to interact with the narrative system
 */
export const useNarrative = () => {
  const context = useNarrativeContext();
  
  const { 
    state, 
    setCurrentEpisode, 
    unlockStoryBeat, 
    discoverEvent, 
    meetCharacter, 
    addLoreFragment, 
    setNarrativeFlag,
    resetNarrative
  } = context;
  
  // Helper functions for common narrative operations
  
  /**
   * Check if a story beat has been completed
   */
  const isStoryBeatCompleted = (beatId: string): boolean => {
    return state.storyBeatsCompleted.includes(beatId);
  };
  
  /**
   * Check if an event has been discovered
   */
  const isEventDiscovered = (eventId: string): boolean => {
    return state.eventsDiscovered.includes(eventId);
  };
  
  /**
   * Check if a character has been met
   */
  const isCharacterMet = (characterId: string): boolean => {
    return state.charactersMet.includes(characterId);
  };
  
  /**
   * Check if a narrative flag is set
   */
  const isNarrativeFlagSet = (key: string): boolean => {
    return state.narrativeFlags[key] ?? false;
  };
  
  /**
   * Get all unlocked lore fragments
   */
  const getLoreFragments = (): string[] => {
    return state.loreFragments;
  };
  
  /**
   * Get current episode
   */
  const getCurrentEpisode = (): number | null => {
    return state.currentEpisode;
  };

  return {
    // State
    narrativeState: state,
    
    // Actions
    setCurrentEpisode,
    unlockStoryBeat,
    discoverEvent,
    meetCharacter,
    addLoreFragment,
    setNarrativeFlag,
    resetNarrative,
    
    // Helper functions
    isStoryBeatCompleted,
    isEventDiscovered,
    isCharacterMet,
    isNarrativeFlagSet,
    getLoreFragments,
    getCurrentEpisode,
  };
};