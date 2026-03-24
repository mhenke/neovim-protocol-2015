import React from 'react';
import { TerminalLayout } from '../layout/TerminalLayout';
import { GlitchText } from '../shared/GlitchText';
import { Button } from '../shared/Button';
import { StoryPanel } from '../ui/StoryPanel';
import { CharacterPortrait } from '../ui/CharacterPortrait';
import { NarrativeText } from '../ui/NarrativeText';
import { narrativeService } from '../../services/narrativeService';

interface EpisodeCompleteProps {
  episode: {
    number: number;
    title: string;
    summary: string;
    nextEpisodeTitle: string;
  };
  character?: {
    name: string;
    image?: string;
    message: string;
  };
  onNext: () => void;
}

export const EpisodeComplete: React.FC<EpisodeCompleteProps> = ({ 
  episode,
  character,
  onNext 
}) => {
  // Get content from narrative service
  const content = narrativeService.episodeComplete(episode.number);
  
  return (
    <TerminalLayout showHeader={false}>
      <div className="flex flex-col items-center justify-center h-full p-4">
        <StoryPanel className="max-w-3xl w-full">
          <div className="text-center mb-6">
            <GlitchText 
              text={`EPISODE ${episode.number} COMPLETE`} 
              className="text-2xl md:text-3xl mb-2" 
              color="green" 
            />
            <div className="h-1 w-24 bg-green-500 mx-auto my-4"></div>
          </div>
          
          <div className="mb-8">
            <h3 className="text-green-400 text-xl font-bold mb-4 text-center">MISSION SUMMARY</h3>
            <div className="bg-gray-800 bg-opacity-50 border border-green-500 rounded-lg p-4 mb-6">
              <p className="text-gray-200 text-lg font-mono text-center">
                {content.summary}
              </p>
            </div>
            
            {content.character && (
              <div className="flex flex-col md:flex-row gap-6 mb-8">
                <div className="flex-shrink-0 flex justify-center md:justify-start">
                  <CharacterPortrait 
                    src={character?.image}
                    alt={`${content.character.name} portrait`}
                    characterName={content.character.name}
                  />
                </div>
                
                <div className="flex-1">
                  <div className="bg-gray-800 bg-opacity-50 border border-green-500 rounded-lg p-4">
                    <div className="text-green-400 font-bold mb-2">{content.character.name}:</div>
                    <NarrativeText 
                      text={content.character.message}
                      className="text-gray-200"
                    />
                  </div>
                </div>
              </div>
            )}
            
            <div className="text-center mt-8">
              <GlitchText 
                text={`NEXT: ${content.nextEpisodeTitle}`} 
                className="text-xl mb-4" 
                color="blue" 
              />
              <p className="text-gray-400">
                Prepare for the next phase of your mission...
              </p>
            </div>
          </div>
          
          <div className="text-center">
            <Button 
              onClick={onNext}
              className="px-6 py-2"
            >
              CONTINUE MISSION
            </Button>
          </div>
        </StoryPanel>
      </div>
    </TerminalLayout>
  );
};

export default EpisodeComplete;