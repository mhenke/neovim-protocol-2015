import assert from 'node:assert/strict';
import test from 'node:test';
import fc from 'fast-check';
import { VirtualFiles } from './virtualFiles.ts';

const initial = { 'main.log': 'main', 'next.log': 'next' };

const text = fc.string({ unit: 'grapheme', maxLength: 48 });
const names = fc.uniqueArray(fc.string({ unit: 'grapheme', minLength: 1, maxLength: 16 }), {
  minLength: 3, maxLength: 3,
});
const success = text => ({ kind: 'success', text });

test('opening files retains a modified buffer and detects hidden changes', () => {
  const files = new VirtualFiles(initial);
  assert.deepEqual(files.open({ name: 'next.log', currentName: 'main.log', currentText: 'changed' }), success('next'));
  assert.equal(files.canQuit('next.log', 'next', { includeHidden: true }).kind, 'error');
  assert.equal(files.canQuit('next.log', 'next', { includeHidden: true, force: true }).kind, 'success');
  assert.deepEqual(files.open({ name: 'main.log', currentName: 'next.log', currentText: 'next' }), success('changed'));
});

test('a snapshot restores saved files and unsaved buffers', () => {
  const files = new VirtualFiles(initial);
  files.open({ name: 'next.log', currentName: 'main.log', currentText: 'changed' });
  const restored = VirtualFiles.from(files.snapshot());
  assert.deepEqual(restored.read('main.log'), success('changed'));
  assert.deepEqual(restored.read('next.log'), success('next'));
});

test('reopening the active file does not replace its live edits with saved text', () => {
  const files = new VirtualFiles(initial);
  const reopened = files.open({ name: 'main.log', currentName: 'main.log', currentText: 'unsaved' });
  assert.deepEqual(reopened, success('unsaved'));
  files.open({ name: 'next.log', currentName: 'main.log', currentText: reopened.text });
  assert.deepEqual(files.read('main.log'), success('unsaved'));
});

test('writing updates the saved file and clears its unsaved buffer', () => {
  const files = new VirtualFiles(initial);
  files.open({ name: 'next.log', currentName: 'main.log', currentText: 'unsaved' });
  files.write('main.log', 'saved');
  assert.equal(files.canQuit('main.log', 'saved').kind, 'success');
  assert.deepEqual(files.read('main.log'), success('saved'));
});

test('an unknown file is rejected and discarding restores the saved text', () => {
  const files = new VirtualFiles(initial);
  assert.equal(files.open({ name: 'missing.log', currentName: 'main.log', currentText: 'changed' }).kind, 'error');
  assert.deepEqual(files.read('main.log'), success('main'));
  files.open({ name: 'next.log', currentName: 'main.log', currentText: 'changed' });
  files.discard('main.log');
  assert.deepEqual(files.read('main.log'), success('main'));
});

test('arbitrary unsaved contents survive switching away and back', () => {
  fc.assert(fc.property(
    text, text, text,
    (main, next, changed) => {
      const files = new VirtualFiles({ 'main.log': main, 'next.log': next });
      assert.deepEqual(files.open({ name: 'next.log', currentName: 'main.log', currentText: changed }), success(next));
      assert.deepEqual(files.open({ name: 'main.log', currentName: 'next.log', currentText: next }), success(changed));
    },
  ), { seed: 20261127, numRuns: 200 });
});

test('arbitrary names and writes preserve file identity and clean state', () => {
  fc.assert(fc.property(
    names, text, text, text, text,
    ([first, second], initialFirst, initialSecond, changed, written) => {
      const files = new VirtualFiles(Object.fromEntries([[first, initialFirst], [second, initialSecond]]));
      assert.deepEqual(files.open({ name: second, currentName: first, currentText: changed }), success(initialSecond));
      assert.deepEqual(files.open({ name: first, currentName: second, currentText: initialSecond }), success(changed));
      files.write(first, written);
      assert.deepEqual(files.read(first), success(written));
      assert.equal(files.canQuit(first, written).kind, 'success');
    },
  ), { seed: 20261131, numRuns: 200 });
});

const command = (label, apply) => ({
  check: () => true,
  run(model, real) {
    apply(model, real);
    assertFileModel(model, real);
  },
  toString: () => label,
});

function assertFileModel(model, real) {
  for (const [name, { saved, parked }] of model.files) {
    assert.deepEqual(real.read(name), success(parked ?? saved));
  }
  assert.equal(real.read(model.missing).kind, 'error');
}

test('virtual-file operations agree with an independent Map model', () => {
  const scenarios = names.chain(([first, second, missing]) => fc.tuple(
    fc.constant([first, second, missing]),
    text,
    text,
    fc.commands([
      text.map(value => command(`edit(${JSON.stringify(value)})`, model => {
        model.currentText = value;
      })),
      fc.constantFrom(first, second, missing).map(name => command(`open(${JSON.stringify(name)})`, (model, real) => {
        const { currentName, currentText } = model;
        const target = model.files.get(name);
        const result = real.open({ name, currentName, currentText });
        if (!target) {
          assert.equal(result.kind, 'error');
          return;
        }
        if (name !== currentName) {
          model.files.get(currentName).parked = currentText;
          model.currentName = name;
          model.currentText = target.parked ?? target.saved;
        }
        assert.deepEqual(result, success(model.currentText));
      })),
      fc.constant(command('write', (model, real) => {
        real.write(model.currentName, model.currentText);
        model.files.set(model.currentName, { saved: model.currentText });
      })),
      fc.tuple(fc.boolean(), fc.boolean()).map(([force, includeHidden]) => command(
        `canQuit(force=${force}, includeHidden=${includeHidden})`,
        (model, real) => {
          const { currentName, currentText } = model;
          const dirty = [model.files.get(currentName).saved !== currentText];
          if (includeHidden) {
            for (const [name, file] of model.files) {
              if (name !== currentName && file.parked !== undefined) dirty.push(file.parked !== file.saved);
            }
          }
          const allowed = force || !dirty.includes(true);
          assert.equal(real.canQuit(currentName, currentText, { force, includeHidden }).kind, allowed ? 'success' : 'error');
        },
      )),
      fc.constant(command('discard', (model, real) => {
        real.discard(model.currentName);
        delete model.files.get(model.currentName).parked;
      })),
    ], { maxCommands: 40 }),
  ));

  fc.assert(fc.property(scenarios, ([[first, second, missing], firstText, secondText, sequence]) => {
    const model = {
      files: new Map([[first, { saved: firstText }], [second, { saved: secondText }]]),
      currentName: first,
      currentText: firstText,
      missing,
    };
    const real = new VirtualFiles(Object.fromEntries([[first, firstText], [second, secondText]]));
    fc.modelRun(() => ({ model, real }), sequence);
  }), { seed: 20261132, numRuns: 200 });
});
