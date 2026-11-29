import assert from 'node:assert/strict';
import test from 'node:test';
import { STATIC_LEVELS } from '../data/constants_static.ts';

const draft = id => STATIC_LEVELS[id].initialText.join('\n');
const check = (id, text) => STATIC_LEVELS[id].inspectDraft(text);

test('the replay can be queried but only the answering relay returns a receipt', () => {
  const request = draft(1);
  assert.match(request, /NODE-04\s+PORTER\s+ROOK\s+ticket 41/);
  assert.match(request, /NODE-09\s+PLAYBACK\s+ROOK\s+Are you there\?/);
  assert.equal(check(1, request).ready, false);
  assert.match(check(1, request.replace('RELAY: ', 'RELAY: NODE-09')).feedback, /playback/i);
  assert.equal(check(1, request.replace('RELAY: ', 'RELAY: NODE-04')).ready, true);
});

test('the switchboard log is chronological, singly stated, and defines its vocabulary', () => {
  const request = draft(1);
  const times = request.split('\n').filter(line => /^\d\d:\d\d:\d\d/.test(line)).map(line => line.slice(0, 8));
  assert.deepEqual(times, ['18:04:09', '18:04:10', '18:06:00', '18:06:03']);
  assert.equal(request.match(/Are you there\?/g).length, 2);
  assert.doesNotMatch(request, /end of playback/);
  assert.match(request, /RELAY = machine address/);
  assert.match(request, /FROM \/ TO = sender and recipient/);
  assert.match(request, /PLAYBACK = a recording, not a reply/);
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
