import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Character, NarrativeEvent, StoryBeat, Episode, NarrativeState } from '../types/narrative';

// Define action types for the reducer
type NarrativeAction =
  | { type: 'SET_CURRENT_EPISODE'; payload: number }
  | { type: 'UNLOCK_STORY_BEAT'; payload: string }
  | { type: 'DISCOVER_EVENT'; payload: string }
  | { type: 'MEET_CHARACTER'; payload: string }
  | { type: 'ADD_LORE_FRAGMENT'; payload: string }
  | { type: 'SET_NARRATIVE_FLAG'; payload: { key: string; value: boolean } }
  | { type: 'RESET_NARRATIVE'; payload: NarrativeState };

// Initial narrative state
const initialNarrativeState: NarrativeState = {
  currentEpisode: null,
  storyBeatsCompleted: [],
  eventsDiscovered: [],
  charactersMet: [],
  loreFragments: [],
  narrativeFlags: {},
};

// Reducer function for narrative state
function narrativeReducer(state: NarrativeState, action: NarrativeAction): NarrativeState {
  switch (action.type) {
    case 'SET_CURRENT_EPISODE':
      return {
        ...state,
        currentEpisode: action.payload,
      };
    case 'UNLOCK_STORY_BEAT':
      if (state.storyBeatsCompleted.includes(action.payload)) {
        return state;
      }
      return {
        ...state,
        storyBeatsCompleted: [...state.storyBeatsCompleted, action.payload],
      };
    case 'DISCOVER_EVENT':
      if (state.eventsDiscovered.includes(action.payload)) {
        return state;
      }
      return {
        ...state,
        eventsDiscovered: [...state.eventsDiscovered, action.payload],
      };
    case 'MEET_CHARACTER':
      if (state.charactersMet.includes(action.payload)) {
        return state;
      }
      return {
        ...state,
        charactersMet: [...state.charactersMet, action.payload],
      };
    case 'ADD_LORE_FRAGMENT':
      if (state.loreFragments.includes(action.payload)) {
        return state;
      }
      return {
        ...state,
        loreFragments: [...state.loreFragments, action.payload],
      };
    case 'SET_NARRATIVE_FLAG':
      return {
        ...state,
        narrativeFlags: {
          ...state.narrativeFlags,
          [action.payload.key]: action.payload.value,
        },
      };
    case 'RESET_NARRATIVE':
      return action.payload;
    default:
      return state;
  }
}

// Create context with default value
interface NarrativeContextType {
  state: NarrativeState;
  dispatch: React.Dispatch<NarrativeAction>;
  setCurrentEpisode: (episodeId: number) => void;
  unlockStoryBeat: (beatId: string) => void;
  discoverEvent: (eventId: string) => void;
  meetCharacter: (characterId: string) => void;
  addLoreFragment: (fragment: string) => void;
  setNarrativeFlag: (key: string, value: boolean) => void;
  resetNarrative: (newState: NarrativeState) => void;
}

const NarrativeContext = createContext<NarrativeContextType | undefined>(undefined);

// Provider component
export const NarrativeProvider: React.FC<{ children: ReactNode; initialState?: NarrativeState }> = ({ 
  children, 
  initialState = initialNarrativeState 
}) => {
  const [state, dispatch] = useReducer(narrativeReducer, initialState);

  // Action creators
  const setCurrentEpisode = (episodeId: number) => {
    dispatch({ type: 'SET_CURRENT_EPISODE', payload: episodeId });
  };

  const unlockStoryBeat = (beatId: string) => {
    dispatch({ type: 'UNLOCK_STORY_BEAT', payload: beatId });
  };

  const discoverEvent = (eventId: string) => {
    dispatch({ type: 'DISCOVER_EVENT', payload: eventId });
  };

  const meetCharacter = (characterId: string) => {
    dispatch({ type: 'MEET_CHARACTER', payload: characterId });
  };

  const addLoreFragment = (fragment: string) => {
    dispatch({ type: 'ADD_LORE_FRAGMENT', payload: fragment });
  };

  const setNarrativeFlag = (key: string, value: boolean) => {
    dispatch({ type: 'SET_NARRATIVE_FLAG', payload: { key, value } });
  };

  const resetNarrative = (newState: NarrativeState) => {
    dispatch({ type: 'RESET_NARRATIVE', payload: newState });
  };

  const value = {
    state,
    dispatch,
    setCurrentEpisode,
    unlockStoryBeat,
    discoverEvent,
    meetCharacter,
    addLoreFragment,
    setNarrativeFlag,
    resetNarrative,
  };

  return (
    <NarrativeContext.Provider value={value}>
      {children}
    </NarrativeContext.Provider>
  );
};

// Custom hook to use the narrative context
export const useNarrativeContext = () => {
  const context = useContext(NarrativeContext);
  if (context === undefined) {
    throw new Error('useNarrativeContext must be used within a NarrativeProvider');
  }
  return context;
};

export { NarrativeContext };