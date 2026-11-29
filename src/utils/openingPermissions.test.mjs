import assert from 'node:assert/strict';
import test from 'node:test';
import fc from 'fast-check';
import { handoffRegister } from './openingOutcomes.ts';
import { checkOpeningEdit } from './openingPermissions.ts';

const technique = fc.constantFrom('dd', 'r', 'x');
const executed = fc.option(fc.constantFrom('dd', 'r', 'x', 'insert'), { nil: undefined });
const observed = fc.array(fc.string({ maxLength: 16 }), { maxLength: 8 }).map(list => new Set(list));
const text = fc.string({ maxLength: 64 });

test('checkOpeningEdit never throws and returns a well-formed permission', () => {
  fc.assert(fc.property(technique, text, text, executed, observed, (tech, before, after, exec, obs) => {
    const result = checkOpeningEdit(tech, before, after, exec, obs);
    assert.ok(['allow', 'demonstrated', 'deny'].includes(result.kind));
    if (result.kind === 'demonstrated') {
      assert.ok(result.edit === tech || result.edit === 'insert');
      assert.notEqual(after, before);
    }
    if (result.kind === 'deny') assert.ok(typeof result.message === 'string' && result.message.length > 0);
  }), { seed: 20261133, numRuns: 200 });
});

test("'r' never permits changes to the protected carbon and register", () => {
  const protectedRegister = handoffRegister.slice(0, -1).join('\n');
  fc.assert(fc.property(text, text, executed, observed, (before, after, exec, obs) => {
    const result = checkOpeningEdit('r', before, after, exec, obs);
    if (result.kind !== 'deny') {
      assert.ok(after === protectedRegister || after.startsWith(protectedRegister + '\n'));
    }
  }), { seed: 20261134, numRuns: 200 });
});

const primarySetting = text => text.split('\n').filter(line => /^\s*primary\s*=/i.test(line)).join('\n');

test("'x' + allow implies x already observed or primary setting unchanged", () => {
  fc.assert(fc.property(text, text, executed, observed, (before, after, exec, obs) => {
    if (checkOpeningEdit('x', before, after, exec, obs).kind === 'allow') {
      assert.ok(obs.has('x') || primarySetting(before) === primarySetting(after));
    }
  }), { seed: 20261137, numRuns: 200, endOnFailure: true });
});

test("'r' + allow implies insert already observed", () => {
  fc.assert(fc.property(text, text, executed, observed, (before, after, exec, obs) => {
    if (checkOpeningEdit('r', before, after, exec, obs).kind === 'allow') assert.ok(obs.has('insert'));
  }), { seed: 20261138, numRuns: 200, endOnFailure: true });
});

test("'dd' + not deny implies demonstrated dd", () => {
  fc.assert(fc.property(text, text, executed, observed, (before, after, exec, obs) => {
    const result = checkOpeningEdit('dd', before, after, exec, obs);
    if (result.kind !== 'deny') assert.deepEqual(result, { kind: 'demonstrated', edit: 'dd' });
  }), { seed: 20261139, numRuns: 200, endOnFailure: true });
});

test("'r' + allow when insert already observed", () => {
  const protectedRegister = handoffRegister.slice(0, -1).join('\n');
  assert.deepEqual(
    checkOpeningEdit('r', protectedRegister, protectedRegister, undefined, new Set(['r', 'insert'])),
    { kind: 'allow' },
  );
});
