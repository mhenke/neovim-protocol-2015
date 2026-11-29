import React from 'react';
import { TerminalLayout } from '../layout/TerminalLayout';
import { GlitchText } from '../ui/GlitchText';
import { Button } from '../ui/Button';
import { StoryPanel } from '../ui/StoryPanel';

const chapterArtwork: Partial<Record<number, string>> = {
  1: new URL('../../../docs/neovim-protocol-artwork/webp/episodes/episode-01-the-breach.webp', import.meta.url).href,
  6: new URL('../../../docs/neovim-protocol-artwork/webp/episodes/episode-02-the-trace.webp', import.meta.url).href,
  11: new URL('../../../docs/neovim-protocol-artwork/webp/episodes/episode-03-the-core.webp', import.meta.url).href,
};

interface LevelIntroProps {
  level: {
    number: number;
    title: string;
    chapter: string;
    objective: string;
    briefing: string;
  };
  timeLimit?: number;
  onStart: (untimed: boolean) => void;
}

export const LevelIntro: React.FC<LevelIntroProps> = ({ 
  level,
  timeLimit,
  onStart 
}) => {
  const artwork = chapterArtwork[level.number];

  return (
    <TerminalLayout>
      <StoryPanel className="my-auto w-full max-w-2xl shrink-0">
        <div className="mb-4 text-center sm:mb-6">
          <GlitchText
            as="h1"
            text={level.number % 5 === 1 ? `CHAPTER ${Math.ceil(level.number / 5)} · ${level.chapter}` : `MISSION ${level.number}`}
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

        <div className="mb-4 border border-outline bg-surface-container-low p-3 sm:p-4">
          <h2 className="mb-2 font-headline font-bold text-primary-container">{level.title}</h2>
          <p className="font-medium">{level.objective}</p>
          <p className="mt-2 text-sm text-on-surface-variant">{level.briefing}</p>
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
      </StoryPanel>
    </TerminalLayout>
  );
};
