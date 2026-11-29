import React, { useState, useEffect, useRef } from 'react';
import { TerminalLayout } from '../layout/TerminalLayout';
import { GlitchText } from '../ui/GlitchText';
import { Button } from '../ui/Button';
import { StoryPanel } from '../ui/StoryPanel';

interface SwitchboardScreenProps {
  onStart: () => void;
}

type Phase = 'idle' | 'calling' | 'response' | 'printer' | 'ready';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const SwitchboardScreen: React.FC<SwitchboardScreenProps> = ({ onStart }) => {
  const [phase, setPhase] = useState<Phase>('idle');
  const artwork = new URL('../../../docs/neovim-protocol-artwork/webp/episodes/episode-01-the-breach.webp', import.meta.url).href;
  const skipRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) {
      if (phase !== 'idle' && phase !== 'ready') setPhase('ready');
      return;
    }
    if (phase === 'calling') {
      const t = setTimeout(() => setPhase('response'), 1200);
      return () => clearTimeout(t);
    }
    if (phase === 'response') {
      const t = setTimeout(() => setPhase('printer'), 2000);
      return () => clearTimeout(t);
    }
    if (phase === 'printer') {
      const t = setTimeout(() => setPhase('ready'), 1800);
      return () => clearTimeout(t);
    }
  }, [phase]);

  const skip = () => setPhase('ready');

  const initiateCall = () => {
    if (phase === 'idle') setPhase(prefersReducedMotion() ? 'ready' : 'calling');
  };

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (phase === 'idle' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        initiateCall();
      } else if (phase !== 'idle' && phase !== 'ready' && (e.key === 'Escape' || e.key === ' ')) {
        e.preventDefault();
        skip();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [phase]);

  const showSkip = phase !== 'idle' && phase !== 'ready';

  return (
    <TerminalLayout>
      <StoryPanel className="my-auto w-full max-w-2xl shrink-0">
        <div className="mb-4 text-center">
          <GlitchText
            as="h1"
            text="AETHELGARD // SWITCHBOARD"
            className="text-2xl md:text-3xl"
            color="green"
          />
          <div className="mx-auto mt-2 h-1 w-32 bg-primary-container" />
          <p className="mt-2 font-mono text-xs text-on-surface-variant">23 DEC 2015</p>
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

        <div className="mb-4 border border-outline bg-surface-container-low p-3 font-mono text-sm space-y-1">
          <p className="text-primary-container">ROOK :: SESSION ESTABLISHED</p>
          <p className="text-on-surface">CONTACT: ECHO</p>
          <p className="text-on-surface-variant">STATUS: NO RESPONSE</p>
          <p className="text-on-surface-variant">LAST ACTIVITY: 18:04:10</p>
        </div>

        {phase === 'idle' && (
          <div className="text-center">
            <p className="mb-4 text-on-surface-variant">Outgoing call ready.</p>
            <Button autoFocus onClick={initiateCall}>
              [ENTER] Initiate contact
            </Button>
          </div>
        )}

        {phase === 'calling' && (
          <div className="text-center">
            <GlitchText
              as="h1"
              text="CONNECTING..."
              color="cyan"
              className="text-xl md:text-2xl"
            />
          </div>
        )}

        {phase === 'response' && (
          <section aria-label="Opening call" className="mb-4 border border-[color:var(--tertiary-container)] bg-surface-container-lowest p-3 text-center">
            <GlitchText
              as="h1"
              text="ROOK... ECHO."
              color="cyan"
              className="text-xl md:text-2xl"
            />
            <p className="mt-2 font-mono text-xs text-tertiary-container">18:06 / 2015 · CHANNEL OPEN</p>
            <p className="mt-3 text-sm text-on-surface-variant">
              Three seconds later, you hear it in your own voice.
            </p>
          </section>
        )}

        {phase === 'printer' && (
          <section aria-label="Stalled printer" className="mb-4 border border-[color:var(--secondary)] bg-surface-container-lowest p-3">
            <p className="font-mono text-sm text-secondary">STALLED PRINTER</p>
            <p className="mt-1 text-sm text-on-surface">
              Beside the switchboard, the desk printer flashes STALLED. A missing test page blocks a parcel slip from Echo's line.
            </p>
          </section>
        )}

        {phase === 'ready' && (
          <div className="text-center">
            <p className="mb-4 text-on-surface-variant">
              The paused spooler allows removal of the failed job only. Save the repaired queue to restart it.
            </p>
            <Button autoFocus onClick={onStart}>
              Continue to briefing
            </Button>
          </div>
        )}

        {showSkip && (
          <div className="text-center">
            <button
              ref={skipRef}
              type="button"
              className="min-h-11 px-3 text-xs text-on-surface-variant hover:text-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--tertiary-container)]"
              onClick={skip}
            >
              Skip (Esc)
            </button>
          </div>
        )}
      </StoryPanel>
    </TerminalLayout>
  );
};
