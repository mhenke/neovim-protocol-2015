import React, { useEffect, useRef } from 'react';
import type { DraftOutcome, Mission } from '../../types';

export const MissionObjectives: React.FC<{ mission: Mission; draft: DraftOutcome | null }> = ({ mission, draft }) => {
  const { config, hints, tasks } = mission;
  const panel = useRef<HTMLElement>(null);
  const currentGuideStep = useRef<HTMLLIElement>(null);
  const guide = draft && [...draft.steps, {
    description: 'Save the repaired file.',
    keyHint: 'Press Esc for Normal mode, type :w, then press Enter.',
    completed: false,
  }];
  const guideIndex = guide?.findIndex(step => !step.completed);
  const completedSteps = guide?.filter(step => step.completed).length ?? 0;
  useEffect(() => {
    const container = panel.current;
    const current = currentGuideStep.current;
    if (!container || !current) return;
    const visible = container.getBoundingClientRect();
    const step = current.getBoundingClientRect();
    if (step.top < visible.top) container.scrollTop += step.top - visible.top;
    else if (step.bottom > visible.bottom) container.scrollTop += step.bottom - visible.bottom;
  }, [guideIndex]);

  const activeIndex = tasks.findIndex(task => !task.completed);
  const activeTask = tasks[activeIndex];
  return (
    <aside ref={panel} aria-label="Mission guidance" tabIndex={0} className={`mission-objectives ${guide ? 'max-h-[36dvh]' : 'max-h-[28dvh]'} shrink-0 overflow-auto border border-outline p-2 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--tertiary-container)] sm:p-3 lg:w-80 lg:self-start`}>
      <h2 className="mb-2 font-headline font-bold text-primary-container">{config.objective}</h2>
      {guide ? (
        <>
          <div className="mb-2">
            <p className="mb-1 flex justify-between gap-2 text-xs text-on-surface-variant">
              <span>Mission progress</span>
              <span>{completedSteps} of {guide.length}</span>
            </p>
            <progress aria-label="Mission progress" value={completedSteps} max={guide.length} className="block h-1.5 w-full appearance-none [&::-webkit-progress-bar]:bg-surface-container-high [&::-webkit-progress-value]:bg-primary-container [&::-moz-progress-bar]:bg-primary-container" />
          </div>
          <ol aria-label="Mission tasks" className="space-y-1">
            {guide.map((step, index) => {
              const current = index === guideIndex;
              return (
                <li
                  key={step.description}
                  ref={current ? currentGuideStep : undefined}
                  aria-current={current ? 'step' : undefined}
                  className={current ? 'border border-primary-container bg-surface-container-high px-2 py-1.5' : 'px-2 py-0.5 text-on-surface-variant'}
                >
                  {current && <p className="font-label text-xs text-primary-container">Current task</p>}
                  {step.completed
                    ? <><span className="sr-only">Complete: </span><s>{step.description}</s></>
                    : <p className={current ? 'font-semibold' : undefined}>{step.description}</p>}
                  {current && step.keyHint && <p className="mt-1 text-xs">{step.keyHint}</p>}
                </li>
              );
            })}
          </ol>
        </>
      ) : !mission.inspectDraft && (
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
      {hints.length > 0 && (
        <details className="mt-2 border-t border-outline pt-2">
          <summary className="min-h-11 cursor-pointer py-2 text-xs font-semibold text-secondary hover:text-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--tertiary-container)]">Command reference</summary>
          <ul className="mb-2 list-disc space-y-2 pl-5">
            {hints.map(hint => <li key={hint}>{hint}</li>)}
          </ul>
        </details>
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
