import React from 'react';
import { TerminalLayout } from '../layout/TerminalLayout';
import { GlitchText } from '../shared/GlitchText';
import { Button } from '../shared/Button';
import { StoryPanel } from '../ui/StoryPanel';

interface LevelCompleteProps {
  level: {
    number: number;
    title: string;
    skills: string[];
  };
  loreReveal: string;
  stats: {
    time: number;
    keystrokes: number;
  };
  onNext: () => void;
  onReplay?: () => void;
}

export const LevelComplete: React.FC<LevelCompleteProps> = ({ 
  level,
  stats,
  loreReveal,
  onNext,
  onReplay
}) => {

  return (
    <TerminalLayout showHeader={false}>
      <div className="flex flex-col items-center justify-center h-full p-4">
        <StoryPanel className="max-w-2xl w-full">
          <div className="text-center mb-6">
            <GlitchText 
              text={`LEVEL ${level.number} COMPLETE`} 
              className="text-2xl md:text-3xl mb-2 font-headline font-black" 
              color="green" 
            />
            <div className="h-1 w-24 bg-primary-container mx-auto my-4"></div>
          </div>
          
          <div className="mb-8">
            <h3 className="text-primary-container text-xl font-headline font-bold mb-4 text-center">MISSION STATUS</h3>
            <div className="bg-surface-container-high/60 rounded-none p-4 mb-6 backdrop-blur">
              <p className="text-on-surface text-lg font-body text-center">
                "{level.title}" successfully completed
              </p>
            </div>
            
            <div className="bg-surface-container-high/60 p-4 mb-6 text-on-surface" aria-label="Recovered transmission">
              {loreReveal}
            </div>

            <h3 className="text-primary-container text-xl font-headline font-bold mb-4 text-center">PERFORMANCE METRICS</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="bg-surface-container-high/60 rounded-none p-4 text-center backdrop-blur">
                <div className="text-2xl font-bold text-primary-container">{stats.time}s</div>
                <div className="text-on-surface-variant">TIME</div>
              </div>
              <div className="bg-surface-container-high/60 rounded-none p-4 text-center backdrop-blur">
                <div className="text-2xl font-bold text-primary-container">{stats.keystrokes}</div>
                <div className="text-on-surface-variant">KEYSTROKES</div>
              </div>
            </div>
            
            <h3 className="text-primary-container text-xl font-headline font-bold mb-4 text-center">SKILLS MASTERED</h3>
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {level.skills.map((skill, index) => (
                <span 
                  key={index} 
                  className="px-3 py-1 bg-primary-container/20 rounded-none text-primary-container text-sm font-label"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button 
              autoFocus
              onClick={onNext}
              className="px-6 py-2 font-headline font-bold"
            >
              NEXT MISSION
            </Button>
            {onReplay && (
              <Button 
                onClick={onReplay}
                className="px-6 py-2 border border-secondary text-secondary hover:bg-secondary-container hover:text-on-secondary font-headline font-bold"
              >
                REPLAY LEVEL
              </Button>
            )}
          </div>
        </StoryPanel>
      </div>
    </TerminalLayout>
  );
};
