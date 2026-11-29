import assert from 'node:assert/strict';
import test from 'node:test';
import { fileMission } from './caseFile.ts';

const mission = overrides => ({
  id: 1,
  config: { id: 1, objective: 'Clear the stalled print queue.' },
  tasks: [],
  ...overrides,
});

test('filing a mission records the objective and distinct recovered evidence', () => {
  const filed = fileMission([], mission({
    observed: ['Rook’s field note', 'dd', 'Rook’s field note'],
    tasks: [
      { description: 'Read the note', completed: true, loreFragment: 'LOG: note' },
      { description: 'Save', completed: true, loreFragment: 'LOG: note' },
      { description: 'Inspect', completed: true },
      { description: 'Undo', completed: false, loreFragment: 'LOG: undone' },
    ],
  }));
  assert.deepEqual(filed, [{
    missionId: 1,
    objective: 'Clear the stalled print queue.',
    evidence: ['LOG: note', 'Rook’s field note', 'dd'],
  }]);
});

test('refiling a mission replaces its entry instead of duplicating it', () => {
  const first = fileMission([], mission({ observed: ['dd'] }));
  const second = fileMission(first, mission({ observed: ['r'] }));
  const third = fileMission(second, mission({ id: 2, config: { id: 2, objective: 'Next mission.' } }));
  assert.equal(third.length, 2);
  assert.deepEqual(third.map(entry => entry.missionId), [1, 2]);
  assert.deepEqual(third[0].evidence, ['r']);
  assert.equal(third[1].objective, 'Next mission.');
});
