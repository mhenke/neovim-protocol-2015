import React, { useState } from 'react';
import { TerminalLayout } from '../layout/TerminalLayout';
import { GlitchText } from '../ui/GlitchText';
import { Button } from '../ui/Button';
import { narrativeService } from '../../services/narrativeService';
import { useGame } from '../../contexts/GameContext';

interface GameIntroProps {
  onStart: () => void;
}

export const GameIntro: React.FC<GameIntroProps> = ({ onStart }) => {
  const { caseFile } = useGame();
  const [hasCalled, setHasCalled] = useState(false);

  const handleStart = () => {
    setHasCalled(true);
    onStart();
  };

  return (
    <TerminalLayout>
      <div className="game-intro my-auto w-full max-w-3xl shrink-0 text-center">
        <div className="game-intro-header mb-4 sm:mb-8">
          <GlitchText
            as="h1"
            text={hasCalled ? 'Connection Established' : 'Rook'}
            className="game-intro-title text-3xl sm:text-4xl md:text-5xl mb-4 font-headline font-black text-glow-primary"
            color={hasCalled ? 'tertiary-container' : 'green'}
          />
          {hasCalled || (
            <div className="game-intro-rule h-1 w-32 bg-primary-container mx-auto my-2 sm:my-4"></div>
          )}
          <GlitchText
            text={hasCalled ? 'Rook... Echo.' : 'Are you there?'}
            className="text-xl md:text-2xl font-headline"
            color={hasCalled ? 'tertiary-container' : 'blue'}
          />
        </div>

        {hasCalled && (
          <div className="game-intro-card mb-4 border border-outline bg-surface-container-low p-4 sm:mb-8 sm:p-6">
            <div className="game-intro-card-copy text-left space-y-2 sm:space-y-4 font-body text-on-surface-variant">
              <p className="font-medium text-on-surface">
                Connection with Echo established. Recovered evidence now available.
              </p>
              {caseFile && caseFile.length > 0 && (
                <div className="mt-3 space-y-2">
                  <p className="text-xs text-on-surface-variant">Case File Entries:</p>
                  <ul className="list-disc list-inside space-y-1 max-w-xs mx-auto text-sm">
                    {caseFile.map(entry => (
                      <li key={entry.id}>
                        <kbd className="font-mono text-primary-container">{entry.id}</kbd>
                        {entry.description}
                      </li>
                    ))
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}

        {!hasCalled && (
          <div className="game-intro-card mb-4 border border-outline bg-surface-container-low p-4 sm:mb-8 sm:p-6">
            <div className="game-intro-card-copy text-left space-y-2 sm:space-y-4 font-body text-on-surface-variant">
              {narrativeService.gameIntro.description.split('\n').map((line, index) => (
                <p key={index} className="text-base sm:text-lg text-pretty">
                  {line}
                </p>
              ))}
            </div>
          </div>
        )}

        <div className="game-intro-instructions mb-4 sm:mb-8">
          <p className="text-on-surface-variant mb-2 font-body">
            {hasCalled ? 'Communication active. Use the editor to recover evidence.' : narrativeService.gameIntro.instructions}
          </p>
        </div>

        {!hasCalled && (
          <div className="flex justify-center">
            <Button
              autoFocus
              onClick={handleStart}
              className="px-8 py-3 text-xl font-headline font-black"
            >
              Call Echo: "Are you there?"
            </Button>
          </div>
        )}
        {hasCalled && (
          <div className="flex justify-center">
            <Button
              autoFocus
              onClick={() => window.location.reload()}
              className="px-8 py-3 text-xl font-headline font-black"
            >
              Retry Mission
            </Button>
          </div>
        )}
      </div>
    </TerminalLayout>
  );
};
