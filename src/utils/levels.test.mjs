import assert from 'node:assert/strict';
import test from 'node:test';
import fc from 'fast-check';
import { CURRICULUM } from '../data/constants.ts';
import { resolveLevelLoad } from './levels.ts';

test('campaign progression opens each mission briefing directly', () => {
  for (const [index, config] of CURRICULUM.entries()) {
    const result = resolveLevelLoad(index);
    assert.equal(result.kind, 'ready');
    assert.equal(result.level.id, config.id);
    assert.equal(result.state.currentLevelIndex, index);
    assert.equal(result.state.status, 'BRIEFING');
    assert.ok(result.level.tasks.every(task => !task.completed));
    assert.equal(result.state.keystrokeCount, 0);
    assert.equal(result.state.timeLeft, config.timeLimit ?? null);
  }
});

test('untimed recovery starts a fresh attempt directly in the editor', () => {
  const retry = resolveLevelLoad(5, true);
  assert.equal(retry.kind, 'ready');
  assert.equal(retry.level.id, 6);
  assert.equal(retry.state.status, 'PLAYING');
  assert.equal(retry.state.timeLeft, null);
  assert.equal(retry.state.keystrokeCount, 0);
  assert.equal(retry.level.tasks.some(task => task.completed), false);
  assert.equal(resolveLevelLoad(5).state.timeLeft, CURRICULUM[5].timeLimit);
});

test('the campaign end and an unavailable mission are distinct outcomes', () => {
  assert.equal(resolveLevelLoad(CURRICULUM.length).kind, 'complete');
  assert.equal(resolveLevelLoad(-1).kind, 'unavailable');
});

test('resolveLevelLoad never throws and returns a well-formed result for any index', () => {
  fc.assert(fc.property(fc.integer(), fc.boolean(), (index, startUntimed) => {
    const result = resolveLevelLoad(index, startUntimed);
    assert.ok(['complete', 'unavailable', 'ready'].includes(result.kind));
    if (result.kind === 'ready') {
      assert.ok(result.level.tasks.every(task => task.completed === false));
      assert.equal(result.state.currentLevelIndex, index);
      assert.equal(result.state.status, startUntimed ? 'PLAYING' : 'BRIEFING');
    }
  }), { seed: 20261136, numRuns: 200 });
});
