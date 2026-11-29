import React from 'react';

interface RequirementNoticeProps {
  reason: 'keyboard' | 'width';
}

export const RequirementNotice: React.FC<RequirementNoticeProps> = ({ reason }) => {
  if (reason === 'keyboard') {
    return (
      <main className="flex min-h-screen items-center justify-center p-6">
        <section className="max-w-md border border-outline bg-surface-container-low p-6 text-on-surface">
          <h1 className="font-headline text-xl font-bold text-primary-container">
            Neovim Protocol: 2015 needs a keyboard
          </h1>
          <p className="mt-3 text-sm text-on-surface-variant">
            This is a keyboard-driven game. Every mission is solved with keys like
            <code className="mx-1 font-mono">j</code>, <code className="mx-1 font-mono">k</code>,
            <code className="mx-1 font-mono">dd</code>, and <code className="mx-1 font-mono">:w</code>.
            A soft keyboard cannot send the chords the curriculum requires.
          </p>
          <p className="mt-3 text-sm text-on-surface-variant">
            Open this page on a desktop or laptop with a hardware keyboard and it will start normally.
          </p>
        </section>
      </main>
    );
  }
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <section className="max-w-md border border-outline bg-surface-container-low p-6 text-on-surface">
        <h1 className="font-headline text-xl font-bold text-primary-container">
          Neovim Protocol: 2015 needs a wider window
        </h1>
        <p className="mt-3 text-sm text-on-surface-variant">
          The editor view requires a window at least 1024 CSS pixels wide so the buffer,
          guidance panel, and status bar fit without crushing the text you are editing.
        </p>
        <p className="mt-3 text-sm text-on-surface-variant">
          Widen this window (or zoom out) and the editor will appear. The briefing and debrief
          screens remain readable at any width.
        </p>
      </section>
    </main>
  );
};