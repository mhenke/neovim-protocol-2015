import React from 'react';
import { TerminalLayout } from '../layout/TerminalLayout';
import { GlitchText } from '../shared/GlitchText';
import { Button } from '../shared/Button';
import { StoryPanel } from '../ui/StoryPanel';
import { narrativeService } from '../../services/narrativeService';
import { LevelConfig } from '../../types';

interface LevelCompleteProps {
  level: {
    number: number;
    title: string;
    skills: string[];
  };
  stats: {
    time: number;
    keystrokes: number;
    efficiency: number;
  };
  onNext: () => void;
  onReplay?: () => void;
}

export const LevelComplete: React.FC<LevelCompleteProps> = ({ 
  level,
  stats,
  onNext,
  onReplay
}) => {
  // Create a LevelConfig object to pass to the narrative service
  const levelConfig: LevelConfig = {
    id: level.number,
    episode: Math.ceil(level.number / 5), // Roughly map level to episode
    episodeTitle: level.title,
    filename: `level_${level.number}.txt`,
    objective: "",
    newKeys: level.skills,
    mechanics: []
  };
  
  // Get content from narrative service
  const content = narrativeService.levelComplete(levelConfig, stats);

  return (
    <TerminalLayout showHeader={false}>
      <div className="flex flex-col items-center justify-center h-full p-4">
        <StoryPanel className="max-w-2xl w-full">
          <div className="text-center mb-6">
            <GlitchText 
              text={`LEVEL ${level.number} COMPLETE`} 
              className="text-2xl md:text-3xl mb-2" 
              color="green" 
            />
            <div className="h-1 w-24 bg-green-500 mx-auto my-4"></div>
          </div>
          
          <div className="mb-8">
            <h3 className="text-green-400 text-xl font-bold mb-4 text-center">MISSION STATUS</h3>
            <div className="bg-gray-800 bg-opacity-50 border border-green-500 rounded-lg p-4 mb-6">
              <p className="text-gray-200 text-lg font-mono text-center">
                "{content.title}" successfully completed
              </p>
            </div>
            
            <h3 className="text-green-400 text-xl font-bold mb-4 text-center">PERFORMANCE METRICS</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-gray-800 bg-opacity-50 border border-green-500 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-green-400">{stats.time}s</div>
                <div className="text-gray-400">TIME</div>
              </div>
              <div className="bg-gray-800 bg-opacity-50 border border-green-500 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-green-400">{stats.keystrokes}</div>
                <div className="text-gray-400">KEYSTROKES</div>
              </div>
              <div className="bg-gray-800 bg-opacity-50 border border-green-500 rounded-lg p-4 text-center">
                <div className={`text-2xl font-bold ${content.efficiencyColor}`}>{content.efficiencyRating}</div>
                <div className="text-gray-400">EFFICIENCY</div>
              </div>
            </div>
            
            <h3 className="text-green-400 text-xl font-bold mb-4 text-center">SKILLS MASTERED</h3>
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
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button 
              onClick={onNext}
              className="px-6 py-2"
            >
              NEXT MISSION
            </Button>
            {onReplay && (
              <Button 
                onClick={onReplay}
                className="px-6 py-2 border border-blue-500 text-blue-400 hover:bg-blue-700 focus:ring-blue-500"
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

export default LevelComplete;