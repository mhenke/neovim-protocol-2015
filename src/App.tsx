import React from 'react';
import { GameProvider, useGame } from './contexts/GameContext';
import { LandingScreen } from './components/screens/LandingScreen';
import { BriefingScreen } from './components/screens/BriefingScreen';
import { MissionCompleteScreen } from './components/screens/MissionCompleteScreen';
import { ChapterCompleteScreen } from './components/screens/ChapterCompleteScreen';
import { GameOverScreen } from './components/screens/GameOverScreen';
import type { PlayingScreen } from './components/screens/PlayingScreen';
import { TerminalLayout } from './components/layout/TerminalLayout';
import { Button } from './components/ui/Button';

type EditorLoad =
  | { kind: 'loading' }
  | { kind: 'ready'; Screen: typeof PlayingScreen }
  | { kind: 'error' };

const AppContent: React.FC = () => {
  const { gameState, currentMission } = useGame();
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
  }, [gameState.status, currentMission?.id]);

  const missionScreens: Partial<Record<typeof gameState.status, React.ReactNode>> = currentMission ? {
    BRIEFING: <BriefingScreen mission={currentMission} />,
    SUCCESS: <MissionCompleteScreen mission={currentMission} startedAt={startedAt.current} />,
  } : {};
  const screens: Partial<Record<typeof gameState.status, React.ReactNode>> = {
    LANDING: <LandingScreen />,
    GAMEOVER: <GameOverScreen />,
    CHAPTER_COMPLETE: <ChapterCompleteScreen />,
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
    ...missionScreens,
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