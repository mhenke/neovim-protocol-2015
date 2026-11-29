import assert from 'node:assert/strict';
import test from 'node:test';
import fc from 'fast-check';
import {
  guideHint,
  initialGuideProgress,
  missingGuideActions,
  observeGuideCommands,
} from './guidedActions.ts';

const actions = [{
  id: 'help:rook',
  description: 'Open Rook’s note.',
  steps: [
    { commands: [':help rook'], hint: 'Type :help rook.' },
    { commands: [':helpc', ':q'], hint: 'Close help.' },
  ],
  message: 'Read Rook’s note first.',
  observed: 'Rook’s field note',
}];

test('guided actions complete only after the declared commands in order', () => {
  let progress = initialGuideProgress(actions);
  const completed = new Set();

  for (const command of [':help', ':q', ':help rook']) {
    const result = observeGuideCommands(actions, progress, command);
    progress = result.progress;
    result.completed.forEach(id => completed.add(id));
  }
  assert.deepEqual([...completed], []);
  assert.equal(guideHint(actions[0], progress), 'Close help.');

  const closed = observeGuideCommands(actions, progress, ':q');
  assert.deepEqual(closed.completed, ['help:rook']);
  closed.completed.forEach(id => completed.add(id));
  assert.equal(missingGuideActions(actions, completed), undefined);
});

test('guided actions accept any declared closing command', () => {
  let progress = initialGuideProgress(actions);
  progress = observeGuideCommands(actions, progress, ':help rook').progress;
  const result = observeGuideCommands(actions, progress, ':helpc');
  assert.deepEqual(result.completed, ['help:rook']);
  assert.equal(missingGuideActions(actions, new Set()), 'Read Rook’s note first.');
});

test('observeGuideCommands never mutates input, keeps progress in range, changed flag', () => {
  const command = fc.option(fc.string({ maxLength: 16 }), { nil: undefined });
  fc.assert(fc.property(command, cmd => {
    const progress = initialGuideProgress(actions);
    const before = new Map(progress);
    const result = observeGuideCommands(actions, progress, cmd);
    assert.deepEqual([...progress], [...before]);
    for (const [id, n] of result.progress) {
      const action = actions.find(a => a.id === id);
      assert.ok(Number.isInteger(n) && n >= 0 && n <= action.steps.length);
    }
    assert.equal(result.changed, !!cmd);
    for (const id of result.completed) assert.ok(actions.some(a => a.id === id));
  }), { seed: 20261140, numRuns: 200 });
});
