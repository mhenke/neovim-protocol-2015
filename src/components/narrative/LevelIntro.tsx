import React from 'react';
import { TerminalLayout } from '../layout/TerminalLayout';
import { GlitchText } from '../shared/GlitchText';
import { Button } from '../shared/Button';
import { StoryPanel } from '../ui/StoryPanel';

interface LevelIntroProps {
  level: {
    number: number;
    title: string;
    objective: string;
    skills: string[];
  };
  onStart: () => void;
}

export const LevelIntro: React.FC<LevelIntroProps> = ({ 
  level,
  onStart 
}) => {

  return (
    <TerminalLayout showHeader={false}>
      <div className="flex flex-col items-center justify-center h-full p-4">
        <StoryPanel className="max-w-2xl w-full">
          <div className="text-center mb-6">
            <GlitchText 
              text={`LEVEL ${level.number}: ${level.title}`}
              className="text-2xl md:text-3xl mb-2 font-headline font-black" 
              color="green" 
            />
            <div className="h-1 w-24 bg-primary-container mx-auto my-4"></div>
          </div>
          
          <div className="mb-8">
            <h3 className="text-primary-container text-xl font-headline font-bold mb-4 text-center">MISSION OBJECTIVE</h3>
            <div className="bg-surface-container-high/60 border border-primary-container rounded-none p-4 mb-6 backdrop-blur">
              <p className="text-on-surface text-lg font-body">{level.objective}</p>
            </div>
            
            <h3 className="text-primary-container text-xl font-headline font-bold mb-4 text-center">SKILLS TO MASTER</h3>
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {level.skills.map((skill, index) => (
                <span 
                  key={index} 
                  className="px-3 py-1 bg-primary-container/20 border border-primary-container rounded-none text-primary-container text-sm font-label"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
          
          <div className="text-center">
            <Button 
              autoFocus
              onClick={onStart}
              className="px-6 py-2 font-headline font-bold"
            >
              ENGAGE PROTOCOL
            </Button>
          </div>
        </StoryPanel>
      </div>
    </TerminalLayout>
  );
};
