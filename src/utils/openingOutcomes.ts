import type { DraftOutcome } from '../types';

const failedPrintJob = 'test-page.prn';
const pendingPrintJobs = ['parcel-slip-41.prn', 'shift-roster.prn'];

export const printQueue = [
  '# One document per line. # marks a comment.',
  failedPrintJob,
  ...pendingPrintJobs,
];
const handoffColumns = 'TICKET  OPERATOR  DESK     STATUS';
const cancelledHandoff = '14      ECHO      Records  CANCELLED';
const acceptedHandoff = '41      ECHO      R&D      ACCEPTED';
const registerHeading = '# WORKING HANDOFF REGISTER';
const handoffCarbon = [
  '# CARBON COPY',
  handoffColumns,
  cancelledHandoff,
  acceptedHandoff,
  '',
];

export const handoffRegister = [
  ...handoffCarbon,
  registerHeading,
  handoffColumns,
  cancelledHandoff,
  '41      ECH0      RD       ACCEPTED',
];

export function previewPrintQueue(text: string): DraftOutcome {
  const jobs = text.split('\n').map(line => line.trim()).filter(line => line && !line.startsWith('#'));
  const waitingJobs = jobs.filter(job => job !== failedPrintJob);
  const removed = waitingJobs.length === jobs.length;
  const preserved = waitingJobs.length === pendingPrintJobs.length && pendingPrintJobs.every((job, index) => waitingJobs[index] === job);
  const steps = [
    { description: 'Remove the failed test page with dd.', keyHint: 'In Normal mode, j moves down a line and k moves up. Move to test-page.prn and press dd to delete the line.', completed: removed },
    { description: 'Keep the parcel slip and shift roster in order.', keyHint: 'If you removed a waiting document, press u to undo.', completed: removed && preserved },
  ];
  if (!preserved) {
    return { ready: false, steps, feedback: 'Queue not restarted. Restore the parcel slip and shift roster in their original order.' };
  }
  if (!removed) {
    return { ready: false, steps, feedback: 'Printer stalled: test-page.prn is missing. The jobs behind it are still waiting.' };
  }
  return { ready: true, steps, feedback: 'Printer paused. Both documents are ready to print when you write the repaired queue.' };
}

export function previewHandoffRegister(text: string): DraftOutcome {
  const lines = text.split('\n').map(line => line.trim()).filter(Boolean);
  const [heading, columns, cancelled, accepted, register, registerColumns, ...records] = lines;
  const carbonIntact = heading === handoffCarbon[0] && columns === handoffColumns && cancelled === cancelledHandoff && accepted === acceptedHandoff;
  const headingsIntact = register === registerHeading && registerColumns === handoffColumns;
  const normalizeRow = (row: string) => row.replace(/\s+/g, ' ');
  const rows = records.map(normalizeRow);
  const bookingIntact = rows.length === 2 && rows.includes(normalizeRow(cancelledHandoff));
  const ticket = rows.find(row => row.startsWith('41 '));
  const [, operator, desk] = ticket?.split(' ') ?? [];
  const [, expectedOperator, expectedDesk] = normalizeRow(acceptedHandoff).split(' ');
  const repaired = rows.includes(normalizeRow(acceptedHandoff));
  const steps = [
    { description: 'Restore the operator on ticket 41 with r.', keyHint: 'In the working register, use j and l to reach the zero in ECH0. Press r, then Shift+O. The r command replaces one character and stays in Normal mode.', completed: operator === expectedOperator },
    { description: 'Restore the desk using Insert mode.', keyHint: 'Move onto D in RD. Press i to insert before the cursor, type &, then press Esc to return to Normal mode.', completed: desk === expectedDesk },
    { description: 'Check that the carbon and the rest of the register are intact.', keyHint: 'Keep ticket 41 marked ACCEPTED. If you changed another row by mistake, press u.', completed: repaired && carbonIntact && headingsIntact && bookingIntact },
  ];
  if (!carbonIntact) {
    return { ready: false, steps, feedback: 'PORTER: “Keep the carbon as you found it. That’s our original.”' };
  }
  if (!headingsIntact) {
    return { ready: false, steps, feedback: 'PORTER: “Put the register heading and columns back. I need to know which copy I’m filing.”' };
  }
  if (!bookingIntact) {
    return { ready: false, steps, feedback: 'PORTER: “The cancelled booking stays in the register. Keep one row per ticket.”' };
  }
  if (!repaired) {
    return { ready: false, steps, feedback: 'PORTER: “Ticket 41 still doesn’t match the carbon. Check the operator and desk in the working register.”' };
  }
  return { ready: true, steps, feedback: 'PORTER: “That matches my copy. Save the register and I can hand over what came back.”' };
}

function parseArchiveRules(text: string): { rules: Map<string, string>; invalidRules: Set<string>; error: string | undefined } {
  const rules = new Map<string, string>();
  const invalidRules = new Set<string>();
  let error: string | undefined;
  for (const line of text.split('\n')) {
    if (!line.trim() || line.trimStart().startsWith('#')) continue;
    const match = /^(primary|fallback|receipt|ordinary|exception)\s*=\s*(.*)$/i.exec(line.trim());
    if (!match) {
      error ??= 'Preview paused: use one setting per rule. Undo or repair the ambiguous line.';
      continue;
    }
    const [, name, value] = match;
    const key = name.toLowerCase();
    if (rules.has(key) || !/^\S+$/.test(value)) {
      invalidRules.add(key);
      error ??= 'Preview paused: use one setting per rule. Undo or repair the ambiguous line.';
      continue;
    }
    rules.set(key, value.toLowerCase());
    if (key === 'exception' && !/^(hold|discard):41$/i.test(value)) {
      error ??= 'Unknown exception. Use hold:41 or discard:41, or remove the exception.';
    }
  }
  return { rules, invalidRules, error };
}

export function previewArchive(text: string): DraftOutcome {
  const steps = [
    { description: 'Correct the primary spool with x.', keyHint: 'Move onto either 4 in primary=441 and press x to delete the character under the cursor.', completed: false },
    { description: 'Point the fallback sorter at ticket 41.', keyHint: 'Reuse x on the extra 4 in fallback=441, or fix the value another way.', completed: false },
    { description: 'Hold ticket 41 and leave ordinary tickets on discard.', keyHint: 'Change the exception to hold:41. You can also remove it and set receipt=hold.', completed: false },
  ];
  const { rules, invalidRules, error } = parseArchiveRules(text);
  steps[0].completed = rules.get('primary') === '41' && !invalidRules.has('primary');
  steps[1].completed = rules.get('fallback') === '41' && !invalidRules.has('fallback');
  if (error) return { ready: false, steps, feedback: error };
  const ordinary = rules.get('ordinary');
  const receipt = rules.get('receipt');
  if (!rules.has('primary') || !rules.has('fallback') || (ordinary !== 'hold' && ordinary !== 'discard') || (receipt !== 'hold' && receipt !== 'discard')) return { ready: false, steps, feedback: 'Preview paused: both spool numbers and both dispositions (hold or discard) are needed.' };
  const disposition = rules.get('exception')?.split(':')[0] ?? receipt;
  const path = (key: string) => rules.get(key) === '41' ? disposition : ordinary;
  const primary = path('primary'), fallback = path('fallback');
  steps[2].completed = disposition === 'hold' && ordinary === 'discard';
  return { ready: primary === 'hold' && fallback === 'hold' && ordinary === 'discard', steps, feedback: `Ticket 41 — primary: ${primary} (spool ${rules.get('primary')}); fallback: ${fallback} (spool ${rules.get('fallback')}). Ordinary tickets: ${ordinary}.` };
}
