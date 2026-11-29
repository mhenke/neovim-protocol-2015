import React from 'react';
import { useGame } from '../../contexts/GameContext';
import { narrativeService } from '../../services/narrativeService';
import { ChapterComplete } from '../narrative/ChapterComplete';
import { GameComplete } from '../narrative/GameComplete';

export const ChapterCompleteScreen: React.FC = () => {
  const { currentMission, loadMission, setGameState } = useGame();

  const chapter = currentMission?.config.chapter ?? 1;

  if (chapter === 3) {
    return (
      <GameComplete
        onReplay={() => {
          loadMission(0);
        }}
        onMainMenu={() => {
          setGameState(prev => ({ ...prev, status: 'LANDING' }));
        }}
      />
    );
  }

  const chapterCompleteContent = narrativeService.chapterComplete(chapter);

  const chapterCompleteData = {
    number: chapter,
    summary: chapterCompleteContent.summary,
    nextChapterTitle: chapterCompleteContent.nextChapterTitle
  };

  return (
    <ChapterComplete
      chapter={chapterCompleteData}
      character={chapterCompleteContent.character}
      onNext={() => {
        if (currentMission) {
          loadMission(currentMission.config.id);
        }
      }}
    />
  );
};
