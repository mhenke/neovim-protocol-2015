import assert from 'node:assert/strict';
import test from 'node:test';
import { CURRICULUM } from '../data/constants.ts';
import { resolveLevelLoad } from './levels.ts';

test('campaign progression loads each mission and introduces the later episodes', () => {
  for (const [index, config] of CURRICULUM.entries()) {
    const result = resolveLevelLoad(index, 'SUCCESS');
    assert.equal(result.kind, 'ready');
    assert.equal(result.level.id, config.id);
    assert.equal(result.state.currentLevelIndex, index);
    assert.equal(result.state.status, index === 5 || index === 10 ? 'EPISODE_INTRO' : 'BRIEFING');
    assert.ok(result.level.tasks.every(task => !task.completed));
    assert.equal(result.state.keystrokeCount, 0);
    assert.equal(result.state.timeLeft, config.timeLimit ?? null);
  }
});

test('starting the campaign introduces it; retrying the first mission goes straight to the briefing', () => {
  assert.equal(resolveLevelLoad(0, 'LANDING').state.status, 'EPISODE_INTRO');
  assert.equal(resolveLevelLoad(0, 'EPISODE_COMPLETE').state.status, 'EPISODE_INTRO');
  assert.equal(resolveLevelLoad(0, 'GAMEOVER').state.status, 'BRIEFING');
});

test('the campaign end and an unavailable mission are distinct outcomes', () => {
  assert.equal(resolveLevelLoad(CURRICULUM.length, 'SUCCESS').kind, 'complete');
  assert.equal(resolveLevelLoad(-1, 'PLAYING').kind, 'unavailable');
});
