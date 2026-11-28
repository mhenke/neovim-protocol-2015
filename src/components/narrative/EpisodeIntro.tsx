import React from 'react';
import { TerminalLayout } from '../layout/TerminalLayout';
import { GlitchText } from '../shared/GlitchText';
import { Button } from '../shared/Button';
import { StoryPanel } from '../ui/StoryPanel';
import { CharacterPortrait } from '../ui/CharacterPortrait';
import { NarrativeText } from '../ui/NarrativeText';

interface EpisodeIntroProps {
  episode: {
    number: number;
    title: string;
    description: string;
    color: 'blue' | 'purple' | 'yellow';
  };
  character?: {
    name: string;
    message: string;
  };
  onStart: () => void;
}

const EPISODE_COLORS = {
  blue: {
    border: 'border-[color:var(--secondary-container)]',
    rule: 'bg-secondary-container',
    glitch: 'blue'
  },
  purple: {
    border: 'border-[color:var(--tertiary-container)]',
    rule: 'bg-tertiary-container',
    glitch: 'blue'
  },
  yellow: {
    border: 'border-[color:var(--primary-container)]',
    rule: 'bg-primary-container',
    glitch: 'red'
  }
} as const;

export const EpisodeIntro: React.FC<EpisodeIntroProps> = ({ episode, character, onStart }) => {
  const colors = EPISODE_COLORS[episode.color];
  const [revealed, setRevealed] = React.useState(false);

  return (
    <TerminalLayout>
        <StoryPanel className="my-auto w-full max-w-3xl shrink-0">
          <div className="text-center mb-6">
            <GlitchText 
              as="h1"
              text={`EPISODE ${episode.number}: ${episode.title}`} 
              className="text-2xl md:text-3xl mb-2 font-headline font-black" 
              color={colors.glitch} 
            />
            <div className={`mx-auto my-4 h-1 w-24 ${colors.rule}`} />
          </div>
          
          <div className="flex flex-col gap-4 md:flex-row md:gap-6">
            {character && (
              <div className="flex-shrink-0 flex justify-center md:justify-start">
                <CharacterPortrait 
                  alt={`${character.name} portrait`}
                  characterName={character.name}
                />
              </div>
            )}
            
            <div className="min-w-0 flex-1">
              <div className={`mb-4 border bg-surface-container-low p-4 ${colors.border}`}>
                <NarrativeText 
                  text={episode.description}
                  reveal={revealed}
                  className="text-lg font-body text-on-surface-variant"
                />
              </div>
              
              {character && (
                <div className="mb-4 border border-outline bg-surface-container-low p-4">
                  <div className="text-primary-container font-headline font-bold mb-2">{character.name}:</div>
                  <NarrativeText 
                    text={character.message}
                    reveal={revealed}
                    className="text-on-surface font-body"
                  />
                </div>
              )}
              
              <div className="flex flex-wrap justify-center gap-3">
                <Button
                  variant="secondary"
                  aria-disabled={revealed}
                  onClick={() => setRevealed(true)}
                  className="motion-reduce:hidden"
                >
                  Reveal transmission
                </Button>
                <Button 
                  autoFocus
                  onClick={onStart}
                >
                  INITIATE MISSION
                </Button>
              </div>
            </div>
          </div>
        </StoryPanel>
    </TerminalLayout>
  );
};
