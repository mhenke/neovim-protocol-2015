import React from 'react';
import { TerminalLayout } from '../layout/TerminalLayout';
import { GlitchText } from '../ui/GlitchText';
import { Button } from '../ui/Button';
import { StoryPanel } from '../ui/StoryPanel';

interface LevelCompleteProps {
  level: {
    number: number;
    title: string;
    reviewKeys: string[];
  };
  loreReveal: string;
  stats: {
    time: number;
    keystrokes: number;
  };
  onNext: () => void;
  onReplay?: () => void;
}

export const LevelComplete: React.FC<LevelCompleteProps> = ({ 
  level,
  stats,
  loreReveal,
  onNext,
  onReplay
}) => {

  return (
    <TerminalLayout>
      <StoryPanel className="my-auto w-full max-w-2xl shrink-0">
        <div className="mb-5 space-y-2">
          <GlitchText
            as="h1"
            text={`LEVEL ${level.number} COMPLETE`}
            className="text-2xl md:text-3xl font-headline font-black"
            color="green"
          />
          <p className="text-on-surface">Objectives verified for <code className="font-mono [overflow-wrap:anywhere]">{level.title}</code>. Mission submitted.</p>
        </div>

        <section aria-label="Recovered transmission" className="mb-5 border border-outline bg-surface-container-low p-3 text-on-surface">
          {loreReveal}
        </section>

        <div className="mb-5 flex flex-col gap-3 sm:flex-row">
          <Button autoFocus onClick={onNext}>Next mission</Button>
          {onReplay && <Button variant="secondary" onClick={onReplay}>Replay level</Button>}
        </div>

        <div className="space-y-2 border-t border-outline pt-4">
          <h2 className="font-headline font-bold text-on-surface">Commands to review</h2>
          <ul className="flex flex-wrap gap-2" aria-label="Commands to review">
            {level.reviewKeys.map(key => (
              <li key={key} className="border border-outline px-2 py-1 text-sm text-primary-container">
                <kbd className="font-mono">{key}</kbd>
              </li>
            ))}
          </ul>
          <dl aria-label="Attempt statistics" className="flex flex-wrap gap-x-4 pt-1 text-sm text-on-surface-variant">
            <div className="flex gap-1"><dt>Time:</dt><dd className="font-mono">{stats.time}s</dd></div>
            <div className="flex gap-1"><dt>Keystrokes:</dt><dd className="font-mono">{stats.keystrokes}</dd></div>
          </dl>
        </div>
      </StoryPanel>
    </TerminalLayout>
  );
};
