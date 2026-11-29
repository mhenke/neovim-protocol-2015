import assert from 'node:assert/strict';
import test from 'node:test';
import { activeChecklistTask, checklistProgress, guidedChecklist } from './objectivePanels.ts';

test('guidedChecklist appends the save step and keeps drafts untouched', () => {
  const steps = [{ description: 'Read the note', completed: true }];
  const guide = guidedChecklist(steps);
  assert.equal(guide.length, 2);
  assert.equal(guide[0].description, 'Read the note');
  assert.equal(guide[1].description, 'Save the repaired file.');
  assert.equal(steps.length, 1);
  assert.equal(guidedChecklist(null), null);
});

test('checklistProgress tracks the first unfinished step and completed count', () => {
  const guide = guidedChecklist([
    { description: 'First', completed: true },
    { description: 'Second', completed: false },
  ]);
  assert.deepEqual(checklistProgress(guide), { index: 1, completed: 1 });
  assert.deepEqual(checklistProgress(null), { index: undefined, completed: 0 });
});

test('activeChecklistTask returns the first incomplete task', () => {
  const tasks = [
    { description: 'Done', completed: true },
    { description: 'Next', completed: false },
  ];
  assert.deepEqual(activeChecklistTask(tasks), { index: 1, task: tasks[1] });
  assert.deepEqual(activeChecklistTask([tasks[0]]), { index: -1, task: undefined });
});
