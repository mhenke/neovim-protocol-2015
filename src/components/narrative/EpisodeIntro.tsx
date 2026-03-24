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

export const EpisodeIntro: React.FC<EpisodeIntroProps> = ({ 
  episode,
  character,
  onStart 
}) => {
  // Get content from narrative service
  const content = narrativeService.episodeIntro(episode.number);
  
  // Map episode colors to UI colors
  const colorClasses = {
    blue: {
      border: 'border-blue-500',
      text: 'text-blue-400',
      bg: 'bg-blue-900 bg-opacity-30',
      button: 'border-blue-500 hover:bg-blue-700 focus:ring-blue-500'
    },
    purple: {
      border: 'border-purple-500',
      text: 'text-purple-400',
      bg: 'bg-purple-900 bg-opacity-30',
      button: 'border-purple-500 hover:bg-purple-700 focus:ring-purple-500'
    },
    yellow: {
      border: 'border-yellow-500',
      text: 'text-yellow-400',
      bg: 'bg-yellow-900 bg-opacity-30',
      button: 'border-yellow-500 hover:bg-yellow-700 focus:ring-yellow-500'
    }
  };
  
  const colors = colorClasses[episode.color] || colorClasses.blue;

  return (
    <TerminalLayout showHeader={false}>
      <div className="flex flex-col items-center justify-center h-full p-4">
        <StoryPanel className="max-w-3xl w-full">
          <div className="text-center mb-6">
            <GlitchText 
              text={`EPISODE ${episode.number}: ${content.title}`} 
              className="text-2xl md:text-3xl mb-2" 
              color={episode.color === 'blue' ? 'blue' : episode.color === 'purple' ? 'blue' : 'red'} 
            />
            <div className={`h-1 w-24 mx-auto my-4 ${colors.border}`}></div>
          </div>
          
          <div className="flex flex-col md:flex-row gap-6 mb-8">
            {content.character && (
              <div className="flex-shrink-0 flex justify-center md:justify-start">
                <CharacterPortrait 
                  src={character?.image}
                  alt={`${content.character.name} portrait`}
                  characterName={content.character.name}
                />
              </div>
            )}
            
            <div className="flex-1">
              <div className={`p-4 rounded-lg ${colors.bg} border ${colors.border} mb-6`}>
                <NarrativeText 
                  text={content.description}
                  className="text-lg"
                />
              </div>
              
              {content.character && (
                <div className="bg-gray-800 bg-opacity-50 border border-green-500 rounded-lg p-4 mb-6">
                  <div className="text-green-400 font-bold mb-2">{content.character.name}:</div>
                  <NarrativeText 
                    text={content.character.message}
                    className="text-gray-200"
                  />
                </div>
              )}
              
              <div className="text-center">
                <Button 
                  onClick={onStart}
                  className={`px-6 py-2 border ${colors.border} ${colors.button}`}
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

export default EpisodeIntro;