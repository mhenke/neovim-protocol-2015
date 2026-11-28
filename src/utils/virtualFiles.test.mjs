import assert from 'node:assert/strict';
import test from 'node:test';
import fc from 'fast-check';
import { VirtualFiles } from './virtualFiles.ts';

const initial = { 'main.log': 'main', 'next.log': 'next' };

test('opening files retains a modified buffer and detects hidden changes', () => {
  const files = new VirtualFiles(initial);
  assert.deepEqual(files.open('next.log', 'main.log', 'changed'), { ok: true, text: 'next' });
  assert.equal(files.canQuit('next.log', 'next', { includeHidden: true }).ok, false);
  assert.equal(files.canQuit('next.log', 'next', { includeHidden: true, force: true }).ok, true);
  assert.deepEqual(files.open('main.log', 'next.log', 'next'), { ok: true, text: 'changed' });
});

test('writing updates the saved file and clears its unsaved buffer', () => {
  const files = new VirtualFiles(initial);
  files.write('main.log', 'saved');
  assert.equal(files.canQuit('main.log', 'saved').ok, true);
  assert.deepEqual(files.read('main.log'), { ok: true, text: 'saved' });
});

test('an unknown file fails and discarding a buffer restores its saved text', () => {
  const files = new VirtualFiles(initial);
  assert.equal(files.open('missing.log', 'main.log', 'changed').ok, false);
  assert.equal(files.canQuit('main.log', 'changed').ok, false);
  files.discard('main.log');
  assert.deepEqual(files.read('main.log'), { ok: true, text: 'main' });
});

test('arbitrary unsaved contents survive switching away and back', () => {
  fc.assert(fc.property(
    fc.string(), fc.string(), fc.string(),
    (main, next, changed) => {
      const files = new VirtualFiles({ 'main.log': main, 'next.log': next });
      assert.deepEqual(files.open('next.log', 'main.log', changed), { ok: true, text: next });
      assert.deepEqual(files.open('main.log', 'next.log', next), { ok: true, text: changed });
    },
  ), { seed: 20261127, numRuns: 200 });
});
