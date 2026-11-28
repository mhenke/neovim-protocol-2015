import React from 'react';
import { useGame } from '../../contexts/GameContext';
import { TerminalLayout } from '../layout/TerminalLayout';
import { GlitchText } from '../shared/GlitchText';
import { Button } from '../shared/Button';

export const GameOverScreen: React.FC = () => {
  const { gameState, loadLevel } = useGame();

  return (
    <TerminalLayout showHeader={false}>
      <main className="flex flex-1 flex-col items-center justify-center gap-6 p-8 text-center">
        <GlitchText text={gameState.message || 'MISSION FAILED'} color="red" className="text-2xl" />
        <Button autoFocus onClick={() => { loadLevel(gameState.currentLevelIndex); }}>
          RETRY LEVEL
        </Button>
      </main>
    </TerminalLayout>
  );
};
