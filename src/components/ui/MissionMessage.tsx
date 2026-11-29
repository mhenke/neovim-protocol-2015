import React from 'react';
import type { MissionMessageData } from '../../types';

interface MissionMessageProps {
  message: string | MissionMessageData;
  className?: string;
}

/**
 * Renders a mission message with a consistent 3-tier hierarchy:
 * 1. Amber system classification (what happened)
 * 2. Gray explanation (why it happened)
 * 3. Green recovery hint with keycaps (what to do next)
 *
 * Plain strings are rendered as-is for backward compatibility.
 */
export const MissionMessage: React.FC<MissionMessageProps> = ({ message, className = '' }) => {
  if (typeof message === 'string') {
    return <p className={`break-words text-sm text-on-surface ${className}`}>{message}</p>;
  }

  const { classification, explanation, recovery } = message;

  return (
    <div className={`break-words space-y-1 ${className}`}>
      <p className="font-mono text-sm font-bold text-secondary">{classification}</p>
      <p className="font-mono text-sm text-on-surface-variant">{explanation}</p>
      {recovery && (
        <>
          <div className="border-t border-outline/40 my-1" />
          <p className="font-mono text-sm text-primary-container">
            {renderRecovery(recovery)}
          </p>
        </>
      )}
    </div>
  );
};

/** Renders recovery text, turning `backtick` segments into keycaps. */
function renderRecovery(text: string): React.ReactNode {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      const key = part.slice(1, -1);
      return (
        <span
          key={i}
          className="mx-0.5 inline-block rounded-none border border-outline bg-surface-container-highest px-1.5 py-0.5 font-mono text-xs text-on-surface"
        >
          {key}
        </span>
      );
    }
    return <span key={i}>{part}</span>;
  });
};
