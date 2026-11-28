import assert from 'node:assert/strict';
import test from 'node:test';
import { validateTasks } from './validateTasks.ts';
import fc from 'fast-check';
import { STATIC_LEVELS } from '../data/constants_static.ts';

const task = (type, value, extra = {}) => ({
  description: 'objective', type, completed: false, ...(value === undefined ? {} : { value }), ...extra,
});
const snapshot = { text: ['// Agent Echo', 'next'], cursor: { x: 3, y: 0 }, keys: [] };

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
  assert.ok(validateTasks(result, { ...snapshot, text: ['different'] }).every(item => item.completed));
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
      const state = { text, cursor: { x: 0, y: 0 }, keys: [] };
      const [contains] = validateTasks([task('contains', target)], state);
      const [missing] = validateTasks([task('missing', target)], state);
      assert.equal(contains.completed, text.join('\n').includes(target));
      assert.equal(missing.completed, !contains.completed);
    },
  ), { seed: 20261127, numRuns: 200 });
});

test('the first mission distinguishes opening help from closing it', () => {
  const objectives = STATIC_LEVELS[1].tasks.slice(0, 2).map(item => ({ ...item, completed: false }));
  const context = { text: STATIC_LEVELS[1].initialText, cursor: { x: 0, y: 0 }, keys: [] };
  assert.deepEqual(validateTasks(objectives, { ...context, command: ':q' }).map(item => item.completed), [false, false]);
  const opened = validateTasks(objectives, { ...context, command: ':help nvim' });
  assert.deepEqual(opened.map(item => item.completed), [true, false]);
  assert.deepEqual(validateTasks(opened, { ...context, command: ':q' }).map(item => item.completed), [true, true]);
});

test('level 1 cursor on STATUS does not complete early before prior objectives finish', () => {
  const objectives = STATIC_LEVELS[1].tasks.map(item => ({ ...item, completed: false }));
  const statusLineIndex = STATIC_LEVELS[1].initialText.findIndex(line => line.includes('STATUS'));
  const statusCol = STATIC_LEVELS[1].initialText[statusLineIndex].indexOf('STATUS');
  const statusContext = {
    text: STATIC_LEVELS[1].initialText,
    cursor: { x: statusCol, y: statusLineIndex },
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
    text: STATIC_LEVELS[1].initialText,
    cursor: { x: traceCol, y: traceLineIndex },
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
  const original = STATIC_LEVELS[3].initialText;
  const corrected = original.map(line => line === 'critical_flag=11' ? 'critical_flag=1' : line);
  const cursor = { x: 'critical_flag=1'.length - 1, y: 4 };
  const initial = validateTasks(objectives, { text: original, cursor, keys: [] });
  assert.deepEqual(initial.map(item => item.completed), [false, false, false]);
  const deleted = validateTasks(initial, { text: corrected, cursor, keys: ['x'] });
  assert.deepEqual(deleted.map(item => item.completed), [true, false, false]);
  const undone = validateTasks(deleted, { text: original, cursor, keys: ['x', 'u'] });
  assert.deepEqual(undone.map(item => item.completed), [true, true, false]);
  const afterRedo = { cursor: { x: 'critical_flag=1'.length, y: 4 }, keys: ['x', 'u', 'Ctrl-r'] };
  assert.equal(validateTasks(undone, { text: original, ...afterRedo })[2].completed, false);
  const redone = validateTasks(undone, { text: corrected, ...afterRedo });
  assert.deepEqual(redone.map(item => item.completed), [true, true, true]);
});

test('the timestamp and yanks require the intended location', () => {
  const timestamp = { ...STATIC_LEVELS[2].tasks[2], completed: false };
  assert.equal(validateTasks([timestamp], { ...snapshot, text: ['// TIMESTAMP', 'elsewhere', 'COMMAND: BYPASS_AUTH'], keys: ['O'] })[0].completed, false);
  assert.equal(validateTasks([timestamp], { ...snapshot, text: ['// TIMESTAMP', 'COMMAND: BYPASS_AUTH'], keys: ['O'] })[0].completed, true);

  const primaryYank = { ...STATIC_LEVELS[4].tasks[0], completed: false };
  const context = { text: STATIC_LEVELS[4].initialText, keys: ['y', 'y'] };
  assert.equal(validateTasks([primaryYank], { ...context, cursor: { x: 0, y: 2 } })[0].completed, false);
  assert.equal(validateTasks([primaryYank], { ...context, cursor: { x: 0, y: 1 } })[0].completed, true);
});

test('removing a daemon line requires removing the entire line', () => {
  const objective = { ...STATIC_LEVELS[3].tasks[4], completed: false };
  const text = STATIC_LEVELS[3].initialText;
  const context = { cursor: { x: 0, y: 1 }, keys: ['d', 'd'] };
  assert.equal(validateTasks([objective], { ...context, text: text.map(line => line.replace('X-DELETE-ME-X', 'X-DELETE-ME')) })[0].completed, false);
  assert.equal(validateTasks([objective], { ...context, text: text.filter(line => line !== 'X-DELETE-ME-X') })[0].completed, true);
});

test('repeat and Visual objectives require both the key and its target', () => {
  const repeat = { ...STATIC_LEVELS[3].tasks[3], completed: false };
  const original = STATIC_LEVELS[3].initialText;
  const corrected = original.map(line => line === 'reserve_flag=[11]' ? 'reserve_flag=[1]' : line);
  const repeatContext = { cursor: { x: 'reserve_flag=[1'.length, y: 5 }, keys: ['.'] };
  assert.equal(validateTasks([repeat], { ...repeatContext, text: original })[0].completed, false);
  assert.equal(validateTasks([repeat], { ...repeatContext, text: corrected, keys: [] })[0].completed, false);
  assert.equal(validateTasks([repeat], { ...repeatContext, text: corrected })[0].completed, true);

  const visual = { ...STATIC_LEVELS[4].tasks[4], completed: false };
  const context = { text: STATIC_LEVELS[4].initialText, keys: ['v'] };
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
      const first = line.indexOf(target);
      const last = line.lastIndexOf(target);
      const objective = task('cursor_on', target);
      for (const x of [first, first + target.length - 1, last, last + target.length - 1]) {
        assert.equal(validateTasks([objective], { ...snapshot, text: [line], cursor: { x, y: 0 } })[0].completed, true);
      }
      for (const x of [0, last + target.length, line.length]) {
        assert.equal(validateTasks([objective], { ...snapshot, text: [line], cursor: { x, y: 0 } })[0].completed, false);
      }
    },
  ), { seed: 20261134, numRuns: 200 });
});
