import React from 'react';
import { useCrtEffects } from '../../hooks/useCrtEffects';

interface TerminalLayoutProps {
  children: React.ReactNode;
  footer?: React.ReactNode;
  variant?: 'story' | 'editor';
}

export const TerminalLayout: React.FC<TerminalLayoutProps> = ({ children, footer, variant = 'story' }) => {
  const [crtEnabled] = useCrtEffects();
  const storyFrame = React.useRef<HTMLElement>(null);

  React.useLayoutEffect(() => {
    const frame = storyFrame.current;
    // On short screens, native button autofocus can skip the opening text.
    if (frame?.scrollTop) {
      frame.querySelector('h1')?.focus({ preventScroll: true });
      frame.scrollTop = 0;
    }
  }, []);

  return (
    <div className="relative flex h-screen flex-col overflow-hidden bg-surface font-body text-on-surface supports-[height:100dvh]:h-dvh">
      {crtEnabled && <div className="crt-texture" aria-hidden="true" />}
      <main
        ref={variant === 'story' ? storyFrame : undefined}
        className={`flex min-h-0 flex-1 flex-col overflow-y-auto ${variant === 'story' ? 'items-center p-4 sm:p-8' : 'overflow-x-hidden'}`}
      >
        {children}
      </main>
      {footer}
    </div>
  );
};
