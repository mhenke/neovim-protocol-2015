import assert from 'node:assert/strict';
import test from 'node:test';
import { Text } from '@codemirror/state';
import { validateTasks } from './validateTasks.ts';
import fc from 'fast-check';
import { STATIC_MISSIONS } from '../data/constants_static.ts';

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
  const mission = STATIC_MISSIONS[11];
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
  const primaryYank = { ...STATIC_MISSIONS[4].tasks[0], completed: false };
  const context = { ...snapshot, doc: Text.of(STATIC_MISSIONS[4].initialText), keys: ['y', 'y'] };
  assert.equal(validateTasks([primaryYank], { ...context, cursor: { x: 0, y: 2 } })[0].completed, false);
  assert.equal(validateTasks([primaryYank], { ...context, cursor: { x: 0, y: 1 } })[0].completed, true);
});

test('Visual objectives require the key and target', () => {
  const visual = { ...STATIC_MISSIONS[4].tasks[4], completed: false };
  const context = { ...snapshot, doc: Text.of(STATIC_MISSIONS[4].initialText), mode: 'VISUAL', keys: ['v'] };
  assert.equal(validateTasks([visual], { ...context, cursor: { x: 0, y: 6 } })[0].completed, false);
  assert.equal(validateTasks([visual], { ...context, cursor: { x: 'signal: '.length, y: 6 } })[0].completed, true);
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

const missionObjectives = id => STATIC_MISSIONS[id].tasks.map(item => ({ ...item, completed: false }));
const missionSnapshot = (id, lines = STATIC_MISSIONS[id].initialText, extra = {}) => ({
  doc: Text.of(lines), cursor: { x: 0, y: 0 }, mode: 'NORMAL', keys: [], ...extra,
});

test('relay configuration requires both copied keys in their labelled sections', () => {
  const initial = STATIC_MISSIONS[4].initialText;
  let objectives = missionObjectives(4);
  const step = (lines, cursor, keys = []) => {
    objectives = validateTasks(objectives, missionSnapshot(4, lines, { cursor, keys }));
  };
  step(initial, { x: 0, y: 1 }, ['y', 'y']);
  const primary = initial.toSpliced(6, 0, initial[1]);
  step(primary, { x: 0, y: 6 });
  step(primary, { x: 0, y: 2 }, ['y', 'y']);
  const both = primary.toSpliced(5, 0, primary[2]);
  step(both, { x: 0, y: 5 });
  step(both, { x: 'signal: '.length, y: 8 }, ['v']);
  step(both.map(line => line === 'relay: ' ? 'relay: ECHO' : line), { x: 0, y: 9 });
  assert.ok(objectives.every(item => item.completed));
});

test('firewall validation requires the policy itself to deny Watcher', () => {
  const initial = STATIC_MISSIONS[6].initialText;
  const wrong = initial.map(line => line.replace('<temporary>', 'deny').replace('delete_me and_space', ''));
  assert.equal(validateTasks(missionObjectives(6), missionSnapshot(6, wrong))[0].completed, false);
  const fixed = initial.map(line => line.replace('"policy": "allow"', '"policy": "deny"').replace('delete_me and_space', ''));
  assert.ok(validateTasks(missionObjectives(6), missionSnapshot(6, fixed)).every(item => item.completed));
});

test('centering is credited only on the error signature', () => {
  const objectives = missionObjectives(7).slice(1, 2);
  const context = missionSnapshot(7, STATIC_MISSIONS[7].initialText, { keys: ['z', 'z'] });
  assert.equal(validateTasks(objectives, context)[0].completed, false);
  assert.equal(validateTasks(objectives, { ...context, cursor: { x: 7, y: 21 } })[0].completed, true);
});

test('bracket inspection requires the percent motion on the opening parenthesis', () => {
  const objective = missionObjectives(9)[1];
  const context = missionSnapshot(9, STATIC_MISSIONS[9].targetText, { keys: ['%'] });
  assert.equal(validateTasks([objective], { ...context, cursor: { x: 0, y: 0 }, keys: [] })[0].completed, false);
  assert.equal(validateTasks([objective], { ...context, cursor: { x: 'process'.length, y: 0 } })[0].completed, true);
});

test('all hostile routines must be commented before the watchdog is disabled', () => {
  const partial = ['// security_daemon.js', '//   exec_purge();', 'exec_alert();', 'exec_lockdown();'];
  const objectives = missionObjectives(8);
  assert.equal(validateTasks(objectives, missionSnapshot(8, partial, { keys: ['V'] })).at(-1).completed, false);
  assert.ok(validateTasks(missionObjectives(8), missionSnapshot(8, STATIC_MISSIONS[8].targetText, { keys: ['V'] })).every(item => item.completed));
});

test('substitution preserves clean memory and produces both purged tokens', () => {
  const deleted = ['// memory_map.dat', 'TOKEN_CLEAN'];
  assert.equal(validateTasks(missionObjectives(13), missionSnapshot(13, deleted))[0].completed, false);
  assert.equal(validateTasks(missionObjectives(13), missionSnapshot(13, STATIC_MISSIONS[13].targetText))[0].completed, true);
});

test('the jump lesson requires marking, visiting the target, and returning', () => {
  let objectives = missionObjectives(14);
  const step = (y, keys = []) => {
    objectives = validateTasks(objectives, missionSnapshot(14, STATIC_MISSIONS[14].initialText, { cursor: { x: 0, y }, keys }));
  };
  step(0, ['m', 'a']);
  assert.equal(objectives[0].completed, false);
  step(1, ['m', 'a']);
  assert.equal(objectives[0].completed, true);
  step(1, ["'", "'"]);
  assert.equal(objectives[1].completed, false);
  step(53);
  assert.equal(objectives[1].completed, true);
  step(1, ["'", "'"]);
  assert.ok(objectives.every(item => item.completed));
});

test('the Final Gate requires Rook’s authorization and an active redirect for Echo', () => {
  const final = STATIC_MISSIONS[15].initialText.map(line => line
    .replace('[LOCKED]', '[UNLOCKED]')
    .replace('KEY: [REDACTED]', 'KEY: 8c6f-a1e4-b3d8-2a9f')
    .replace('[NONE]', '[ROOK]'));
  assert.equal(validateTasks(missionObjectives(15), missionSnapshot(15, final)).at(-1).completed, false);
  const open = final.map(line => line.replace('[inactive]', '[active]'));
  const wrongSigner = open.map(line => line.replace('[ROOK]', '[ECHO]'));
  assert.equal(validateTasks(missionObjectives(15), missionSnapshot(15, wrongSigner)).at(-1).completed, false);
  assert.ok(validateTasks(missionObjectives(15), missionSnapshot(15, open)).every(item => item.completed));
});

test('sequence target kind line, requiresNormalMode, out-of-range row, and completed tasks', () => {
  // line 37: target.kind === 'line'
  const lineTarget = task('verify_key_sequence', undefined, { expectedKeySequence: ['x'], target: { kind: 'line', text: '// Agent Echo' } });
  assert.equal(validateTasks([lineTarget], { ...snapshot, keys: ['x'] })[0].completed, true);
  // line 67: requiresNormalMode + non-NORMAL mode
  const normalOnly = task('contains', 'Echo', { requiresNormalMode: true });
  assert.equal(validateTasks([normalOnly], { ...snapshot, mode: 'INSERT' })[0].completed, false);
  // line 76: row out of range -> empty line
  const onEcho = task('cursor_on', 'Echo');
  assert.equal(validateTasks([onEcho], { ...snapshot, cursor: { x: 0, y: 999 } })[0].completed, false);
  // line 81: already-completed task is skipped
  const tasks = [task('contains', 'Echo'), { ...task('contains', 'next'), completed: true }, task('contains', 'Echo')];
  const result = validateTasks(tasks, snapshot);
  assert.equal(result[1].completed, true);
  assert.equal(result[2].completed, true);
});
