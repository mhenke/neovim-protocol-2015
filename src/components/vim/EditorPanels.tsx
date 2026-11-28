import React from 'react';
import type { Task } from '../../types';

type ObjectiveState = 'complete' | 'active' | 'upcoming';

const OBJECTIVE_STYLES: Record<
  ObjectiveState,
  { itemClass: string; textClass: string; statusLabel: string; marker: string; hintClass: string }
> = {
  complete: {
    itemClass: 'px-2 py-1',
    textClass: 'text-primary-container',
    statusLabel: 'Complete: ',
    marker: '[x]',
    hintClass: 'text-on-surface-variant',
  },
  active: {
    itemClass: 'border border-[color:var(--secondary-container)] bg-surface-container-high p-2',
    textClass: 'font-medium text-on-surface',
    statusLabel: 'Current objective, incomplete: ',
    marker: '[ ]',
    hintClass: 'mt-1 font-mono text-xs text-secondary',
  },
  upcoming: {
    itemClass: 'px-2 py-1 opacity-75',
    textClass: 'text-on-surface-variant',
    statusLabel: 'Upcoming, incomplete: ',
    marker: '[ ]',
    hintClass: 'text-on-surface-variant',
  },
};

function getObjectiveState(completed: boolean, isActive: boolean): ObjectiveState {
  if (completed) return 'complete';
  return isActive ? 'active' : 'upcoming';
}

interface ObjectiveItemProps {
  task: Task;
  isActive: boolean;
  activeRef: React.RefObject<HTMLLIElement | null>;
}

const ObjectiveItem: React.FC<ObjectiveItemProps> = ({ task, isActive, activeRef }) => {
  const style = OBJECTIVE_STYLES[getObjectiveState(task.completed, isActive)];

  return (
    <li
      ref={isActive ? activeRef : undefined}
      aria-current={isActive ? 'step' : undefined}
      className={style.itemClass}
    >
      {isActive && (
        <div className="mb-1 font-headline text-xs font-bold tracking-widest uppercase text-secondary">
          ACTIVE OBJECTIVE
        </div>
      )}
      <span className={style.textClass}>
        <span aria-hidden="true">{style.marker}</span>
        <span className="sr-only">{style.statusLabel}</span>
        {' '}{task.description}
      </span>
      {task.keyHint && (
        <div className={style.hintClass}>
          Hint: {task.keyHint}
        </div>
      )}
    </li>
  );
};

interface MissionObjectivesProps {
  tasks: Task[];
  timeLeft: number | null;
}

export const MissionObjectives: React.FC<MissionObjectivesProps> = ({ tasks, timeLeft }) => {
  const activeIndex = tasks.findIndex(task => !task.completed);
  const allComplete = tasks.length > 0 && activeIndex === -1;
  const activeRef = React.useRef<HTMLLIElement>(null);

  React.useEffect(() => {
    if (activeIndex > 0) {
      activeRef.current?.scrollIntoView({ block: 'nearest' });
    }
  }, [activeIndex]);

  return (
    <aside aria-label="Mission objectives" tabIndex={0} className="mission-objectives max-h-[min(12rem,28dvh)] shrink-0 overflow-auto border border-outline p-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--tertiary-container)] sm:p-3 lg:max-h-none lg:w-80">
      <h2 className="mb-2 font-headline font-bold text-primary-container">MISSION OBJECTIVES</h2>
      <ol className="space-y-3 text-sm" aria-label="Mission objectives">
        {tasks.map((task, index) => (
          <ObjectiveItem
            key={index}
            task={task}
            isActive={index === activeIndex}
            activeRef={activeRef}
          />
        ))}
      </ol>
      <p
        className={
          allComplete
            ? 'mt-4 border border-[color:var(--primary-container)] bg-surface-container-high p-2 text-sm font-medium text-primary-container'
            : 'mt-4 text-on-surface-variant'
        }
      >
        {allComplete
          ? 'All objectives complete. Type :w and press Enter.'
          : 'Complete the objectives, then type :w and press Enter.'}
      </p>
      {timeLeft !== null && <p className="mt-2">TIME LEFT: {timeLeft}s</p>}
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
}) => (
  <div className={`flex min-h-0 min-w-0 flex-1 gap-2 ${splitFile === helpFile ? 'flex-col' : ''}`}>
    <section className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden border border-outline" aria-label={fileName}>
      <div className="mission-file-title truncate bg-surface-container-lowest px-2 py-1 text-xs">{fileName}</div>
      <div ref={mainMount} className="min-h-0 flex-1" />
    </section>
    <section
      hidden={splitFile === null}
      className={`${splitFile === null ? 'hidden' : 'flex'} min-h-0 min-w-0 flex-1 flex-col overflow-hidden border border-outline ${splitFile === helpFile ? 'order-first' : ''}`}
      aria-label={splitFile ?? undefined}
    >
      <div className="mission-file-title truncate bg-surface-container-lowest px-2 py-1 text-xs">{splitFile}</div>
      <div ref={splitMount} className="min-h-0 flex-1" />
    </section>
  </div>
);

const STANDBY_INTERCEPT = {
  id: 0,
  text: 'Listening on perimeter channel. Complete the active objective to decode the next fragment.',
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
    <div
      key={id}
      role="status"
      aria-live="polite"
      aria-atomic="true"
      aria-label="Signal intercept"
      className={`signal-intercept shrink-0 border px-3 py-1.5 font-mono text-xs ${style.container}`}
    >
      <div className="flex min-w-0 items-baseline gap-2">
        <span className={`shrink-0 font-headline text-xs font-bold tracking-widest uppercase ${style.badge}`}>
          {style.label}
        </span>
        <span aria-hidden={intercept ? 'true' : undefined} className="min-w-0 break-words">{text}</span>
        {intercept && <span className="sr-only">{intercept.announcement}</span>}
      </div>
    </div>
  );
};
