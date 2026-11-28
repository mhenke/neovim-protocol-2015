import React from 'react';
import { TerminalLayout } from '../layout/TerminalLayout';
import { GlitchText } from '../shared/GlitchText';
import { Button } from '../shared/Button';
import { StoryPanel } from '../ui/StoryPanel';
import { CharacterPortrait } from '../ui/CharacterPortrait';
import { NarrativeText } from '../ui/NarrativeText';
import { narrativeService } from '../../services/narrativeService';

interface GameCompleteProps {
  onReplay: () => void;
  onMainMenu: () => void;
}

export const GameComplete: React.FC<GameCompleteProps> = ({ 
  onReplay,
  onMainMenu
}) => {
  const content = narrativeService.gameComplete;
  
  return (
    <TerminalLayout showHeader={false}>
      <div className="flex flex-col items-center justify-center h-full p-4">
        <StoryPanel className="max-w-3xl w-full">
          <div className="text-center mb-6">
            <GlitchText 
              text={content.title} 
              className="text-3xl md:text-4xl mb-2 font-headline font-black text-glow-primary" 
              color="green" 
            />
            <div className="h-1 w-32 bg-primary-container mx-auto my-4"></div>
            <GlitchText 
              text="NEOVIM PROTOCOL: 2015" 
              className="text-xl md:text-2xl font-headline font-black" 
              color="blue" 
            />
          </div>
          
          <div className="mb-8">
            <div className="bg-surface-container-high/60 rounded-none p-6 mb-8 backdrop-blur">
              <h3 className="text-primary-container text-xl font-headline font-bold mb-4 text-center">FINAL TRANSMISSION</h3>
              <div className="text-on-surface text-lg font-body">
                {content.message.split('\n').map((line, index) => (
                  <p key={index} className={index > 0 ? "mb-4" : ""}>
                    {line}
                  </p>
                ))}
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row gap-6 mb-8">
              <div className="flex-1">
                <div className="bg-surface-container-high/60 rounded-none p-4 backdrop-blur">
                  <div className="text-primary-container font-headline font-bold mb-2">ECHO:</div>
                  <NarrativeText 
                    text={content.characterMessage}
                    className="text-on-surface font-body"
                  />
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="bg-surface-container-high/60 rounded-none p-4 text-center backdrop-blur">
                <div className="text-2xl font-bold text-secondary-container">{content.stats.levels}</div>
                <div className="text-on-surface-variant">LEVELS MASTERED</div>
              </div>
              <div className="bg-surface-container-high/60 rounded-none p-4 text-center backdrop-blur">
                <div className="text-2xl font-bold text-tertiary-container">{content.stats.skills}</div>
                <div className="text-on-surface-variant">VIM SKILLS LEARNED</div>
              </div>
              <div className="bg-surface-container-high/60 rounded-none p-4 text-center backdrop-blur">
                <div className="text-2xl font-bold text-primary-container">{content.stats.success}</div>
                <div className="text-on-surface-variant">MISSION SUCCESS</div>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button 
              autoFocus
              onClick={onReplay}
              className="px-6 py-2 border border-secondary text-secondary hover:bg-secondary-container hover:text-on-secondary font-headline font-bold"
            >
              REPLAY CAMPAIGN
            </Button>
            <Button 
              onClick={onMainMenu}
              className="px-6 py-2 font-headline font-bold"
            >
              MAIN MENU
            </Button>
          </div>
        </StoryPanel>
      </div>
    </TerminalLayout>
  );
};
