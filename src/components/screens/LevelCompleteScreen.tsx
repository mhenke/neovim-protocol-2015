import React from 'react';
import { useGame } from '../../contexts/GameContext';
import { Level } from '../../types';
import { LevelComplete } from '../narrative/LevelComplete';

interface LevelCompleteScreenProps {
  level: Level;
  startedAt: number | null;
}

export const LevelCompleteScreen: React.FC<LevelCompleteScreenProps> = ({ level, startedAt }) => {
  const { gameState, loadLevel, setGameState } = useGame();

  return (
    <LevelComplete
      level={{
        number: level.config.id,
        title: level.config.filename,
        observed: level.observed,
        reviewKeys: level.config.newKeys
      }}
      loreReveal={level.loreReveal}
      stats={{
        time: startedAt ? Math.floor((Date.now() - startedAt) / 1000) : 0,
        keystrokes: gameState.keystrokeCount
      }}
      onReplay={() => { loadLevel(gameState.currentLevelIndex); }}
      onNext={() => {
        if (level.config.id % 5 === 0) {
          setGameState(prev => ({ ...prev, status: 'CHAPTER_COMPLETE' }));
        } else {
          loadLevel(gameState.currentLevelIndex + 1);
        }
      }}
    />
  );
};
