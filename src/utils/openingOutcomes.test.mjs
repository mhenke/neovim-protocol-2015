import assert from 'node:assert/strict';
import test from 'node:test';
import fc from 'fast-check';
import { STATIC_MISSIONS } from '../data/constants_static.ts';
import { handoffRegister, previewArchive, previewHandoffRegister, previewPrintQueue } from './openingOutcomes.ts';
import { checkOpeningEdit } from './openingPermissions.ts';

const draft = id => STATIC_MISSIONS[id].initialText.join('\n');
const check = (id, text) => STATIC_MISSIONS[id].inspectDraft(text);
const progress = (id, text) => check(id, text).steps.map(step => step.completed);

test('opening permissions distinguish technique evidence, protected records, and free edits', () => {
  const fresh = new Set();
  const queue = draft(1);
  const removed = queue.replace('test-page.prn\n', '');
  assert.equal(checkOpeningEdit('dd', queue, removed, undefined, fresh).kind, 'deny');
  assert.deepEqual(checkOpeningEdit('dd', queue, removed, 'dd', fresh), { kind: 'demonstrated', edit: 'dd' });
  assert.equal(checkOpeningEdit('dd', queue, queue.replace('parcel-slip-41.prn\n', ''), 'dd', fresh).kind, 'deny');

  const register = draft(2);
  const operator = register.replace('ECH0', 'ECHO');
  const repaired = operator.replace(/\bRD\b/, 'R&D');
  assert.equal(checkOpeningEdit('r', register, operator, undefined, fresh).kind, 'deny');
  assert.deepEqual(checkOpeningEdit('r', register, operator, 'r', fresh), { kind: 'demonstrated', edit: 'r' });
  assert.equal(checkOpeningEdit('r', operator, repaired, undefined, new Set(['r'])).kind, 'deny');
  assert.deepEqual(checkOpeningEdit('r', operator, repaired, 'insert', new Set(['r'])), { kind: 'demonstrated', edit: 'insert' });
  assert.equal(checkOpeningEdit('r', repaired, repaired.replace('CANCELLED', 'ACCEPTED'), undefined, new Set(['r', 'insert'])).kind, 'deny');

  const sorter = draft(3);
  const primary = sorter.replace('primary=441', 'primary=41');
  assert.equal(checkOpeningEdit('x', sorter, primary, undefined, fresh).kind, 'deny');
  assert.deepEqual(checkOpeningEdit('x', sorter, primary, 'x', fresh), { kind: 'demonstrated', edit: 'x' });
  assert.equal(checkOpeningEdit('x', sorter, primary, undefined, new Set(['x'])).kind, 'allow');
  assert.equal(checkOpeningEdit('x', sorter, sorter.replace('fallback=441', 'fallback=41'), undefined, fresh).kind, 'allow');
});

test('a missing document stalls the printer; deleting or commenting its job clears the queue', () => {
  const queue = draft(1);
  assert.equal(check(1, queue).ready, false);
  assert.match(check(1, queue).feedback, /printer stalled/i);
  assert.equal(check(1, queue.replace('test-page.prn\n', '')).ready, true);
  assert.equal(check(1, queue.replace('test-page.prn', '# test-page.prn')).ready, true);
});

test('recovery preserves the existing print jobs in order', () => {
  const repaired = draft(1).replace('test-page.prn\n', '');
  assert.match(check(1, draft(1).replace('parcel-slip-41.prn\n', '')).feedback, /restore the parcel slip/i);
  assert.equal(check(1, '').ready, false);
  assert.equal(check(1, 'shift-roster.prn\nparcel-slip-41.prn').ready, false);
  assert.equal(check(1, repaired + '\nshift-roster.prn').ready, false);
  assert.deepEqual(progress(1, draft(1)), [false, false]);
  assert.deepEqual(progress(1, repaired), [true, true]);
  assert.deepEqual(progress(1, repaired.replace('\nshift-roster.prn', '')), [true, false]);
});

test('the handoff register accepts a repaired or restored row and keeps the original evidence', () => {
  const register = draft(2);
  const repaired = register.replace('ECH0', 'ECHO').replace(/\bRD\b/, 'R&D');
  const accepted = '41      ECHO      R&D      ACCEPTED';
  assert.match(check(2, register.replace('ECH0', 'ECHO')).feedback, /still doesn’t match/i);
  assert.equal(check(2, repaired).ready, true);
  assert.equal(check(2, register.replace(/^41\s+ECH0.*$/m, '41 ECHO R&D ACCEPTED')).ready, true);
  assert.match(check(2, repaired.replace('CANCELLED', 'ACCEPTED')).feedback, /keep the carbon/i);
  assert.match(check(2, repaired.replace(/14[^\n]+\n(?=41[^\n]*$)/, '')).feedback, /cancelled booking stays/i);
  assert.equal(check(2, repaired + '\n' + accepted).ready, false);
  assert.deepEqual(progress(2, register.replace(/\bRD\b/, 'R&D')), [false, true, false]);
  assert.deepEqual(progress(2, repaired.replace('CANCELLED', 'ACCEPTED')), [true, true, false]);
  assert.deepEqual(progress(2, repaired), [true, true, true]);
});

test('the archive preview distinguishes a fallback purge, a blanket hold, and a safe policy', () => {
  const fix = draft(3).replaceAll('441','41').replace('exception=discard:41\n','').replace('receipt=discard','receipt=hold');
  assert.equal(check(3,fix).ready, true);
  assert.equal(check(3, draft(3).replaceAll('441','41').replace('exception=discard:41','exception=hold:41')).ready, true);
  const partial = check(3,fix.replace('fallback=41','fallback=441'));
  assert.equal(partial.ready,false);
  assert.match(partial.feedback,/fallback: discard/i);
  assert.deepEqual(partial.steps.map(step => step.completed), [true, false, true]);
  assert.equal(check(3,fix.replace('ordinary=discard','ordinary=hold')).ready,false);
  assert.equal(check(3,fix+'\nordinary=hold').ready,false);
});

test('a partial or ambiguous rule blocks submission without clearing unrelated sorter steps', () => {
  const draftWithSpools = draft(3).replaceAll('441', '41');
  const midEdit = draftWithSpools.replace('exception=discard:41', 'exception=:41');
  assert.equal(check(3, midEdit).ready, false);
  assert.deepEqual(progress(3, midEdit), [true, true, false]);

  const duplicate = draftWithSpools + '\nprimary=14';
  assert.equal(check(3, duplicate).ready, false);
  assert.deepEqual(progress(3, duplicate), [false, true, false]);
  assert.deepEqual(progress(3, draftWithSpools + '\nprimary='), [false, true, false]);
});

test('previews never throw and always return a well-formed DraftOutcome', () => {
  fc.assert(fc.property(fc.string({ maxLength: 128 }), text => {
    for (const preview of [previewPrintQueue, previewHandoffRegister, previewArchive]) {
      const outcome = preview(text);
      assert.equal(typeof outcome.ready, 'boolean');
      assert.equal(typeof outcome.feedback, 'string');
      assert.ok(Array.isArray(outcome.steps) && outcome.steps.length > 0);
      for (const step of outcome.steps) {
        assert.equal(typeof step.description, 'string');
        assert.equal(typeof step.completed, 'boolean');
        if (step.keyHint !== undefined) assert.equal(typeof step.keyHint, 'string');
      }
      if (outcome.ready) assert.ok(outcome.steps.every(step => step.completed));
    }
  }), { seed: 20261135, numRuns: 200 });
});

test('previewHandoffRegister rejects broken register headings with intact carbon', () => {
  const broken = handoffRegister.join('\n').replace('# WORKING HANDOFF REGISTER', '# BROKEN');
  const outcome = previewHandoffRegister(broken);
  assert.equal(outcome.ready, false);
  assert.match(outcome.feedback, /register heading/);
});
