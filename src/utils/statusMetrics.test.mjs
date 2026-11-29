import assert from 'node:assert/strict';
import test from 'node:test';
import { statusMetrics } from './statusMetrics.ts';

const gameState = overrides => ({
  attemptId: 1,
  currentMissionIndex: 0,
  mode: 'NORMAL',
  cursor: { x: 2, y: 4 },
  message: '',
  status: 'PLAYING',
  timeLeft: null,
  keystrokeCount: 0,
  ...overrides,
});

test('statusMetrics renders mode, cursor, and status labels', () => {
  const metrics = statusMetrics(gameState({ mode: 'VISUAL_LINE', status: 'CHAPTER_COMPLETE' }));
  assert.equal(metrics.modeLabel, '-- VISUAL LINE --');
  assert.equal(metrics.cursor, 'LINE: 5 COL: 3');
  assert.equal(metrics.statusLabel, 'CHAPTER COMPLETE');
  assert.equal(metrics.keyLabel, null);
  assert.equal(metrics.timeLabel, null);
});

test('statusMetrics flags low budgets and low time without changing counts', () => {
  const metrics = statusMetrics(gameState({ keystrokeCount: 16, timeLeft: 15 }), 20);
  assert.equal(metrics.keyLabel, 'LOW BUDGET · KEYS LEFT: 4');
  assert.equal(metrics.keyTone, 'text-secondary');
  assert.equal(metrics.keyAnnouncement, 'Keystroke budget low.');
  assert.equal(metrics.timeLabel, 'LOW TIME · TIME LEFT: 15s');
  assert.equal(metrics.timeTone, 'text-secondary');
  assert.equal(metrics.timeAnnouncement, '15 seconds or less remaining.');
});

test('statusMetrics keeps healthy budgets active and clamps exhausted keys', () => {
  const metrics = statusMetrics(gameState({ keystrokeCount: 2, timeLeft: 90 }), 20);
  assert.equal(metrics.keyLabel, 'KEYS LEFT: 18');
  assert.equal(metrics.keyTone, 'text-on-surface');
  assert.equal(metrics.keyAnnouncement, '');
  assert.equal(metrics.timeLabel, 'TIME LEFT: 90s');
  assert.equal(statusMetrics(gameState({ keystrokeCount: 25 }), 20).keyLabel, 'LOW BUDGET · KEYS LEFT: 0');
});
