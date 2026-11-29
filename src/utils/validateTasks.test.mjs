import assert from 'node:assert/strict';
import test from 'node:test';
import { Text } from '@codemirror/state';
import { validateTasks } from './validateTasks.ts';
import fc from 'fast-check';
import { STATIC_LEVELS } from '../data/constants_static.ts';

const task = (type, value, extra = {}) => ({
  description: 'objective', type, completed: false, ...(value === undefined ? {} : { value }), ...extra,
});
const snapshot = { doc: Text.of(['// Agent Echo', 'next']), cursor: { x: 3, y: 0 }, mode: 'NORMAL', keys: [] };

test('a motion objective requires both the ordered keys and the target position', () => {
  const objective = task('verify_key_sequence', undefined, {
    expectedKeySequence: ['j', 'l', 'l', 'l'],
    target: { kind: 'cursor', value: 'Agent' },
  });
  assert.equal(validateTasks([objective], { ...snapshot, keys: ['l', 'j', 'l', 'l'] })[0].completed, false);
  assert.equal(validateTasks([objective], { ...snapshot, cursor: { x: 0, y: 0 }, keys: ['j', 'l', 'l', 'l'] })[0].completed, false);
  assert.equal(validateTasks([objective], { ...snapshot, keys: ['j', 'l', 'l', 'l'] })[0].completed, true);
});

test('objectives check the whole buffer and completed actions stay completed', () => {
  const objectives = [task('contains', 'Echo\nnext'), task('missing', 'absent'), task('run_command', ':w')];
  const result = validateTasks(objectives, { ...snapshot, command: ':w' });
  assert.deepEqual(result.map(item => item.completed), [true, true, true]);
  assert.ok(validateTasks(result, { ...snapshot, doc: Text.of(['different']) }).every(item => item.completed));
});

test('an Ex command objective is not satisfied by typing its characters in the buffer', () => {
  const objective = task('run_command', ':w');
  assert.equal(validateTasks([objective], { ...snapshot, keys: [':', 'w'] })[0].completed, false);
  assert.equal(validateTasks([objective], { ...snapshot, command: ':w' })[0].completed, true);
});

test('a command-and-cursor objective requires both an executed command and its target', () => {
  const objective = task('command_and_cursor_on', 'Agent', { command: [':e next.log', ':e main.log'] });
  assert.equal(validateTasks([objective], snapshot)[0].completed, false);
  assert.equal(validateTasks([objective], { ...snapshot, command: ':e next.log', cursor: { x: 0, y: 0 } })[0].completed, false);
  assert.equal(validateTasks([objective], { ...snapshot, command: ':e next.log' })[0].completed, true);
});

test('contains and missing objectives agree with the current file contents', () => {
  const fragment = fc.array(fc.constantFrom('A', 'B', ' '), { maxLength: 12 }).map(chars => chars.join(''));
  fc.assert(fc.property(
    fc.array(fragment, { minLength: 1, maxLength: 6 }),
    fc.array(fc.constantFrom('A', 'B', ' '), { minLength: 1, maxLength: 5 }).map(chars => chars.join('')),
    (text, target) => {
      const state = { doc: Text.of(text), cursor: { x: 0, y: 0 }, mode: 'NORMAL', keys: [] };
      const [contains] = validateTasks([task('contains', target)], state);
      const [missing] = validateTasks([task('missing', target)], state);
      assert.equal(contains.completed, text.join('\n').includes(target));
      assert.equal(missing.completed, !contains.completed);
    },
  ), { seed: 20261127, numRuns: 200 });
});

test('the first mission distinguishes opening help from closing it', () => {
  const objectives = STATIC_LEVELS[1].tasks.slice(0, 2).map(item => ({ ...item, completed: false }));
  const context = { ...snapshot, doc: Text.of(STATIC_LEVELS[1].initialText), cursor: { x: 0, y: 0 } };
  assert.deepEqual(validateTasks(objectives, { ...context, command: ':q' }).map(item => item.completed), [false, false]);
  for (const command of [':help', ':help nvim']) {
    const opened = validateTasks(objectives, { ...context, command });
    assert.deepEqual(opened.map(item => item.completed), [true, false]);
    assert.deepEqual(validateTasks(opened, { ...context, command: ':q' }).map(item => item.completed), [true, true]);
  }
});

test('the handshake credits the edit only after returning to Normal mode', () => {
  const objective = { ...STATIC_LEVELS[1].tasks[2], completed: false };
  const typed = { ...snapshot, doc: Text.of(['// GHOST ONLINE']), cursor: { x: 14, y: 0 }, mode: 'INSERT' };

  assert.equal(validateTasks([objective], typed)[0].completed, false);
  assert.equal(validateTasks([objective], { ...typed, mode: 'NORMAL' })[0].completed, true);
  assert.equal(validateTasks([objective], snapshot)[0].completed, false);
});

test('the split lesson accepts the browser-safe Ex command only after opening the split', () => {
  const mission = STATIC_LEVELS[11];
  const objectives = mission.tasks.map(item => ({ ...item, completed: false }));
  const context = { ...snapshot, doc: Text.of(mission.initialText), cursor: { x: 0, y: 0 } };

  assert.equal(validateTasks(objectives, { ...context, command: ':wincmd h' })[1].completed, false);
  const opened = validateTasks(objectives, { ...context, command: ':vs credentials.cfg' });
  assert.equal(validateTasks(opened, { ...context, command: ':wincmd l' })[1].completed, false);
  assert.equal(validateTasks(opened, { ...context, command: ':wincmd h' })[1].completed, true);
});

test('level 1 cursor on STATUS does not complete early before prior objectives finish', () => {
  const objectives = STATIC_LEVELS[1].tasks.map(item => ({ ...item, completed: false }));
  const doc = Text.of(STATIC_LEVELS[1].initialText);
  const statusLineIndex = STATIC_LEVELS[1].initialText.findIndex(line => line.includes('STATUS'));
  const statusCol = STATIC_LEVELS[1].initialText[statusLineIndex].indexOf('STATUS');
  const statusContext = {
    doc,
    cursor: { x: statusCol, y: statusLineIndex },
    mode: 'NORMAL',
    keys: [],
  };

  const whileEarlierIncomplete = validateTasks(objectives, statusContext);
  assert.equal(whileEarlierIncomplete[4].completed, false);
  assert.equal(whileEarlierIncomplete, objectives);

  const afterPriorComplete = objectives.map((item, index) => (index < 4 ? { ...item, completed: true } : item));
  const completed = validateTasks(afterPriorComplete, statusContext);
  assert.equal(completed[4].completed, true);
  assert.equal(completed[5].completed, false);

  const traceLineIndex = STATIC_LEVELS[1].initialText.findIndex(line => line.includes('RD_SECTOR_TRACE'));
  const traceCol = STATIC_LEVELS[1].initialText[traceLineIndex].indexOf('RD_SECTOR_TRACE');
  const traceContext = {
    doc,
    cursor: { x: traceCol, y: traceLineIndex },
    mode: 'NORMAL',
    keys: [],
  };
  assert.equal(validateTasks(objectives, traceContext)[5].completed, false);
  const afterFiveComplete = objectives.map((item, index) => (index < 5 ? { ...item, completed: true } : item));
  assert.equal(validateTasks(afterFiveComplete, traceContext)[5].completed, true);
});

test('already-satisfied buffer edits cascade once earlier objectives finish', () => {
  const objectives = [
    task('run_command', ':w'),
    task('contains', 'Agent'),
    task('missing', 'absent'),
    task('cursor_on', 'next'),
  ];
  assert.deepEqual(validateTasks(objectives, snapshot).map(item => item.completed), [false, false, false, false]);
  assert.deepEqual(
    validateTasks(objectives, { ...snapshot, command: ':w' }).map(item => item.completed),
    [true, true, true, false],
  );
});

test('the editing lesson checks the corrected flag, undo, and redo in order', () => {
  const objectives = STATIC_LEVELS[3].tasks.slice(0, 3).map(item => ({ ...item, completed: false }));
  const text = STATIC_LEVELS[3].initialText;
  const original = Text.of(text);
  const corrected = Text.of(text.map(line => line === 'critical_flag=11' ? 'critical_flag=1' : line));
  const cursor = { x: 'critical_flag=1'.length - 1, y: 4 };
  const initial = validateTasks(objectives, { ...snapshot, doc: original, cursor });
  assert.deepEqual(initial.map(item => item.completed), [false, false, false]);
  const deleted = validateTasks(initial, { ...snapshot, doc: corrected, cursor, keys: ['x'] });
  assert.deepEqual(deleted.map(item => item.completed), [true, false, false]);
  const undone = validateTasks(deleted, { ...snapshot, doc: original, cursor, keys: ['x', 'u'] });
  assert.deepEqual(undone.map(item => item.completed), [true, true, false]);
  const afterRedo = { cursor: { x: 'critical_flag=1'.length, y: 4 }, mode: 'NORMAL', keys: ['x', 'u', 'Ctrl-r'] };
  assert.equal(validateTasks(undone, { doc: original, ...afterRedo })[2].completed, false);
  const redone = validateTasks(undone, { doc: corrected, ...afterRedo });
  assert.deepEqual(redone.map(item => item.completed), [true, true, true]);
});

test('the timestamp and yanks require the intended location', () => {
  const timestamp = { ...STATIC_LEVELS[2].tasks[2], completed: false };
  assert.equal(validateTasks([timestamp], { ...snapshot, doc: Text.of(['// TIMESTAMP', 'elsewhere', 'COMMAND: BYPASS_AUTH']), keys: ['O'] })[0].completed, false);
  assert.equal(validateTasks([timestamp], { ...snapshot, doc: Text.of(['// TIMESTAMP', 'COMMAND: BYPASS_AUTH']), keys: ['O'] })[0].completed, true);

  const primaryYank = { ...STATIC_LEVELS[4].tasks[0], completed: false };
  const context = { ...snapshot, doc: Text.of(STATIC_LEVELS[4].initialText), keys: ['y', 'y'] };
  assert.equal(validateTasks([primaryYank], { ...context, cursor: { x: 0, y: 2 } })[0].completed, false);
  assert.equal(validateTasks([primaryYank], { ...context, cursor: { x: 0, y: 1 } })[0].completed, true);
});

test('removing a daemon line requires removing the entire line', () => {
  const objective = { ...STATIC_LEVELS[3].tasks[4], completed: false };
  const text = STATIC_LEVELS[3].initialText;
  const context = { ...snapshot, cursor: { x: 0, y: 1 }, keys: ['d', 'd'] };
  assert.equal(validateTasks([objective], { ...context, doc: Text.of(text.map(line => line.replace('X-DELETE-ME-X', 'X-DELETE-ME'))) })[0].completed, false);
  assert.equal(validateTasks([objective], { ...context, doc: Text.of(text.filter(line => line !== 'X-DELETE-ME-X')) })[0].completed, true);
});

test('repeat and Visual objectives require both the key and its target', () => {
  const repeat = { ...STATIC_LEVELS[3].tasks[3], completed: false };
  const text = STATIC_LEVELS[3].initialText;
  const original = Text.of(text);
  const corrected = Text.of(text.map(line => line === 'reserve_flag=[11]' ? 'reserve_flag=[1]' : line));
  const repeatContext = { ...snapshot, cursor: { x: 'reserve_flag=[1'.length, y: 5 }, keys: ['.'] };
  assert.equal(validateTasks([repeat], { ...repeatContext, doc: original })[0].completed, false);
  assert.equal(validateTasks([repeat], { ...repeatContext, doc: corrected, keys: [] })[0].completed, false);
  assert.equal(validateTasks([repeat], { ...repeatContext, doc: corrected })[0].completed, true);

  const visual = { ...STATIC_LEVELS[4].tasks[4], completed: false };
  const context = { ...snapshot, doc: Text.of(STATIC_LEVELS[4].initialText), mode: 'VISUAL', keys: ['v'] };
  assert.equal(validateTasks([visual], { ...context, cursor: { x: 0, y: 8 } })[0].completed, false);
  assert.equal(validateTasks([visual], { ...context, cursor: { x: 'signal: '.length, y: 8 } })[0].completed, true);
});

test('key-sequence objectives match arbitrary exact suffixes only', () => {
  const keys = fc.array(fc.constantFrom('x', 'u', '.'), { minLength: 1, maxLength: 8 });
  fc.assert(fc.property(keys, keys, (prefix, expected) => {
    const objective = task('verify_key_sequence', undefined, { expectedKeySequence: expected });
    assert.equal(validateTasks([objective], { ...snapshot, keys: [...prefix, ...expected] })[0].completed, true);
    assert.equal(validateTasks([objective], { ...snapshot, keys: [...prefix, ...expected, 'j'] })[0].completed, false);
  }), { seed: 20261130, numRuns: 200 });
});

test('cursor objectives accept every occurrence and reject positions outside them', () => {
  fc.assert(fc.property(
    fc.constantFrom('ERROR', 'TRACE', 'WARN'),
    fc.array(fc.constantFrom('a', 'b', ' '), { maxLength: 12 }),
    (target, filler) => {
      const line = `>${target} ${filler.join('')} ${target}<`;
      const doc = Text.of([line]);
      const first = line.indexOf(target);
      const last = line.lastIndexOf(target);
      const objective = task('cursor_on', target);
      for (const x of [first, first + target.length - 1, last, last + target.length - 1]) {
        assert.equal(validateTasks([objective], { ...snapshot, doc, cursor: { x, y: 0 } })[0].completed, true);
      }
      for (const x of [0, last + target.length, line.length]) {
        assert.equal(validateTasks([objective], { ...snapshot, doc, cursor: { x, y: 0 } })[0].completed, false);
      }
    },
  ), { seed: 20261134, numRuns: 200 });
});
