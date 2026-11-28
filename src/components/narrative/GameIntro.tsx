import React from 'react';
import { TerminalLayout } from '../layout/TerminalLayout';
import { GlitchText } from '../shared/GlitchText';
import { Button } from '../shared/Button';
import { narrativeService } from '../../services/narrativeService';

interface GameIntroProps {
  onStart: () => void;
}

export const GameIntro: React.FC<GameIntroProps> = ({ onStart }) => {
  const content = narrativeService.gameIntro;
  const [premise, controls] = content.instructions.split('\n');
  
  return (
    <TerminalLayout>
        <div className="my-auto w-full max-w-3xl shrink-0 text-center">
          <div className="mb-4 sm:mb-8">
            <GlitchText 
              as="h1"
              text={content.title} 
              className="text-3xl sm:text-4xl md:text-5xl mb-4 font-headline font-black text-glow-primary"
              color="green" 
            />
            <div className="h-1 w-32 bg-primary-container mx-auto my-2 sm:my-4"></div>
            <GlitchText 
              text={content.subtitle} 
              className="text-xl md:text-2xl font-headline" 
              color="blue" 
            />
          </div>
          
          <div className="mb-4 border border-outline bg-surface-container-low p-4 sm:mb-8 sm:p-6">
            <div className="text-left space-y-2 sm:space-y-4 font-body text-on-surface-variant">
              {content.description.split('\n').map((line, index) => (
                <p key={index} className="text-base sm:text-lg text-pretty">
                  {line}
                </p>
              ))}
            </div>
          </div>
          
          <div className="mb-4 sm:mb-8">
            <p className="text-on-surface-variant mb-2 font-body">
              {premise}
            </p>
            <p className="text-on-surface-variant text-sm font-body">
              {controls}
            </p>
          </div>
          
          <div className="flex justify-center">
            <Button 
              autoFocus
              onClick={onStart}
              className="px-8 py-3 text-xl font-headline font-black"
            >
              INITIATE BREACH PROTOCOL
            </Button>
          </div>
        </div>
    </TerminalLayout>
  );
};
