import assert from 'node:assert/strict';
import test from 'node:test';
import { getQuitAction, getSplitAction, getWindowTarget } from './windowCommands.ts';

test('window focus moves only to another existing window', () => {
  const main = {};
  const split = {};
  assert.equal(getWindowTarget('h', split, main, split), main);
  assert.equal(getWindowTarget('l', main, main, split), split);
  assert.equal(getWindowTarget('h', main, main, split), null);
  assert.equal(getWindowTarget('l', main, main, null), null);
});

test('a second window opens once and repeated help focuses its window', () => {
  assert.equal(getSplitAction(null, 'help'), 'open');
  assert.equal(getSplitAction('help', 'help'), 'focus');
  assert.equal(getSplitAction('file', 'help'), 'reject');
  assert.equal(getSplitAction('help', 'file'), 'reject');
});

test('quit routing protects the main window while a split remains', () => {
  assert.equal(getQuitAction(true, false, true), 'close-help');
  assert.equal(getQuitAction(false, false, true), 'close-split');
  assert.equal(getQuitAction(false, true, true), 'reject-split');
  assert.equal(getQuitAction(false, true, false), 'quit-main');
});
