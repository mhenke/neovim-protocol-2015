import type { GuidedEdit } from '../types';
import { handoffRegister, printQueue } from './openingOutcomes.ts';

type EditPermission =
  | { kind: 'allow' }
  | { kind: 'demonstrated'; edit: GuidedEdit | 'insert' }
  | { kind: 'deny'; message: string };

const protectedRegister = handoffRegister.slice(0, -1).join('\n');
const [queueHeading, , ...waitingJobs] = printQueue;
const repairedQueue = [queueHeading, ...waitingJobs].join('\n');
const primarySetting = (text: string) => text.split('\n').filter(line => /^\s*primary\s*=/i.test(line)).join('\n');

function checkQueueEdit(before: string, after: string, executed: GuidedEdit | 'insert' | undefined): EditPermission {
  if (executed === 'dd' && before === printQueue.join('\n') && after === repairedQueue) {
    return { kind: 'demonstrated', edit: 'dd' };
  }
  return { kind: 'deny', message: 'AETHELGARD SPOOL: queued documents are sealed. Remove the failed test page with dd.' };
}

function checkRegisterEdit(
  before: string,
  after: string,
  executed: GuidedEdit | 'insert' | undefined,
  observed: ReadonlySet<string>,
): EditPermission {
  if (after !== protectedRegister && !after.startsWith(protectedRegister + '\n')) {
    return { kind: 'deny', message: 'AETHELGARD RECORDS: the carbon and booking history are sealed. Edit ticket 41 in the working register.' };
  }
  const row = before.slice(protectedRegister.length);
  if (!observed.has('r')) {
    const corrected = row.replace(/\bECH0\b/, 'ECHO');
    if (executed === 'r' && corrected !== row && after === protectedRegister + corrected) {
      return { kind: 'demonstrated', edit: 'r' };
    }
    return { kind: 'deny', message: 'AETHELGARD RECORDS: the operator stamp permits a one-character correction. Use r on the zero.' };
  }
  if (observed.has('insert')) return { kind: 'allow' };
  const corrected = row.replace(/\bRD\b/, 'R&D');
  if (executed === 'insert' && corrected !== row && after === protectedRegister + corrected) {
    return { kind: 'demonstrated', edit: 'insert' };
  }
  return { kind: 'deny', message: 'AETHELGARD RECORDS: Insert mode is authorized for the desk. Insert & between R and D.' };
}

function checkPrimaryEdit(
  before: string,
  after: string,
  executed: GuidedEdit | 'insert' | undefined,
  observed: ReadonlySet<string>,
): EditPermission {
  if (observed.has('x') || primarySetting(before) === primarySetting(after)) return { kind: 'allow' };
  if (executed === 'x' && primarySetting(before) === 'primary=441' && after === before.replace(/^primary=441$/m, 'primary=41')) {
    return { kind: 'demonstrated', edit: 'x' };
  }
  return { kind: 'deny', message: 'AETHELGARD SORTER: the primary setting is in spot-repair mode. Use x on one extra 4.' };
}

export function checkOpeningEdit(
  technique: GuidedEdit,
  before: string,
  after: string,
  executed: GuidedEdit | 'insert' | undefined,
  observed: ReadonlySet<string>,
): EditPermission {
  switch (technique) {
    case 'dd': return checkQueueEdit(before, after, executed);
    case 'r': return checkRegisterEdit(before, after, executed, observed);
    case 'x': return checkPrimaryEdit(before, after, executed, observed);
  }
}
