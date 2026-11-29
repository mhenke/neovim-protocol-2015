import assert from 'node:assert/strict';
import test from 'node:test';
import {
  completionIntercept,
  executedEdit,
  guidedDraftSteps,
  modeRestrictionMessage,
  observationLabel,
} from './vimEditorRules.ts';

const attempt = (technique, edit, overrides = {}) => ({
  technique,
  insertMode: false,
  overwrite: false,
  replaceAction: false,
  edit,
  sameAsPrevious: false,
  typedText: false,
  insideVimOp: true,
  normalMode: true,
  inputKey: 'd',
  ...overrides,
});

test('executedEdit credits only the declared operator and motion', () => {
  assert.equal(executedEdit(attempt('dd', { operator: 'delete', motion: 'expandToLine' })), 'dd');
  assert.equal(executedEdit(attempt('dd', { operator: 'yank', motion: 'expandToLine' })), undefined);
  assert.equal(executedEdit(attempt('dd', { operator: 'delete', motion: 'expandToLine' }, { inputKey: 'x' })), undefined);
  assert.equal(executedEdit(attempt('x', { operator: 'delete', motion: 'moveByCharacters' }, { inputKey: 'x' })), 'x');
  assert.equal(executedEdit(attempt('r', { operator: 'change' }, { replaceAction: true })), 'r');
});

test('executedEdit recognizes insert replacement and ignores replayed edits', () => {
  assert.equal(executedEdit(attempt('r', undefined, { insertMode: true, typedText: true })), 'insert');
  assert.equal(executedEdit(attempt('r', undefined, { insertMode: true, typedText: true, overwrite: true })), undefined);
  const edit = { operator: 'delete', motion: 'expandToLine' };
  assert.equal(executedEdit(attempt('dd', edit, { sameAsPrevious: true })), undefined);
  assert.equal(executedEdit(attempt('dd', edit, { normalMode: false })), undefined);
  assert.equal(executedEdit(attempt('dd', edit, { insideVimOp: false })), undefined);
});

test('modeRestrictionMessage locks modes only for the active technique', () => {
  assert.match(modeRestrictionMessage('dd', 'insert', new Set()), /text insertion is locked/);
  assert.match(modeRestrictionMessage('r', 'replace', new Set()), /unlocks after the operator correction/);
  assert.equal(modeRestrictionMessage('r', 'insert', new Set(['r'])), undefined);
  assert.match(modeRestrictionMessage('dd', 'visual', new Set()), /Visual mode is not authorized/);
  assert.equal(modeRestrictionMessage(undefined, 'insert', new Set()), undefined);
});

test('observationLabel and guidedDraftSteps preserve guidance order', () => {
  const actions = [{ id: 'help:rook', description: 'Read the note', observed: 'Rook’s note', steps: [{ commands: [':help rook'], hint: 'h' }] }];
  assert.equal(observationLabel(actions, 'help:rook'), 'Rook’s note');
  assert.equal(observationLabel(actions, 'insert'), 'Desk restored in Insert mode');
  assert.equal(observationLabel(actions, ':w'), ':w');
  const steps = guidedDraftSteps(actions, () => 'h', new Set(['help:rook']), [{ description: 'Save', completed: false }]);
  assert.deepEqual(steps, [
    { description: 'Read the note', keyHint: 'h', completed: true },
    { description: 'Save', completed: false },
  ]);
});

test('completionIntercept prefers the latest lore fragment and increments the id', () => {
  const tasks = [
    { description: 'First', completed: true },
    { description: 'Second', completed: true, loreFragment: 'LOG: found' },
  ];
  assert.deepEqual(completionIntercept(tasks, 4), {
    id: 5,
    text: 'LOG: found',
    announcement: 'Step complete: First Second — LOG: found',
  });
  assert.deepEqual(completionIntercept([tasks[0]], 0), {
    id: 1,
    text: 'Step complete: First',
    announcement: 'Step complete: First',
  });
});
