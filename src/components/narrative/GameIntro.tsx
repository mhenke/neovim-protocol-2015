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
  
  return (
    <TerminalLayout showHeader={false}>
      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
        <div className="max-w-3xl">
          <div className="mb-8">
            <GlitchText 
              text={content.title} 
              className="text-4xl md:text-5xl mb-4 font-headline font-black text-glow-primary" 
              color="green" 
            />
            <div className="h-1 w-32 bg-primary-container mx-auto my-4"></div>
            <GlitchText 
              text={content.subtitle} 
              className="text-xl md:text-2xl font-headline" 
              color="blue" 
            />
          </div>
          
          <div className="border border-outline rounded-none p-6 mb-8 bg-surface-container-high/60 backdrop-blur">
            <div className="text-left space-y-4 font-body text-on-surface-variant">
              {content.description.split('\n').map((line, index) => (
                <p key={index} className="text-lg">
                  {line}
                </p>
              ))}
            </div>
          </div>
          
          <div className="mb-8">
            <p className="text-on-surface-variant mb-2 font-body">
              {content.instructions.split('\n')[0]}
            </p>
            <p className="text-outline-variant text-sm font-body">
              {content.instructions.split('\n')[1]}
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
