import React from 'react';
import { useGame } from '../../contexts/GameContext';
import { GameIntro } from '../narrative/GameIntro';

export const LandingScreen: React.FC = () => {
  const { loadMission } = useGame();

  return (
    <GameIntro
      onStart={() => loadMission(0)}
    />
  );
};
