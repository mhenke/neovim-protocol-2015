const modeLabels: Record<string, string> = {
  NORMAL: '-- NORMAL --',
  INSERT: '-- INSERT --',
  VISUAL: '-- VISUAL --',
  VISUAL_LINE: '-- VISUAL LINE --',
  COMMAND: '-- COMMAND --',
};

const statusLabels: Record<string, string> = {
  LANDING: 'INITIALIZING',
  BOOT: 'BOOT SEQUENCE',
  BRIEFING: 'BRIEFING',
  PLAYING: 'OPERATIONAL',
  SUCCESS: 'MISSION COMPLETE',
  GAMEOVER: 'SYSTEM FAILURE',
  CHAPTER_COMPLETE: 'CHAPTER COMPLETE',
};

const ACTIVE_TONE = 'text-on-surface';
const LOW_TONE = 'text-secondary';

interface StatusSource {
  mode: string;
  status: string;
  cursor: { x: number; y: number };
  keystrokeCount: number;
  timeLeft: number | null;
}

interface LimitMetrics {
  label: string | null;
  tone: string;
  announcement: string;
}

function limitMetrics(
  value: number | null,
  low: boolean,
  format: (value: number, low: boolean) => string,
  lowAnnouncement: string,
): LimitMetrics {
  if (value === null) return { label: null, tone: ACTIVE_TONE, announcement: '' };
  return {
    label: format(value, low),
    tone: low ? LOW_TONE : ACTIVE_TONE,
    announcement: low ? lowAnnouncement : '',
  };
}

function keyMetrics(source: StatusSource, keyLimit: number | undefined): LimitMetrics {
  if (keyLimit === undefined) return limitMetrics(null, false, () => '', '');
  const remaining = Math.max(0, keyLimit - source.keystrokeCount);
  return limitMetrics(remaining, remaining <= 5,
    (value, low) => `${low ? 'LOW BUDGET · ' : ''}KEYS LEFT: ${value}`, 'Keystroke budget low.');
}

function timeMetrics(source: StatusSource): LimitMetrics {
  return limitMetrics(source.timeLeft, source.timeLeft !== null && source.timeLeft <= 15,
    (value, low) => `${low ? 'LOW TIME · ' : ''}TIME LEFT: ${value}s`, '15 seconds or less remaining.');
}

export function statusMetrics(gameState: StatusSource, keyLimit?: number) {
  const keys = keyMetrics(gameState, keyLimit);
  const time = timeMetrics(gameState);
  return {
    modeLabel: modeLabels[gameState.mode] ?? gameState.mode,
    cursor: `LINE: ${gameState.cursor.y + 1} COL: ${gameState.cursor.x + 1}`,
    keyLabel: keys.label,
    keyTone: keys.tone,
    keyAnnouncement: keys.announcement,
    timeLabel: time.label,
    timeTone: time.tone,
    timeAnnouncement: time.announcement,
    statusLabel: statusLabels[gameState.status] ?? gameState.status,
  };
}
