import React from 'react';
import { useGame } from '../../contexts/GameContext';
import { TerminalLayout } from '../layout/TerminalLayout';
import { GlitchText } from '../shared/GlitchText';
import { Button } from '../shared/Button';

export const GameOverScreen: React.FC = () => {
  const { gameState, loadLevel } = useGame();

  return (
    <TerminalLayout>
      <div className="my-auto flex w-full max-w-2xl shrink-0 flex-col items-center gap-6 text-center">
        <GlitchText as="h1" text={gameState.message || 'MISSION FAILED'} color="red" className="text-2xl" />
        <Button autoFocus onClick={() => { loadLevel(gameState.currentLevelIndex); }}>
          RETRY LEVEL
        </Button>
      </div>
    </TerminalLayout>
  );
};
