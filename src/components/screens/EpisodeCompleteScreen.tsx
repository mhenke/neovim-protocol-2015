import React from 'react';
import { useGame } from '../../contexts/GameContext';
import { narrativeService } from '../../services/narrativeService';
import { EpisodeComplete } from '../narrative/EpisodeComplete';
import { GameComplete } from '../narrative/GameComplete';

export const EpisodeCompleteScreen: React.FC = () => {
  const { currentLevel, loadLevel, setGameState } = useGame();

  const episode = currentLevel?.config.episode ?? 1;

  if (episode === 3) {
    return (
      <GameComplete
        onReplay={() => {
          loadLevel(0);
        }}
        onMainMenu={() => {
          setGameState(prev => ({ ...prev, status: 'LANDING' }));
        }}
      />
    );
  }

  const episodeCompleteContent = narrativeService.episodeComplete(episode);

  const episodeCompleteData = {
    number: episode,
    title: episodeCompleteContent.title,
    summary: episodeCompleteContent.summary,
    nextEpisodeTitle: episodeCompleteContent.nextEpisodeTitle
  };

  return (
    <EpisodeComplete
      episode={episodeCompleteData}
      character={episodeCompleteContent.character ? {
        name: episodeCompleteContent.character.name,
        message: episodeCompleteContent.character.message,
        image: undefined // We don't have character images yet
      } : undefined}
      onNext={() => {
        if (currentLevel) {
          loadLevel(currentLevel.config.id);
        }
      }}
    />
  );
};
