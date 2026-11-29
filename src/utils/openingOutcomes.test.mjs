import assert from 'node:assert/strict';
import test from 'node:test';
import { STATIC_LEVELS } from '../data/constants_static.ts';

const draft = id => STATIC_LEVELS[id].initialText.join('\n');
const check = (id, text) => STATIC_LEVELS[id].inspectDraft(text);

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
});

test('the accepted slip can be repaired in any edit order but not by rewriting the archive', () => {
  assert.match(draft(2), /^AT:\s*$/m);
  const fix = draft(2).replace('DESK: ', 'DESK: R&D').replace('AT: ', 'AT: 18:04:52').replace('OPERATOR: ECH0', 'OPERATOR: ECHO');
  assert.equal(check(2, fix).ready, true);
  assert.equal(check(2, fix.replace('DESK: R&D\nAT: 18:04:52', 'AT: 18:04:52\nDESK: R&D')).ready, true);
  assert.equal(check(2, fix.replace('OPERATOR: ECHO', 'OPERATOR: ROOK')).ready, false);
  assert.equal(check(2, fix.replace('AT: 18:04:52','AT: 18:04:11')).ready, false);
  assert.equal(check(2, fix.replace('CANCELLED','ACCEPTED')).ready, false);
  assert.equal(check(2, fix.replace('DESK: R&D','DESK:')).ready, false);
});

test('the archive preview distinguishes a fallback purge, a blanket hold, and a safe policy', () => {
  const fix = draft(3).replaceAll('441','41').replace('exception=discard:41\n','').replace('receipt=discard','receipt=hold');
  assert.equal(check(3,fix).ready, true);
  assert.equal(check(3, draft(3).replaceAll('441','41').replace('exception=discard:41','exception=hold:41')).ready, true);
  const partial = check(3,fix.replace('fallback=41','fallback=441'));
  assert.equal(partial.ready,false);
  assert.match(partial.feedback,/fallback: discard/i);
  assert.equal(check(3,fix.replace('ordinary=discard','ordinary=hold')).ready,false);
  assert.equal(check(3,fix+'\nordinary=hold').ready,false);
});
