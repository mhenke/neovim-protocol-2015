import React from 'react';
import type { Task } from '../../types';

interface MissionObjectivesProps {
  tasks: Task[];
  timeLeft: number | null;
}

export const MissionObjectives: React.FC<MissionObjectivesProps> = ({ tasks, timeLeft }) => (
  <aside aria-label="Mission objectives" tabIndex={0} className="mission-objectives max-h-[min(12rem,28dvh)] shrink-0 overflow-auto border border-outline p-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--tertiary-container)] sm:p-3 lg:max-h-none lg:w-80">
    <h2 className="mb-2 font-headline font-bold text-primary-container">MISSION OBJECTIVES</h2>
    <ol className="space-y-3 text-sm" aria-label="Mission objectives">
      {tasks.map((task, index) => (
        <li key={index}>
          <span className={task.completed ? 'text-primary-container' : 'text-on-surface'}>
            <span aria-hidden="true">{task.completed ? '[x]' : '[ ]'}</span>
            <span className="sr-only">{task.completed ? 'Complete: ' : 'Incomplete: '}</span>
            {' '}{task.description}
          </span>
          {task.keyHint && <div className="text-on-surface-variant">Hint: {task.keyHint}</div>}
        </li>
      ))}
    </ol>
    <p className="mt-4 text-on-surface-variant">Complete the objectives, then type :w and press Enter.</p>
    {timeLeft !== null && <p className="mt-2">TIME LEFT: {timeLeft}s</p>}
  </aside>
);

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
