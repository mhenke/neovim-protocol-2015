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
    currentMissionIndex: 0,
    mode: 'NORMAL',
    cursor: { x: 2, y: 1 },
    message: '',
    status: 'PLAYING',
    timeLeft: null,
    keystrokeCount: 12,
  },
  mission: {
    id: 1,
    tasks: [{ type: 'contains', value: 'x', description: 'Removed the job.', completed: true }],
    observed: ['dd'],
  },
  editor: {
    attemptId: 3,
    missionId: 1,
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
  caseFile: [{ missionId: 1, objective: 'Clear the stalled print queue.', evidence: ['Rook’s field note'] }],
};

test('session storage round-trips a playable attempt', () => {
  globalThis.localStorage = new MemoryStorage();
  saveSession(session);
  assert.deepEqual(loadSession(), session);
});

test('session storage accepts old saves and ignores a malformed case file', () => {
  globalThis.localStorage = new MemoryStorage();
  const { caseFile, ...withoutCaseFile } = session;
  saveSession(withoutCaseFile);
  assert.deepEqual(loadSession(), withoutCaseFile);

  localStorage.setItem('neovim-protocol-2015-session-v1', JSON.stringify({
    ...session,
    caseFile: { id: 'mission-1', description: 'Not an array' },
  }));
  assert.deepEqual(loadSession(), withoutCaseFile);
});

test('session storage resumes saves written with level and episode keys', () => {
  globalThis.localStorage = new MemoryStorage();
  const legacy = {
    ...session,
    gameState: { ...session.gameState, currentLevelIndex: session.gameState.currentMissionIndex, status: 'EPISODE_COMPLETE' },
    level: session.mission,
    editor: { ...session.editor, levelId: session.editor.missionId },
  };
  delete legacy.gameState.currentMissionIndex;
  delete legacy.mission;
  delete legacy.editor.missionId;
  localStorage.setItem('neovim-protocol-2015-session-v1', JSON.stringify(legacy));
  const restored = loadSession();
  assert.equal(restored.mission.id, 1);
  assert.equal(restored.gameState.currentMissionIndex, 0);
  assert.equal(restored.gameState.status, 'CHAPTER_COMPLETE');
  assert.equal(restored.editor.missionId, 1);
});

test('session storage keeps playing when storage writes are blocked', () => {
  globalThis.localStorage = {
    getItem: () => null,
    setItem: () => { throw new Error('storage blocked'); },
  };
  assert.doesNotThrow(() => saveSession(session));
});

test('session storage ignores corrupt and mismatched attempts', () => {
  globalThis.localStorage = new MemoryStorage();
  localStorage.setItem('neovim-protocol-2015-session-v1', '{broken');
  assert.equal(loadSession(), null);

  saveSession({ ...session, gameState: { ...session.gameState, attemptId: 4 } });
  assert.equal(loadSession(), null);
});
