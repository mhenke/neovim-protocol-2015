import React from 'react';
import { TerminalLayout } from '../layout/TerminalLayout';
import { GlitchText } from '../shared/GlitchText';
import { Button } from '../shared/Button';
import { StoryPanel } from '../ui/StoryPanel';
import { CharacterPortrait } from '../ui/CharacterPortrait';
import { NarrativeText } from '../ui/NarrativeText';

interface EpisodeCompleteProps {
  episode: {
    number: number;
    summary: string;
    nextEpisodeTitle: string;
  };
  character?: {
    name: string;
    message: string;
  };
  onNext: () => void;
}

export const EpisodeComplete: React.FC<EpisodeCompleteProps> = ({ 
  episode,
  character,
  onNext 
}) => {
  const [revealed, setRevealed] = React.useState(false);
  return (
    <TerminalLayout>
        <StoryPanel className="my-auto w-full max-w-3xl shrink-0">
          <div className="text-center mb-6">
            <GlitchText 
              as="h1"
              text={`EPISODE ${episode.number} COMPLETE`} 
              className="text-2xl md:text-3xl mb-2 font-headline font-black" 
              color="green" 
            />
            <div className="h-1 w-24 bg-primary-container mx-auto my-4"></div>
          </div>
          
          <div className="mb-8">
            <h2 className="text-primary-container text-xl font-headline font-bold mb-4 text-center">MISSION SUMMARY</h2>
            <div className="mb-6 bg-surface-container-low p-4">
              <p className="text-on-surface text-lg font-body text-center">
                {episode.summary}
              </p>
            </div>
            
            {character && (
              <div className="flex flex-col md:flex-row gap-6 mb-8">
                <div className="flex-shrink-0 flex justify-center md:justify-start">
                  <CharacterPortrait 
                    alt={`${character.name} portrait`}
                    characterName={character.name}
                  />
                </div>
                
                <div className="min-w-0 flex-1">
                  <div className="bg-surface-container-low p-4">
                    <div className="text-primary-container font-headline font-bold mb-2">{character.name}:</div>
                    <NarrativeText 
                      text={character.message}
                      reveal={revealed}
                      className="text-on-surface font-body"
                    />
                  </div>
                </div>
              </div>
            )}
            
            <div className="text-center mt-8">
              <GlitchText 
                text={`NEXT: ${episode.nextEpisodeTitle}`}
                className="text-xl mb-4 font-headline font-black" 
                color="blue" 
              />
              <p className="text-on-surface-variant font-body">
                Prepare for the next phase of your mission...
              </p>
            </div>
          </div>
          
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
              onClick={onNext}
              className="px-6 py-2 font-headline font-bold"
            >
              CONTINUE MISSION
            </Button>
          </div>
        </StoryPanel>
    </TerminalLayout>
  );
};
