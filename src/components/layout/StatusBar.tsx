import React from 'react';
import { useGame } from '../../contexts/GameContext';
import { CURRICULUM } from '../../data/constants';
import { statusMetrics } from '../../utils/statusMetrics';
import { useCrtEffects } from '../../hooks/useCrtEffects';

interface StatusBarProps {
  className?: string;
}

export const StatusBar: React.FC<StatusBarProps> = ({ className = '' }) => {
  const { gameState, currentMission, caseFile } = useGame();
  const status = statusMetrics(gameState, currentMission?.config.maxKeystrokes);
  const [crtEnabled, setCrtEnabled] = useCrtEffects();
  const dialog = React.useRef<HTMLDialogElement>(null);
  const missionId = currentMission?.config.id ?? 0;
  const chapter = currentMission?.config.chapter ?? 0;

  return (
    <div className={`flex shrink-0 flex-wrap items-center justify-between gap-x-3 bg-surface-container-lowest px-3 py-1 font-mono text-xs ${className}`}>
      <div className="flex flex-wrap items-center gap-x-3">
        <div className="text-primary-container font-mono">
          {status.modeLabel}
        </div>
        <div className="text-on-surface">
          {status.cursor}
        </div>
        {status.keyLabel !== null && (
          <div className={status.keyTone}>
            {status.keyLabel}
          </div>
        )}
        <div role="status" className="sr-only">{status.keyAnnouncement}</div>
        {status.timeLabel !== null && (
          <div role="timer" className={`whitespace-nowrap tabular-nums ${status.timeTone}`}>
            {status.timeLabel}
          </div>
        )}
        <div role="status" className="sr-only">{status.timeAnnouncement}</div>
      </div>
      <div className="flex flex-wrap items-center gap-x-3">
        <div className="text-on-surface" aria-label="Campaign progress">
          M{missionId}/{CURRICULUM.length}
        </div>
        <button
          type="button"
          className="min-h-11 px-2 text-on-surface-variant hover:text-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--tertiary-container)]"
          onClick={() => dialog.current?.showModal()}
        >
          Case file
        </button>
        <button
          type="button"
          className="min-h-11 px-2 text-on-surface-variant hover:text-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--tertiary-container)]"
          onClick={() => setCrtEnabled(!crtEnabled)}
          aria-pressed={crtEnabled}
          title={crtEnabled ? 'Disable CRT effects' : 'Enable CRT effects'}
        >
          {crtEnabled ? 'CRT: ON' : 'CRT: OFF'}
        </button>
      </div>
      <dialog
        ref={dialog}
        aria-label="Case file"
        className="m-auto w-[calc(100%-2rem)] max-w-2xl border border-outline bg-surface-container-low p-4 text-on-surface backdrop:bg-surface backdrop:opacity-80"
      >
        <h2 className="font-headline font-bold text-primary-container">ROOK / CASE FILE</h2>
        <p className="mt-1 font-mono text-xs text-tertiary-container">
          MISSION {missionId} / {CURRICULUM.length} · CHAPTER {chapter} · {status.cursor} · {status.statusLabel}
        </p>
        <div className="mt-3 max-h-[50dvh] overflow-y-auto" role="region" aria-label="Recovered evidence">
          {caseFile.length === 0 ? (
            <p className="text-on-surface-variant">No evidence recovered yet.</p>
          ) : (
            <ol className="space-y-2">
              {caseFile.map(entry => (
                <li key={entry.missionId} className="border border-outline p-2">
                  <span className="font-mono text-primary-container">MISSION {entry.missionId}</span>
                  <p>{entry.objective}</p>
                  {entry.evidence.length > 0 && (
                    <p className="text-sm text-tertiary-container">{entry.evidence.join(' · ')}</p>
                  )}
                </li>
              ))}
            </ol>
          )}
        </div>
        {caseFile.length > 0 && caseFile[caseFile.length - 1].lead && (
          <section className="mt-3 border-t border-outline pt-2" aria-label="Investigative lead">
            <h3 className="font-label text-xs text-secondary">Investigative lead</h3>
            <p className="font-mono text-xs text-on-surface-variant">{caseFile[caseFile.length - 1].lead}</p>
          </section>
        )}
        {currentMission && (
          <section className="mt-3 border-t border-outline pt-2" aria-label="Current objective">
            <h3 className="font-label text-xs text-secondary">Current objective</h3>
            <p className="font-mono text-xs text-on-surface-variant">{currentMission.config.objective}</p>
          </section>
        )}
        {currentMission && currentMission.config.newKeys.length > 0 && (
          <section className="mt-3 border-t border-outline pt-2" aria-label="Learned skills">
            <h3 className="font-label text-xs text-secondary">Learned skills</h3>
            <p className="font-mono text-xs text-on-surface-variant">{currentMission.config.newKeys.join(' · ')}</p>
          </section>
        )}
        <p className="mt-3 text-xs text-on-surface-variant">
          Mission replay is available in the debrief after submission.
        </p>
        <div className="mt-3 flex justify-end">
          <button
            type="button"
            className="min-h-11 px-3 border border-outline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--tertiary-container)]"
            onClick={() => dialog.current?.close()}
          >
            Close (Esc)
          </button>
        </div>
      </dialog>
    </div>
  );
};
