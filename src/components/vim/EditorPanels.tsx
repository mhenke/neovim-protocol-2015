import React from 'react';
import type { Level } from '../../types';

export const MissionObjectives: React.FC<{ level: Level }> = ({ level }) => {
  const { config, hints, inspectDraft, tasks } = level;
  const activeIndex = tasks.findIndex(task => !task.completed);
  const activeTask = tasks[activeIndex];
  return (
    <aside aria-label="Mission guidance" tabIndex={0} className="mission-objectives max-h-[28dvh] shrink-0 overflow-auto border border-outline p-2 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--tertiary-container)] sm:p-3 lg:w-80 lg:self-start">
      <h2 className="mb-2 font-headline font-bold text-primary-container">{config.objective}</h2>
      {inspectDraft ? (
        <>
          <p>{hints[0]}</p>
          <p className="mt-1 text-xs text-on-surface-variant">When ready, press Esc, then <kbd className="font-mono">:w</kbd> and Enter.</p>
          <details className="mt-1">
            <summary className="min-h-11 cursor-pointer py-3 text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--tertiary-container)]">Editing help</summary>
            {hints.slice(1).map(hint => <p className="mb-2" key={hint}>{hint}</p>)}
          </details>
        </>
      ) : (
        <>
          <div className={`border bg-surface-container-high p-2 ${activeTask ? 'border-[color:var(--secondary-container)] text-on-surface' : 'border-[color:var(--primary-container)] text-primary-container'}`}>
            {activeTask ? (
              <>
                <p className="font-mono text-xs text-on-surface-variant">Step {activeIndex + 1} of {tasks.length}</p>
                <p className="font-medium">{activeTask.description}</p>
                {activeTask.keyHint && <p className="mt-1 text-xs text-secondary">Hint: <kbd className="font-mono">{activeTask.keyHint}</kbd></p>}
              </>
            ) : (
              <p>All steps complete. Type <kbd className="font-mono">:w</kbd> and press Enter to submit.</p>
            )}
          </div>
          <details className="mt-1">
            <summary className="min-h-11 cursor-pointer py-3 text-on-surface-variant hover:text-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--tertiary-container)]">Full checklist</summary>
            <ol className="space-y-2 px-2 pb-2">
              {tasks.map((task, index) => (
                <li key={index} aria-current={index === activeIndex ? 'step' : undefined} className={task.completed ? 'text-primary-container' : 'text-on-surface-variant'}>
                  <span aria-hidden="true" className="font-mono">{task.completed ? '[x]' : '[ ]'}</span>
                  <span className="sr-only">{task.completed ? 'Complete:' : index === activeIndex ? 'Current:' : 'Upcoming:'}</span>
                  {' '}{task.description}
                </li>
              ))}
            </ol>
          </details>
        </>
      )}
    </aside>
  );
};

interface EditorWindowsProps {
  fileName: string;
  splitFile: string | null;
  helpFile: string;
  mainMount: React.RefObject<HTMLDivElement | null>;
  splitMount: React.RefObject<HTMLDivElement | null>;
}

export const EditorWindows: React.FC<EditorWindowsProps> = ({
  fileName,
  splitFile,
  helpFile,
  mainMount,
  splitMount,
}) => {
  const helpOpen = splitFile === helpFile;
  const main = (
    <section key="main" className="mission-editor-pane flex min-w-0 flex-1 flex-col overflow-hidden border border-outline" aria-label={fileName}>
      <div className="mission-file-title shrink-0 truncate bg-surface-container-lowest px-2 py-1 text-xs">{fileName}</div>
      <div ref={mainMount} className="mission-editor-mount min-h-0 flex-1" />
    </section>
  );
  const split = (
    <section
      key="split"
      hidden={splitFile === null}
      className={`${splitFile === null ? 'hidden' : 'flex'} mission-editor-pane min-w-0 flex-1 flex-col overflow-hidden border border-outline`}
      aria-label={splitFile ?? undefined}
    >
      <div className="mission-file-title shrink-0 truncate bg-surface-container-lowest px-2 py-1 text-xs">{splitFile}</div>
      <div ref={splitMount} className="mission-editor-mount min-h-0 flex-1" />
    </section>
  );
  return (
    <div className={`mission-windows flex min-w-0 gap-2 ${helpOpen ? 'flex-col' : ''}`}>
      {helpOpen ? [split, main] : [main, split]}
    </div>
  );
};

const STANDBY_INTERCEPT = {
  id: 0,
  text: 'Finish the current step to read the next intercept.',
};

const INTERCEPT_STYLE = {
  active: {
    container: 'signal-intercept-flash border-[color:var(--primary-container)] bg-surface-container-high text-on-surface',
    badge: 'text-primary-container',
    label: 'INTERCEPT',
  },
  standby: {
    container: 'border-outline bg-surface-container-low text-on-surface-variant',
    badge: 'text-secondary',
    label: 'TRACE',
  },
} as const;

interface SignalInterceptProps {
  intercept: { id: number; text: string; announcement: string } | null;
}

export const SignalIntercept: React.FC<SignalInterceptProps> = ({ intercept }) => {
  const style = INTERCEPT_STYLE[intercept ? 'active' : 'standby'];
  const { id, text } = intercept ?? STANDBY_INTERCEPT;

  return (
    <>
      <div role="status" aria-atomic="true" aria-label="Signal intercept" className="sr-only">
        {intercept?.announcement}
      </div>
      <div
        key={id}
        aria-hidden={intercept ? 'true' : undefined}
        className={`signal-intercept flex shrink-0 items-baseline gap-2 border px-3 py-1.5 font-mono text-xs ${style.container}`}
      >
        <span className={`shrink-0 font-headline text-xs font-bold tracking-widest uppercase ${style.badge}`}>
          {style.label}
        </span>
        <span className="min-w-0 break-words">{text}</span>
      </div>
    </>
  );
};
