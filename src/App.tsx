import React from 'react';
import { GameProvider, useGame } from './contexts/GameContext';
import { LandingScreen } from './components/screens/LandingScreen';
import { EpisodeIntroScreen } from './components/screens/EpisodeIntroScreen';
import { BriefingScreen } from './components/screens/BriefingScreen';
import { LevelCompleteScreen } from './components/screens/LevelCompleteScreen';
import { EpisodeCompleteScreen } from './components/screens/EpisodeCompleteScreen';
import { GameOverScreen } from './components/screens/GameOverScreen';
import { PlayingScreen } from './components/screens/PlayingScreen';

const AppContent: React.FC = () => {
  const { gameState, currentLevel } = useGame();
  const startedAt = React.useRef<number | null>(null);

  React.useEffect(() => {
    if (gameState.status === 'PLAYING') startedAt.current = Date.now();
  }, [gameState.status, currentLevel?.id]);

  const levelScreens: Partial<Record<typeof gameState.status, React.ReactNode>> = currentLevel ? {
    EPISODE_INTRO: <EpisodeIntroScreen level={currentLevel} />,
    BRIEFING: <BriefingScreen level={currentLevel} />,
    SUCCESS: <LevelCompleteScreen level={currentLevel} startedAt={startedAt.current} />,
  } : {};
  const screens: Partial<Record<typeof gameState.status, React.ReactNode>> = {
    LANDING: <LandingScreen />,
    GAMEOVER: <GameOverScreen />,
    EPISODE_COMPLETE: <EpisodeCompleteScreen />,
    PLAYING: <PlayingScreen />,
    ...levelScreens,
  };
  return screens[gameState.status] ?? <PlayingScreen />;
};

const App: React.FC = () => {
  return (
    <GameProvider>
      <AppContent />
    </GameProvider>
  );
};

export default App;