import React from 'react';
import { TerminalLayout } from '../layout/TerminalLayout';
import { GlitchText } from '../ui/GlitchText';
import { Button } from '../ui/Button';
import { StoryPanel } from '../ui/StoryPanel';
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
  const [revealed, setRevealed] = React.useState(false);
  const [confirmReplay, setConfirmReplay] = React.useState(false);
  
  return (
    <TerminalLayout>
        <StoryPanel className="my-auto w-full max-w-3xl shrink-0">
          <div className="text-center mb-6">
            <GlitchText 
              as="h1"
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
            <div className="mb-8 bg-surface-container-low p-4 sm:p-6">
              <h2 className="text-primary-container text-xl font-headline font-bold mb-4 text-center">FINAL TRANSMISSION</h2>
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
                <div className="bg-surface-container-low p-4">
                  <div className="text-tertiary-container font-headline font-bold mb-2">ECHO:</div>
                  <NarrativeText 
                    text={content.characterMessage}
                    reveal={revealed}
                    className="text-on-surface font-body"
                  />
                </div>
              </div>
            </div>
          </div>
          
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
              variant="secondary"
              aria-describedby={confirmReplay ? 'replay-warning' : undefined}
              onClick={() => confirmReplay ? onReplay() : setConfirmReplay(true)}
              className="px-6 py-2 font-headline font-bold"
            >
              {confirmReplay ? 'CONFIRM REPLAY FROM MISSION 1' : 'REPLAY CAMPAIGN'}
            </Button>
            {confirmReplay && (
              <p id="replay-warning" role="alert" className="w-full text-center text-sm text-error">
                This restarts at Mission 1. Filed case evidence stays. Press again to confirm.
              </p>
            )}
            <Button 
              onClick={onMainMenu}
              className="px-6 py-2 font-headline font-bold"
            >
              MAIN MENU
            </Button>
          </div>
        </StoryPanel>
    </TerminalLayout>
  );
};
