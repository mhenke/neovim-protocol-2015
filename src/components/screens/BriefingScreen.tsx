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
    chapter: level.config.episodeTitle,
    objective: level.config.objective,
    briefing: level.briefing,
    skills: level.hints
  };

  return (
    <LevelIntro
      level={levelData}
      timeLimit={level.config.timeLimit}
      onStart={untimed => {
        setGameState(prev => ({ ...prev, status: 'PLAYING', timeLeft: untimed ? null : prev.timeLeft }));
      }}
    />
  );
};
