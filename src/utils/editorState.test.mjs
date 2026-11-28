import assert from 'node:assert/strict';
import test from 'node:test';
import fc from 'fast-check';
import {
  getVimModeName,
  isWindowCommand,
  recordKeystroke,
  recordNormalKey,
  updateGameState,
} from './editorState.ts';

const event = (key, extra = {}) => ({ key, ctrlKey: false, metaKey: false, altKey: false, ...extra });
const state = { status: 'PLAYING', message: '', keystrokeCount: 0, lastExecutedCommand: null };
const snapshot = { text: ['one', 'two'], cursor: { x: 1, y: 0 } };

test('normal-mode recording keeps command keys but ignores text entry and modified shortcuts', () => {
  const keys = [];
  recordNormalKey(keys, event('d'), false, false);
  recordNormalKey(keys, event('D', { ctrlKey: true }), false, false);
  recordNormalKey(keys, event('x'), true, false);
  recordNormalKey(keys, event('x'), false, true);
  recordNormalKey(keys, event('x', { metaKey: true }), false, false);
  assert.deepEqual(keys, ['d', 'Ctrl-d']);
  assert.equal(isWindowCommand(event('w', { ctrlKey: true }), false, false), true);
  assert.equal(isWindowCommand(event('w', { ctrlKey: true }), true, false), false);
});

test('mode reporting prioritizes the command line and distinguishes Visual Line', () => {
  assert.equal(getVimModeName(true, { insertMode: true }), 'COMMAND');
  assert.equal(getVimModeName(false, { insertMode: true }), 'INSERT');
  assert.equal(getVimModeName(false, { visualMode: true, visualLine: true }), 'VISUAL_LINE');
  assert.equal(getVimModeName(false, { visualMode: true }), 'VISUAL');
  assert.equal(getVimModeName(false), 'NORMAL');
});

test('only a complete write submits the mission', () => {
  const complete = updateGameState(state, snapshot, 'NORMAL', ':w', true);
  assert.equal(complete.status, 'SUCCESS');
  const incomplete = updateGameState(state, snapshot, 'NORMAL', ':w', false);
  assert.equal(incomplete.status, 'PLAYING');
  assert.match(incomplete.message, /OBJECTIVES INCOMPLETE/);
  assert.equal(updateGameState(state, snapshot, 'NORMAL', ':help nvim', true).status, 'PLAYING');
});

test('keystroke limits fail only after the configured maximum', () => {
  assert.equal(recordKeystroke({ ...state, keystrokeCount: 2 }, 3).status, 'PLAYING');
  const exceeded = recordKeystroke({ ...state, keystrokeCount: 3 }, 3);
  assert.equal(exceeded.status, 'GAMEOVER');
  assert.equal(exceeded.message, 'KEYSTROKE LIMIT EXCEEDED');
});

test('arbitrary input streams retain only the last 100 eligible Normal-mode keys', () => {
  const keyEvent = fc.record({
    key: fc.constantFrom('x', 'u', '.', 'D', 'w', ':', 'Enter'),
    ctrlKey: fc.boolean(),
    metaKey: fc.boolean(),
    altKey: fc.boolean(),
    insert: fc.boolean(),
    dialog: fc.boolean(),
  });
  fc.assert(fc.property(fc.array(keyEvent, { maxLength: 180 }), events => {
    const keys = [];
    for (const item of events) recordNormalKey(keys, item, item.insert, item.dialog);
    const expected = events
      .filter(item => !item.insert && !item.dialog && !item.metaKey && !item.altKey)
      .map(item => item.ctrlKey ? `Ctrl-${item.key.toLowerCase()}` : item.key)
      .slice(-100);
    assert.deepEqual(keys, expected);
  }), { seed: 20261128, numRuns: 200 });
});

test('mission submission transitions hold for arbitrary commands and prior states', () => {
  fc.assert(fc.property(
    fc.constantFrom('PLAYING', 'SUCCESS', 'LANDING'),
    fc.constantFrom(':w', ':wq', ':help nvim', ':e next.log', undefined),
    fc.boolean(),
    (status, command, allDone) => {
      const result = updateGameState({ ...state, status }, snapshot, 'NORMAL', command, allDone);
      assert.equal(result.status, status === 'PLAYING' && command === ':w' && allDone ? 'SUCCESS' : status);
      assert.equal(result.lastExecutedCommand, command ?? null);
    },
  ), { seed: 20261129, numRuns: 200 });
});
