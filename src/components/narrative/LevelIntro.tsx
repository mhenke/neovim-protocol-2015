import React from 'react';
import { TerminalLayout } from '../layout/TerminalLayout';
import { GlitchText } from '../ui/GlitchText';
import { Button } from '../ui/Button';
import { StoryPanel } from '../ui/StoryPanel';

interface LevelIntroProps {
  level: {
    number: number;
    title: string;
    objective: string;
    skills: string[];
  };
  timeLimit?: number;
  onStart: (untimed: boolean) => void;
}

export const LevelIntro: React.FC<LevelIntroProps> = ({ 
  level,
  timeLimit,
  onStart 
}) => {

  return (
    <TerminalLayout>
      <StoryPanel className="my-auto w-full max-w-2xl shrink-0">
        <div className="mb-4 text-center sm:mb-6">
          <GlitchText
            as="h1"
            text={`LEVEL ${level.number}: ${level.title}`}
            className="text-2xl md:text-3xl"
            color="green"
          />
          <div className="mx-auto mt-3 h-1 w-24 bg-primary-container" />
        </div>

        <div className="mb-4 border border-outline bg-surface-container-low p-3 sm:p-4">
          <h2 className="mb-2 font-headline font-bold text-primary-container">MISSION OBJECTIVE</h2>
          <p>{level.objective}</p>
        </div>

        <div className="mb-4 space-y-2">
          {level.number === 1 && (
            <p>In the editor, type <kbd className="whitespace-nowrap font-mono text-primary-container">:help</kbd>, then press <kbd className="font-mono">Enter</kbd>.</p>
          )}
          <p className="text-on-surface-variant">Every objective shows a key hint. No memorization needed.</p>
        </div>

        <div className="mb-4 text-center">
          {timeLimit !== undefined && (
            <p className="mb-3 text-sm text-on-surface-variant">
              Timed challenge: {timeLimit} seconds. Both options advance the campaign.
            </p>
          )}
          <div className="flex flex-wrap justify-center gap-3">
            <Button autoFocus onClick={() => onStart(false)}>Open editor</Button>
            {timeLimit !== undefined && (
              <Button variant="secondary" onClick={() => onStart(true)}>Play without a timer</Button>
            )}
          </div>
        </div>

        {level.skills.length > 0 && (
          <details className="border-t border-outline pt-3 text-sm">
            <summary className="inline-flex min-h-11 cursor-pointer items-center py-2 font-label font-semibold text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--tertiary-container)]">Command reference</summary>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              {level.skills.map(skill => <li key={skill}>{skill}</li>)}
            </ul>
          </details>
        )}
      </StoryPanel>
    </TerminalLayout>
  );
};
