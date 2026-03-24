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
    image?: string;
  };
  onStart: () => void;
}

export const EpisodeIntro: React.FC<EpisodeIntroProps> = ({ 
  episode,
  character,
  onStart 
}) => {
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
              text={`EPISODE ${episode.number}: ${episode.title}`} 
              className="text-2xl md:text-3xl mb-2" 
              color={episode.color === 'blue' ? 'blue' : episode.color === 'purple' ? 'blue' : 'red'} 
            />
            <div className={`h-1 w-24 mx-auto my-4 ${colors.border}`}></div>
          </div>
          
          <div className="flex flex-col md:flex-row gap-6 mb-8">
            {character && (
              <div className="flex-shrink-0 flex justify-center md:justify-start">
                <CharacterPortrait 
                  src={character.image}
                  alt={`${character.name} portrait`}
                  characterName={character.name}
                />
              </div>
            )}
            
            <div className="flex-1">
              <div className={`p-4 rounded-lg ${colors.bg} border ${colors.border} mb-6`}>
                <NarrativeText 
                  text={episode.description}
                  className="text-lg"
                />
              </div>
              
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