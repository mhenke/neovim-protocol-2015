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
    <TerminalLayout showHeader={false}>
      <div className="flex h-full min-w-0 flex-col items-center overflow-y-auto p-4 text-center sm:p-8">
        <div className="my-auto w-full max-w-3xl">
          <div className="mb-4 sm:mb-8">
            <GlitchText 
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
          
          <div className="border border-outline rounded-none p-4 sm:p-6 mb-4 sm:mb-8 bg-surface-container-high/60 backdrop-blur">
            <div className="text-left space-y-2 sm:space-y-4 font-body text-on-surface-variant">
              {content.description.split('\n').map((line, index) => (
                <p key={index} className="text-base sm:text-lg">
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
      </div>
    </TerminalLayout>
  );
};
