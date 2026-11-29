import assert from 'node:assert/strict';
import test from 'node:test';
import fc from 'fast-check';
import { EditorState } from '@codemirror/state';
import { STATIC_MISSIONS } from '../data/constants_static.ts';
import { validateTasks } from './validateTasks.ts';
import {
  getEditorSnapshot,
  getVimModeName,
  isWindowCommand,
  missingEditFor,
  newlyCompletedTasks,
  nextObjectiveFor,
  recordKeystroke,
  recordNormalKey,
  updateGameState,
} from './editorState.ts';

const event = (key, extra = {}) => ({ key, ctrlKey: false, metaKey: false, altKey: false, ...extra });
const state = { status: 'PLAYING', message: '', keystrokeCount: 0 };
const cursor = { x: 1, y: 0 };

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

test('starting Visual on the last character of ECHO credits the selection', () => {
  const mission = STATIC_MISSIONS[4];
  const doc = mission.initialText.join('\n');
  const end = doc.indexOf('ECHO') + 'ECHO'.length;
  const state = EditorState.create({ doc, selection: { anchor: end - 1, head: end } });
  const snapshot = getEditorSnapshot({ state }, { line: 6, ch: 11 });
  const objective = { ...mission.tasks[4], completed: false };

  assert.equal(validateTasks([objective], { ...snapshot, mode: 'VISUAL', keys: ['v'] })[0].completed, true);
});

test('mode reporting prioritizes the command line and distinguishes Visual Line', () => {
  assert.equal(getVimModeName(true, { insertMode: true }), 'COMMAND');
  assert.equal(getVimModeName(false, { insertMode: true }), 'INSERT');
  assert.equal(getVimModeName(false, { visualMode: true, visualLine: true }), 'VISUAL_LINE');
  assert.equal(getVimModeName(false, { visualMode: true }), 'VISUAL');
  assert.equal(getVimModeName(false), 'NORMAL');
});

test('only a complete write submits the mission', () => {
  assert.equal(updateGameState(state, cursor, 'NORMAL', ':w', undefined, false).status, 'SUCCESS');
  assert.equal(updateGameState(state, cursor, 'NORMAL', ':w', 'Open help.', false).status, 'PLAYING');
  assert.equal(updateGameState(state, cursor, 'NORMAL', ':help nvim', undefined, true).status, 'PLAYING');
});

test('an early write points to the current objective and clears when the player advances', () => {
  const incomplete = updateGameState(state, cursor, 'NORMAL', ':w', 'Open help.', false);
  assert.equal(incomplete.message, 'Draft saved. Open help.');
  assert.doesNotMatch(incomplete.message, /Next:/);
  assert.equal(updateGameState(incomplete, cursor, 'NORMAL', undefined, 'Open help.', false).message, incomplete.message);
  assert.equal(updateGameState(incomplete, cursor, 'NORMAL', ':help nvim', 'Close help.', true).message, '');
});

test('a write after timeout preserves the failure reason', () => {
  const timedOut = { ...state, status: 'GAMEOVER', message: 'CONNECTION TIMEOUT' };
  const result = updateGameState(timedOut, cursor, 'NORMAL', ':w', 'Close help.', false);
  assert.equal(result.message, timedOut.message);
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
  const normalKey = fc.record({
    key: fc.constantFrom('x', 'u', '.', 'D', 'w'),
    ctrlKey: fc.boolean(),
  });
  fc.assert(fc.property(
    fc.array(normalKey, { minLength: 101, maxLength: 150 }),
    fc.array(keyEvent, { maxLength: 80 }),
    (normalKeys, mixedKeys) => {
      const events = [...normalKeys.map(item => ({ ...event(item.key, item), insert: false, dialog: false })), ...mixedKeys];
      const keys = [];
      for (const item of events) recordNormalKey(keys, item, item.insert, item.dialog);
      const expected = events
        .filter(item => !item.insert && !item.dialog && !item.metaKey && !item.altKey)
        .map(item => item.ctrlKey ? `Ctrl-${item.key.toLowerCase()}` : item.key)
        .slice(-100);
      assert.deepEqual(keys, expected);
    },
  ), { seed: 20261128, numRuns: 200 });
});

test('mission submission transitions hold for arbitrary commands and prior states', () => {
  fc.assert(fc.property(
    fc.constantFrom('PLAYING', 'SUCCESS', 'LANDING', 'GAMEOVER', 'BRIEFING', 'CHAPTER_COMPLETE'),
    fc.oneof(fc.constantFrom(':w', ':wq', undefined), fc.string()),
    fc.boolean(),
    (status, command, allDone) => {
      const result = updateGameState({ ...state, status }, cursor, 'NORMAL', command, allDone ? undefined : 'Close help.', false);
      assert.equal(result.status, status === 'PLAYING' && command === ':w' && allDone ? 'SUCCESS' : status);
    },
  ), { seed: 20261129, numRuns: 200 });
});

test('arbitrary keystroke counts enforce only the configured boundary', () => {
  fc.assert(fc.property(
    fc.nat(50), fc.option(fc.nat(50), { nil: undefined }),
    (count, maximum) => {
      const result = recordKeystroke({ ...state, keystrokeCount: count }, maximum);
      const exceeded = maximum !== undefined && count + 1 > maximum;
      assert.equal(result.keystrokeCount, count + 1);
      assert.equal(result.status, exceeded ? 'GAMEOVER' : 'PLAYING');
      assert.equal(result.message, exceeded ? 'KEYSTROKE LIMIT EXCEEDED' : '');
    },
  ), { seed: 20261133, numRuns: 200 });
});

test('missingEditFor reports the unmet guided edit', () => {
  assert.equal(missingEditFor(undefined, new Set()), undefined);
  assert.equal(missingEditFor('dd', new Set()), 'dd');
  assert.equal(missingEditFor('dd', new Set(['dd'])), undefined);
  assert.equal(missingEditFor('r', new Set(['r'])), 'Insert mode');
  assert.equal(missingEditFor('r', new Set(['r', 'insert'])), undefined);
  assert.equal(missingEditFor('r', new Set()), 'r');
});

test('nextObjectiveFor picks the write-time objective', () => {
  const tasks = [{ type: 'contains', value: 'x', description: 'first', completed: false }];
  const ready = { ready: true, feedback: '', steps: [] };
  assert.equal(nextObjectiveFor('x', ready, tasks, undefined, undefined), undefined);
  assert.equal(nextObjectiveFor(':w', undefined, tasks, undefined, undefined), 'first');
  assert.equal(nextObjectiveFor(':w', { ready: false, feedback: '', steps: [] }, tasks, undefined, undefined), 'Keep editing the current draft, then write again.');
  assert.equal(nextObjectiveFor(':w', ready, tasks, 'dd', undefined), 'AETHELGARD: demonstrate dd on the designated edit before submitting.');
  assert.equal(nextObjectiveFor(':w', ready, tasks, undefined, 'Finish the guided action.'), 'Finish the guided action.');
  assert.equal(nextObjectiveFor(':w', ready, tasks, 'dd', 'Finish the guided action.'), 'AETHELGARD: demonstrate dd on the designated edit before submitting.');
  assert.equal(nextObjectiveFor(':w', ready, tasks, undefined, undefined), undefined);
});

test('newlyCompletedTasks returns only tasks completed since last snapshot', () => {
  const prev = [{ type: 'contains', value: 'x', description: 'a', completed: false }, { type: 'contains', value: 'y', description: 'b', completed: true }];
  const next = [{ type: 'contains', value: 'x', description: 'a', completed: true }, { type: 'contains', value: 'y', description: 'b', completed: true }];
  assert.deepEqual(newlyCompletedTasks(prev, next).map(t => t.description), ['a']);
  assert.deepEqual(newlyCompletedTasks(next, next), []);
});

test('getEditorSnapshot without visualHead uses selection head', () => {
  const state = EditorState.create({ doc: 'hello\nworld', selection: { anchor: 8 } });
  assert.deepEqual(getEditorSnapshot({ state }).cursor, { x: 2, y: 1 });
});
