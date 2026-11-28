import React from 'react';
import { Button } from '../shared/Button';
import { CharacterPortrait } from '../ui/CharacterPortrait';
import { NarrativeText } from '../ui/NarrativeText';
import { EpisodeFrame } from './EpisodeFrame';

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
  const handleTransmissionComplete = React.useCallback(() => setRevealed(true), []);

  return (
    <EpisodeFrame
      title={`EPISODE ${episode.number}: ${episode.title}`}
      glitchColor={colors.glitch}
      ruleClassName={colors.rule}
    >
      <div className={`mb-4 border bg-surface-container-low p-4 ${colors.border}`}>
        <p className="whitespace-pre-line text-lg font-body text-on-surface-variant">
          {episode.description}
        </p>
      </div>
      
      {character && (
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:gap-6">
          <div className="flex-shrink-0 flex justify-center md:justify-start">
            <CharacterPortrait 
              alt={`${character.name} portrait`}
              characterName={character.name}
            />
          </div>
          
          <div className="min-w-0 flex-1">
            <div className="border border-outline bg-surface-container-low p-4">
              <div className="mb-2 text-xs font-headline font-bold tracking-widest uppercase text-primary-container">
                INCOMING TRANSMISSION
              </div>
              <NarrativeText 
                text={character.message}
                reveal={revealed}
                onComplete={handleTransmissionComplete}
                className="text-on-surface font-body"
              />
            </div>
          </div>
        </div>
      )}
      
      <div className="flex flex-wrap justify-center gap-3">
        {character && (
          <Button
            variant="secondary"
            aria-disabled={revealed}
            onClick={() => setRevealed(true)}
            className="motion-reduce:hidden"
          >
            Reveal transmission
          </Button>
        )}
        <Button 
          autoFocus
          onClick={onStart}
        >
          INITIATE MISSION
        </Button>
      </div>
    </EpisodeFrame>
  );
};
