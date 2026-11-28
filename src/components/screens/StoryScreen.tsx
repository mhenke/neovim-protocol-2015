import React from 'react';
import { StoryPanel } from '../ui/StoryPanel';
import { CharacterPortrait } from '../ui/CharacterPortrait';
import { NarrativeText } from '../ui/NarrativeText';
import { Button } from '../shared/Button';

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
          <h2 className="text-primary-container text-xl font-headline font-bold mb-6 text-center pb-2 bg-surface-container-low px-4">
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
              <Button
                onClick={onContinue}
                variant="primary"
              >
                Continue
              </Button>
            </div>
          </div>
        </div>
      </StoryPanel>
    </div>
  );
};

export default StoryScreen;