import React from 'react';
import { GameProvider, useGame } from './contexts/GameContext';
import { LandingScreen } from './components/screens/LandingScreen';
import { EpisodeIntroScreen } from './components/screens/EpisodeIntroScreen';
import { BriefingScreen } from './components/screens/BriefingScreen';
import { LevelCompleteScreen } from './components/screens/LevelCompleteScreen';
import { EpisodeCompleteScreen } from './components/screens/EpisodeCompleteScreen';
import { GameOverScreen } from './components/screens/GameOverScreen';
import type { PlayingScreen } from './components/screens/PlayingScreen';
import { TerminalLayout } from './components/layout/TerminalLayout';
import { Button } from './components/shared/Button';

type EditorLoad =
  | { kind: 'loading' }
  | { kind: 'ready'; Screen: typeof PlayingScreen }
  | { kind: 'error' };

const AppContent: React.FC = () => {
  const { gameState, currentLevel } = useGame();
  const startedAt = React.useRef<number | null>(null);
  const [editor, setEditor] = React.useState<EditorLoad>({ kind: 'loading' });
  const campaignStarted = gameState.status !== 'LANDING';

  React.useEffect(() => {
    if (!campaignStarted) return;
    let active = true;
    import('./components/screens/PlayingScreen').then(
      ({ PlayingScreen }) => { if (active) setEditor({ kind: 'ready', Screen: PlayingScreen }); },
      () => { if (active) setEditor({ kind: 'error' }); },
    );
    return () => { active = false; };
  }, [campaignStarted]);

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
    PLAYING: editor.kind === 'ready' ? <editor.Screen /> : (
      <TerminalLayout>
        <div className="my-auto w-full max-w-2xl shrink-0 space-y-4 text-center">
          <h1 tabIndex={-1} className="font-headline text-2xl text-primary-container">
            {editor.kind === 'error' ? 'Vim editor unavailable' : 'Loading Vim editor…'}
          </h1>
          {editor.kind === 'error' && (
            <Button autoFocus onClick={() => window.location.reload()}>Reload game</Button>
          )}
        </div>
      </TerminalLayout>
    ),
    ...levelScreens,
  };
  return screens[gameState.status] ?? screens.PLAYING;
};

const App: React.FC = () => {
  return (
    <GameProvider>
      <AppContent />
    </GameProvider>
  );
};

export default App;