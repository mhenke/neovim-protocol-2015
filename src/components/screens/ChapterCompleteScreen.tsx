import React from 'react';
import { useGame } from '../../contexts/GameContext';
import { CURRICULUM } from '../../data/constants';
import { narrativeService } from '../../services/narrativeService';
import { ChapterComplete } from '../narrative/ChapterComplete';
import { GameComplete } from '../narrative/GameComplete';

export const ChapterCompleteScreen: React.FC = () => {
  const { currentMission, loadMission, setGameState, caseFile } = useGame();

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

  // Collect demonstrated skills from all missions in this chapter
  const chapterMissions = CURRICULUM.filter(m => m.chapter === chapter);
  const demonstratedSkills = chapterMissions.flatMap(m => m.newKeys);

  return (
    <ChapterComplete
      chapter={chapterCompleteData}
      character={chapterCompleteContent.character}
      caseFile={caseFile}
      demonstratedSkills={demonstratedSkills}
      onNext={() => {
        if (currentMission) {
          loadMission(currentMission.config.id);
        }
      }}
    />
  );
};
