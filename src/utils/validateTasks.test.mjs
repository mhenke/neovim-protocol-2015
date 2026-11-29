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

test('the split lesson accepts the browser-safe Ex command only after opening the split', () => {
  const mission = STATIC_LEVELS[11];
  const objectives = mission.tasks.map(item => ({ ...item, completed: false }));
  const context = { ...snapshot, doc: Text.of(mission.initialText), cursor: { x: 0, y: 0 } };

  assert.equal(validateTasks(objectives, { ...context, command: ':wincmd h' })[1].completed, false);
  const opened = validateTasks(objectives, { ...context, command: ':vs credentials.cfg' });
  assert.equal(validateTasks(opened, { ...context, command: ':wincmd l' })[1].completed, false);
  assert.equal(validateTasks(opened, { ...context, command: ':wincmd h' })[1].completed, true);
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

test('line yanks require the intended location', () => {
  const primaryYank = { ...STATIC_LEVELS[4].tasks[0], completed: false };
  const context = { ...snapshot, doc: Text.of(STATIC_LEVELS[4].initialText), keys: ['y', 'y'] };
  assert.equal(validateTasks([primaryYank], { ...context, cursor: { x: 0, y: 2 } })[0].completed, false);
  assert.equal(validateTasks([primaryYank], { ...context, cursor: { x: 0, y: 1 } })[0].completed, true);
});

test('Visual objectives require the key and target', () => {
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
