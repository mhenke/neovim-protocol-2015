import React from 'react';
import { useGame } from '../../contexts/GameContext';
import { TerminalLayout } from '../layout/TerminalLayout';
import { GlitchText } from '../ui/GlitchText';
import { Button } from '../ui/Button';

export const GameOverScreen: React.FC = () => {
  const { gameState, loadMission } = useGame();
  const timedOut = gameState.timeLeft === 0;

  return (
    <TerminalLayout>
      <div className="my-auto flex w-full max-w-2xl shrink-0 flex-col items-center gap-6 text-center">
        <GlitchText as="h1" text={typeof gameState.message === 'string' ? gameState.message : ((gameState.message as { classification?: string }).classification || 'MISSION FAILED')} color="red" className="text-2xl" />
        {timedOut && (
          <p id="timeout-recovery" className="text-on-surface-variant">
            Time ran out. Either option starts the mission from the beginning.
          </p>
        )}
        <div className="flex flex-wrap justify-center gap-3">
          <Button autoFocus aria-describedby={timedOut ? 'timeout-recovery' : undefined} onClick={() => loadMission(gameState.currentMissionIndex)}>
            Retry mission
          </Button>
          {timedOut && (
            <Button variant="secondary" aria-describedby="timeout-recovery" onClick={() => loadMission(gameState.currentMissionIndex, true)}>
              Play without a timer
            </Button>
          )}
        </div>
      </div>
    </TerminalLayout>
  );
};
