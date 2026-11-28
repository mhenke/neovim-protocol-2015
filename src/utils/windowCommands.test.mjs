import assert from 'node:assert/strict';
import test from 'node:test';
import fc from 'fast-check';
import { getQuitAction, getSplitAction, getSplitKind, getWindowTarget, HELP_FILE } from './windowCommands.ts';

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

test('split identity distinguishes help, files, and an absent window', () => {
  const help = {};
  const file = {};
  const names = new WeakMap([[help, HELP_FILE], [file, 'main.log']]);
  assert.equal(getSplitKind(help, names), 'help');
  assert.equal(getSplitKind(file, names), 'file');
  assert.equal(getSplitKind(null, names), null);
});

test('quit routing protects the main window while a split remains', () => {
  assert.equal(getQuitAction(true, false, true), 'close-help');
  assert.equal(getQuitAction(false, false, true), 'close-split');
  assert.equal(getQuitAction(false, true, true), 'reject-split');
  assert.equal(getQuitAction(false, true, false), 'quit-main');
});

test('arbitrary focus keys select only the other existing window', () => {
  fc.assert(fc.property(
    fc.oneof(fc.string(), fc.constantFrom('h', 'l')), fc.boolean(), fc.boolean(), fc.boolean(),
    (key, hasMain, hasSplit, currentMain) => {
      const main = {};
      const split = {};
      const current = currentMain ? main : split;
      const available = { h: hasMain ? main : null, l: hasSplit ? split : null };
      const target = Object.hasOwn(available, key) ? available[key] : null;
      assert.equal(
        getWindowTarget(key, current, available.h, available.l),
        target === current ? null : target,
      );
    },
  ), { seed: 20261135, numRuns: 200 });
});

test('quit routing covers the complete help, main, and split state space', () => {
  const cases = [
    [true, true, true, 'close-help'],
    [true, true, false, 'close-help'],
    [true, false, true, 'close-help'],
    [true, false, false, 'close-help'],
    [false, true, true, 'reject-split'],
    [false, true, false, 'quit-main'],
    [false, false, true, 'close-split'],
    [false, false, false, 'close-split'],
  ];
  fc.assert(fc.property(fc.constantFrom(...cases), ([help, main, hasSplit, expected]) => {
    assert.equal(getQuitAction(help, main, hasSplit), expected);
  }), { examples: cases.map(entry => [entry]), seed: 20261136, numRuns: cases.length });
});
