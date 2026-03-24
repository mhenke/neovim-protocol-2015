import React from 'react';
import { TerminalLayout } from '../layout/TerminalLayout';
import { GlitchText } from '../shared/GlitchText';
import { Button } from '../shared/Button';
import { StoryPanel } from '../ui/StoryPanel';
import { narrativeService } from '../../services/narrativeService';
import { LevelConfig } from '../../types';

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
  // Create a LevelConfig object to pass to the narrative service
  const levelConfig: LevelConfig = {
    id: level.number,
    episode: Math.ceil(level.number / 5), // Roughly map level to episode
    episodeTitle: level.title,
    filename: `level_${level.number}.txt`,
    objective: level.objective,
    newKeys: level.skills,
    mechanics: []
  };
  
  // Get content from narrative service
  const content = narrativeService.levelIntro(levelConfig);

  return (
    <TerminalLayout showHeader={false}>
      <div className="flex flex-col items-center justify-center h-full p-4">
        <StoryPanel className="max-w-2xl w-full">
          <div className="text-center mb-6">
            <GlitchText 
              text={`LEVEL ${level.number}: ${content.title}`} 
              className="text-2xl md:text-3xl mb-2" 
              color="green" 
            />
            <div className="h-1 w-24 bg-green-500 mx-auto my-4"></div>
          </div>
          
          <div className="mb-8">
            <h3 className="text-green-400 text-xl font-bold mb-4 text-center">MISSION OBJECTIVE</h3>
            <div className="bg-gray-800 bg-opacity-50 border border-green-500 rounded-lg p-4 mb-6">
              <p className="text-gray-200 text-lg font-mono">{content.objective}</p>
            </div>
            
            <h3 className="text-green-400 text-xl font-bold mb-4 text-center">SKILLS TO MASTER</h3>
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {content.skills.map((skill, index) => (
                <span 
                  key={index} 
                  className="px-3 py-1 bg-green-900 bg-opacity-30 border border-green-500 rounded-full text-green-400 text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
          
          <div className="text-center">
            <Button 
              onClick={onStart}
              className="px-6 py-2"
            >
              ENGAGE PROTOCOL
            </Button>
          </div>
        </StoryPanel>
      </div>
    </TerminalLayout>
  );
};

export default LevelIntro;