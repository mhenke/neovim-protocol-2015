import assert from 'node:assert/strict';
import test from 'node:test';
import { loadSession, saveSession } from './sessionStorage.ts';

class MemoryStorage {
  #values = new Map();
  getItem(key) { return this.#values.get(key) ?? null; }
  setItem(key, value) { this.#values.set(key, String(value)); }
  removeItem(key) { this.#values.delete(key); }
}

const session = {
  version: 1,
  gameState: {
    attemptId: 3,
    currentLevelIndex: 0,
    mode: 'NORMAL',
    cursor: { x: 2, y: 1 },
    message: '',
    status: 'PLAYING',
    timeLeft: null,
    keystrokeCount: 12,
  },
  level: {
    id: 1,
    tasks: [{ type: 'contains', value: 'x', description: 'Removed the job.', completed: true }],
    observed: ['dd'],
  },
  editor: {
    attemptId: 3,
    levelId: 1,
    files: { saved: { 'print.queue': '# queue' }, buffers: {} },
    mainFile: 'print.queue',
    mainText: '# queue',
    splitFile: null,
    splitText: null,
    keys: ['j', 'd', 'd'],
    observed: ['dd'],
    guideProgress: { 'help:rook': 1 },
    draft: { ready: false, feedback: '', steps: [] },
    outcome: { ready: false, feedback: '', steps: [] },
    tasks: [{ type: 'contains', value: 'x', description: 'Removed the job.', completed: true }],
  },
};

test('session storage round-trips a playable attempt', () => {
  globalThis.localStorage = new MemoryStorage();
  saveSession(session);
  assert.deepEqual(loadSession(), session);
});

test('session storage ignores corrupt and mismatched attempts', () => {
  globalThis.localStorage = new MemoryStorage();
  localStorage.setItem('neovim-protocol-2015-session-v1', '{broken');
  assert.equal(loadSession(), null);

  saveSession({ ...session, gameState: { ...session.gameState, attemptId: 4 } });
  assert.equal(loadSession(), null);
});
