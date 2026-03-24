import React from 'react';
import { StoryPanel } from '../ui/StoryPanel';
import { CharacterPortrait } from '../ui/CharacterPortrait';
import { NarrativeText } from '../ui/NarrativeText';

interface StoryScreenProps {
  title?: string;
  characterName: string;
  characterImage?: string;
  narrativeText: string;
  onContinue: () => void;
}

export const StoryScreen: React.FC<StoryScreenProps> = ({ 
  title,
  characterName,
  characterImage,
  narrativeText,
  onContinue 
}) => {
  return (
    <div className="h-screen flex items-center justify-center p-4">
      <StoryPanel className="max-w-2xl w-full">
        {title && (
          <h2 className="text-green-400 text-xl font-bold mb-6 text-center border-b border-green-500 pb-2">
            {title}
          </h2>
        )}
        
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-shrink-0">
            <CharacterPortrait 
              src={characterImage}
              alt={`${characterName} portrait`}
              characterName={characterName}
            />
          </div>
          
          <div className="flex-1">
            <div className="mb-4">
              <NarrativeText 
                text={narrativeText}
                onComplete={onContinue}
                className="text-lg"
              />
            </div>
            
            <div className="mt-6 flex justify-end">
              <button
                onClick={onContinue}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition-colors"
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      </StoryPanel>
    </div>
  );
};

export default StoryScreen;