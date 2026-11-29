import React from 'react';
import { useGame } from '../../contexts/GameContext';
import { GameIntro } from '../narrative/GameIntro';

export const LandingScreen: React.FC = () => {
  const { loadLevel } = useGame();

  return (
    <GameIntro
      onStart={() => loadLevel(0, true)}
    />
  );
};
