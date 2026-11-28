import React from 'react';
import { useGame } from '../../contexts/GameContext';
import { Level } from '../../types';
import { narrativeService } from '../../services/narrativeService';
import { EpisodeIntro } from '../narrative/EpisodeIntro';

interface EpisodeIntroScreenProps {
  level: Level;
}

export const EpisodeIntroScreen: React.FC<EpisodeIntroScreenProps> = ({ level }) => {
  const { setGameState } = useGame();
  const episodeContent = narrativeService.episodeIntro(level.config.episode);

  const episodeData = {
    number: level.config.episode,
    title: episodeContent.title,
    description: episodeContent.description,
    color: level.config.episode === 1 ? 'blue' as const :
      level.config.episode === 2 ? 'purple' as const : 'yellow' as const
  };

  return (
    <EpisodeIntro
      episode={episodeData}
      character={episodeContent.character ? {
        name: episodeContent.character.name,
        image: undefined // We don't have character images yet
      } : undefined}
      onStart={() => {
        setGameState(prev => ({ ...prev, status: 'BRIEFING' }));
      }}
    />
  );
};
