import React from 'react';
import { TerminalLayout } from '../layout/TerminalLayout';
import { GlitchText } from '../shared/GlitchText';
import { Button } from '../shared/Button';
import { StoryPanel } from '../ui/StoryPanel';
import { CharacterPortrait } from '../ui/CharacterPortrait';
import { NarrativeText } from '../ui/NarrativeText';
import { narrativeService } from '../../services/narrativeService';

interface EpisodeIntroProps {
  episode: {
    number: number;
    title: string;
    description: string;
    color: 'blue' | 'purple' | 'yellow';
  };
  character?: {
    name: string;
    image?: string;
  };
  onStart: () => void;
}

const EPISODE_COLORS = {
  blue: {
    border: 'border-secondary-container',
    text: 'text-secondary',
    bg: 'bg-surface-container-high/60',
    button: 'border-secondary-container hover:bg-secondary-container hover:text-on-secondary',
    glitch: 'blue'
  },
  purple: {
    border: 'border-tertiary-container',
    text: 'text-tertiary',
    bg: 'bg-surface-container-high/60',
    button: 'border-tertiary-container hover:bg-tertiary-container hover:text-on-tertiary',
    glitch: 'blue'
  },
  yellow: {
    border: 'border-primary-container',
    text: 'text-primary',
    bg: 'bg-surface-container-high/60',
    button: 'border-primary-container hover:bg-primary-container hover:text-on-primary',
    glitch: 'red'
  }
} as const;

export const EpisodeIntro: React.FC<EpisodeIntroProps> = ({ 
  episode,
  character,
  onStart 
}) => {
  const content = narrativeService.episodeIntro(episode.number);
  const colors = EPISODE_COLORS[episode.color];

  return (
    <TerminalLayout showHeader={false}>
      <div className="flex flex-col items-center justify-center h-full p-4">
        <StoryPanel className="max-w-3xl w-full">
          <div className="text-center mb-6">
            <GlitchText 
              text={`EPISODE ${episode.number}: ${episode.title}`} 
              className="text-2xl md:text-3xl mb-2 font-headline font-black" 
              color={colors.glitch} 
            />
            <div className={`h-1 w-24 mx-auto my-4 ${colors.border}`}></div>
          </div>
          
          <div className="flex flex-col md:flex-row gap-6 mb-8">
            {character && content.character && (
              <div className="flex-shrink-0 flex justify-center md:justify-start">
                <CharacterPortrait 
                  src={character.image}
                  alt={`${character.name} portrait`}
                  characterName={character.name}
                />
              </div>
            )}
            
            <div className="flex-1">
              <div className={`p-4 rounded-none ${colors.bg} border ${colors.border} mb-6 backdrop-blur`}>
                <NarrativeText 
                  text={episode.description}
                  className="text-lg font-body text-on-surface-variant"
                />
              </div>
              
              {character && content.character && (
                <div className="bg-surface-container-high/60 border border-primary-container rounded-none p-4 mb-6 backdrop-blur">
                  <div className="text-primary-container font-headline font-bold mb-2">{character.name}:</div>
                  <NarrativeText 
                    text={content.character.message}
                    className="text-on-surface font-body"
                  />
                </div>
              )}
              
              <div className="text-center">
                <Button 
                  autoFocus
                  onClick={onStart}
                  className={`px-6 py-2 border rounded-none ${colors.border} ${colors.button} font-headline font-bold`}
                >
                  INITIATE MISSION
                </Button>
              </div>
            </div>
          </div>
        </StoryPanel>
      </div>
    </TerminalLayout>
  );
};
