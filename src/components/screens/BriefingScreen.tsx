import React from 'react';
import { useGame } from '../../contexts/GameContext';
import { Level } from '../../types';
import { LevelIntro } from '../narrative/LevelIntro';

interface BriefingScreenProps {
  level: Level;
}

export const BriefingScreen: React.FC<BriefingScreenProps> = ({ level }) => {
  const { setGameState } = useGame();

  const levelData = {
    number: level.config.id,
    title: level.config.filename,
    objective: level.briefing,
    skills: level.hints
  };

  return (
    <LevelIntro
      level={levelData}
      onStart={() => {
        setGameState(prev => ({ ...prev, status: 'PLAYING' }));
      }}
    />
  );
};
