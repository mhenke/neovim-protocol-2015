import React, { useState, useEffect, useRef } from 'react';
import { TerminalLayout } from '../layout/TerminalLayout';
import { GlitchText } from '../ui/GlitchText';
import { StoryPanel } from '../ui/StoryPanel';

interface SwitchboardScreenProps {
  onStart: () => void;
}

type Phase = 'idle' | 'dialing' | 'connected' | 'response' | 'printer' | 'ready';

export const SwitchboardScreen: React.FC<SwitchboardScreenProps> = ({ onStart }) => {
  const [phase, setPhase] = useState<Phase>('idle');
  const [input, setInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const artwork = new URL('../../../docs/neovim-protocol-artwork/webp/episodes/episode-01-the-breach.webp', import.meta.url).href;

  const reducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Dramatic timing for each phase transition
  useEffect(() => {
    if (reducedMotion) {
      if (phase !== 'idle' && phase !== 'ready') setPhase('ready');
      return;
    }
    if (phase === 'dialing') {
      const t = setTimeout(() => setPhase('connected'), 800);
      return () => clearTimeout(t);
    }
    if (phase === 'connected') {
      const t = setTimeout(() => setPhase('response'), 1500);
      return () => clearTimeout(t);
    }
    if (phase === 'response') {
      const t = setTimeout(() => setPhase('printer'), 2200);
      return () => clearTimeout(t);
    }
    if (phase === 'printer') {
      const t = setTimeout(() => setPhase('ready'), 1800);
      return () => clearTimeout(t);
    }
  }, [phase, reducedMotion]);

  // Skip to ready on Enter during any non-idle, non-ready phase
  // (handled by the keyboard handler below)

  // Keyboard-only: listen for Enter to initiate, then Enter to continue
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (phase === 'idle') {
          setPhase('dialing');
        } else if (phase === 'ready') {
          onStart();
        } else {
          setPhase('ready');
        }
      }
      if (e.key === 'Escape' && phase !== 'idle' && phase !== 'ready') {
        e.preventDefault();
        setPhase('ready');
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [phase, onStart]);

  // Auto-focus the input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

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
          <p className="text-on-surface-variant">STATUS: {phase === 'idle' ? 'NO RESPONSE' : phase === 'dialing' ? 'DIALING...' : phase === 'connected' ? 'CONNECTED' : 'ACTIVE'}</p>
          <p className="text-on-surface-variant">LAST ACTIVITY: 18:04:10</p>
        </div>

        {phase === 'idle' && (
          <div className="text-center">
            <div className="mb-4 flex items-center justify-center gap-2 font-mono text-sm">
              <span className="text-primary-container">ROOK&gt;</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    e.stopPropagation();
                    setPhase('dialing');
                  }
                }}
                className="min-h-11 flex-1 border border-outline bg-surface-container-lowest px-2 text-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--tertiary-container)]"
                placeholder="Type CALL ECHO and press Enter"
                aria-label="Switchboard command input"
              />
            </div>
            <p className="text-xs text-on-surface-variant">Keyboard only. Press Enter to initiate contact.</p>
          </div>
        )}

        {phase === 'dialing' && (
          <div className="text-center">
            <GlitchText
              as="h1"
              text="DIALING..."
              color="cyan"
              className="text-xl md:text-2xl"
            />
            <p className="mt-2 font-mono text-xs text-tertiary-container">ESTABLISHING CONNECTION</p>
          </div>
        )}

        {phase === 'connected' && (
          <div className="text-center">
            <GlitchText
              as="h1"
              text="CONNECTED"
              color="cyan"
              className="text-xl md:text-2xl"
            />
            <p className="mt-2 font-mono text-xs text-tertiary-container">CHANNEL OPEN · 18:06 / 2015</p>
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
            <p className="mt-2 text-xs text-on-surface-variant">
              The paused spooler allows removal of the failed job only. Save the repaired queue to restart it.
            </p>
          </section>
        )}

        {phase === 'ready' && (
          <div className="text-center">
            <p className="mb-4 text-on-surface-variant">
              The investigation has begun. Ticket 41 is waiting in the queue.
            </p>
            <p className="mb-4 font-mono text-xs text-on-surface-variant">Press Enter to continue to the briefing.</p>
          </div>
        )}
      </StoryPanel>
    </TerminalLayout>
  );
};
