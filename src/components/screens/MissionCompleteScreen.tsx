import React from 'react';
import { useGame } from '../../contexts/GameContext';
import { Mission } from '../../types';
import { MissionComplete } from '../narrative/MissionComplete';

interface MissionCompleteScreenProps {
  mission: Mission;
  startedAt: number | null;
}

export const MissionCompleteScreen: React.FC<MissionCompleteScreenProps> = ({ mission, startedAt }) => {
  const { gameState, caseFile, loadMission, setGameState } = useGame();

  return (
    <MissionComplete
      mission={{
        number: mission.config.id,
        title: mission.config.filename,
        observed: mission.observed,
        reviewKeys: mission.config.newKeys
      }}
      loreReveal={mission.loreReveal}
      caseFile={caseFile}
      stats={{
        time: startedAt ? Math.floor((Date.now() - startedAt) / 1000) : 0,
        keystrokes: gameState.keystrokeCount
      }}
      onReplay={() => { loadMission(gameState.currentMissionIndex); }}
      onNext={() => {
        if (mission.config.id % 5 === 0) {
          setGameState(prev => ({ ...prev, status: 'CHAPTER_COMPLETE' }));
        } else {
          loadMission(gameState.currentMissionIndex + 1);
        }
      }}
    />
  );
};
