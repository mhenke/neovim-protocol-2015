import React, { useState } from 'react';
import { TerminalLayout } from '../layout/TerminalLayout';
import { GlitchText } from '../ui/GlitchText';
import { Button } from '../ui/Button';
import { StoryPanel } from '../ui/StoryPanel';

const chapterArtwork: Partial<Record<number, string>> = {
  1: new URL('../../../docs/neovim-protocol-artwork/webp/episodes/episode-01-the-breach.webp', import.meta.url).href,
  6: new URL('../../../docs/neovim-protocol-artwork/webp/episodes/episode-02-the-trace.webp', import.meta.url).href,
  11: new URL('../../../docs/neovim-protocol-artwork/webp/episodes/episode-03-the-core.webp', import.meta.url).href,
};

interface MissionIntroProps {
  mission: {
    number: number;
    title: string;
    chapter: string;
    objective: string;
    briefing: string;
  };
  timeLimit?: number;
  onStart: (untimed: boolean) => void;
}

export const MissionIntro: React.FC<MissionIntroProps> = ({ 
  mission,
  timeLimit,
  onStart 
}) => {
  const artwork = chapterArtwork[mission.number];
  const [callKey, setCallKey] = useState(0);

  return (
    <TerminalLayout>
      <StoryPanel className="my-auto w-full max-w-2xl shrink-0">
        <div className="mb-4 text-center sm:mb-6">
          <GlitchText
            as="h1"
            text={mission.number % 5 === 1 ? `CHAPTER ${Math.ceil(mission.number / 5)} · ${mission.chapter}` : `MISSION ${mission.number}`}
            className="text-2xl md:text-3xl"
            color="green"
          />
          <div className="mx-auto mt-3 h-1 w-24 bg-primary-container" />
        </div>

        {artwork && (
          <img
            src={artwork}
            alt=""
            width={1672}
            height={941}
            className="mb-4 aspect-[16/9] w-full border border-outline object-cover"
          />
        )}

        {mission.number === 1 && (
          <section aria-label="Opening call" className="mb-4 border border-[color:var(--tertiary-container)] bg-surface-container-lowest p-3 text-center">
            <GlitchText
              key={callKey}
              as="h1"
              text="ROOK... ECHO."
              color="cyan"
              className="text-xl md:text-2xl"
            />
            <p className="mt-2 font-mono text-xs text-tertiary-container">18:06 / 2015 · CHANNEL OPEN</p>
            <button
              type="button"
              className="mt-2 min-h-11 px-3 text-xs text-on-surface-variant hover:text-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--tertiary-container)]"
              onClick={() => setCallKey(key => key + 1)}
            >
              Replay call
            </button>
          </section>
        )}

        <div className="mb-4 border border-outline bg-surface-container-low p-3 sm:p-4">
          <h2 className="mb-2 font-headline font-bold text-primary-container">{mission.title}</h2>
          <p className="font-medium">{mission.objective}</p>
          <p className="mt-2 text-sm text-on-surface-variant">{mission.briefing}</p>
        </div>


        <div className="mb-4 text-center">
          {timeLimit !== undefined && (
            <p className="mb-3 text-sm text-on-surface-variant">
              Mission Limit: {timeLimit} seconds. Both options advance the campaign.
            </p>
          )}
          <div className="flex flex-wrap justify-center gap-3">
            <Button autoFocus onClick={() => onStart(false)}>Open editor</Button>
            {timeLimit !== undefined && (
              <Button variant="secondary" onClick={() => onStart(true)}>Play without a timer</Button>
            )}
          </div>
        </div>
      </StoryPanel>
    </TerminalLayout>
  );
};
