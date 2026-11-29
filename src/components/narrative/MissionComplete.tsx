import React from 'react';
import type { CaseFileEntry } from '../../types';
import { TerminalLayout } from '../layout/TerminalLayout';
import { GlitchText } from '../ui/GlitchText';
import { Button } from '../ui/Button';
import { StoryPanel } from '../ui/StoryPanel';

interface MissionCompleteProps {
  mission: {
    number: number;
    title: string;
    reviewKeys: string[];
    observed?: string[];
  };
  loreReveal: string;
  caseFile?: CaseFileEntry[];
  stats: {
    time: number;
    keystrokes: number;
  };
  onNext: () => void;
  onReplay?: () => void;
}

export const MissionComplete: React.FC<MissionCompleteProps> = ({
  mission,
  stats,
  loreReveal,
  caseFile,
  onNext,
  onReplay
}) => {
  const artwork = mission.number === 2
    ? new URL('../../../docs/neovim-protocol-artwork/webp/missions/mission-02-missing-parcel.webp', import.meta.url).href
    : undefined;

  return (
    <TerminalLayout>
      <StoryPanel className="my-auto w-full max-w-2xl shrink-0">
        <div className="mb-5 space-y-2">
          <GlitchText
            as="h1"
            text={`MISSION ${mission.number} COMPLETE`}
            className="text-2xl md:text-3xl font-headline font-black"
            color="green"
          />
          <p className="text-on-surface">Filed: <code className="font-mono [overflow-wrap:anywhere]">{mission.title}</code></p>
        </div>

        {artwork && (
          <img
            src={artwork}
            alt=""
            width={1672}
            height={941}
            className="mb-4 hidden h-28 w-full border border-outline object-cover [@media(min-height:600px)]:block sm:h-40"
          />
        )}

        <section aria-label="Mission outcome" className="mb-5 border border-outline bg-surface-container-low p-3 text-on-surface">
          {loreReveal}
        </section>

        {caseFile && caseFile.length > 0 && (
          <section aria-label="Case file" className="mb-5 border border-outline bg-surface-container-low p-3 text-on-surface">
            <h2 className="font-headline font-bold">Case file</h2>
            <ol className="mt-2 space-y-1 text-sm">
              {caseFile.map(entry => (
                <li key={entry.missionId}>
                  <span className="font-mono text-primary-container">MISSION {entry.missionId}</span> — {entry.objective}
                  {entry.evidence.length > 0 && (
                    <span className="text-on-surface-variant"> · {entry.evidence.join(' · ')}</span>
                  )}
                </li>
              ))}
            </ol>
          </section>
        )}

        <div className="mb-5 flex flex-wrap justify-center gap-3">
          <Button autoFocus onClick={onNext}>Next mission</Button>
          {onReplay && <Button variant="secondary" onClick={onReplay}>Replay mission</Button>}
        </div>

        <div className="space-y-2 border-t border-outline pt-4">
          {mission.observed && <p className="text-sm text-secondary">Observed this attempt: {mission.observed.join(' · ')}</p>}
          <h2 className="font-headline font-bold text-on-surface">Commands to review</h2>
          <ul className="flex flex-wrap gap-2" aria-label="Commands to review">
            {mission.reviewKeys.map(key => (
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
