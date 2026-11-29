import React from 'react';
import { useGame } from '../../contexts/GameContext';
import { SwitchboardScreen } from './SwitchboardScreen';

export const LandingScreen: React.FC = () => {
  const { loadMission } = useGame();

  return (
    <SwitchboardScreen
      onStart={() => loadMission(0)}
    />
  );
};
