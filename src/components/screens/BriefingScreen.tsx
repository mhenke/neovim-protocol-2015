import React from 'react';
import { useGame } from '../../contexts/GameContext';
import { Mission } from '../../types';
import { MissionIntro } from '../narrative/MissionIntro';

interface BriefingScreenProps {
  mission: Mission;
}

export const BriefingScreen: React.FC<BriefingScreenProps> = ({ mission }) => {
  const { setGameState } = useGame();

  const missionData = {
    number: mission.config.id,
    title: mission.config.filename,
    chapter: mission.config.chapterTitle,
    objective: mission.config.objective,
    briefing: mission.briefing,
  };

  return (
    <MissionIntro
      mission={missionData}
      timeLimit={mission.config.timeLimit}
      onStart={untimed => {
        setGameState(prev => ({ ...prev, status: 'PLAYING', timeLeft: untimed ? null : prev.timeLeft }));
      }}
    />
  );
};
