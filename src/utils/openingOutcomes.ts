import type { DraftOutcome } from '../types';

export const relayTape = [
  'TIME      RELAY    FROM      TO       MESSAGE',
  '18:04:09  NODE-04  ROOK      ECHO     ticket 41',
  '18:04:10  NODE-04  PORTER    ROOK     ticket 41',
  '18:06:00  NODE-09  ROOK      ECHO     Are you there?',
  '18:06:03  NODE-09  PLAYBACK  ROOK     Are you there?',
];
export const intakeTape = [
  'TIME      TICKET  OPERATOR  DESK     STATUS',
  '18:04:11  14      ECHO      Records  CANCELLED',
  '18:04:52  41      ECHO      R&D      ACCEPTED',
];

export function queryRelay(text: string): DraftOutcome {
  const requests = text.split('\n').filter(line => /^ASK\s*:/i.test(line));
  if (requests.length !== 1) return { ready: false, feedback: 'The switchboard takes one ASK: address at a time.' };
  const node = requests[0].split(':').slice(1).join(':').trim().toUpperCase();
  if (!node) return { ready: false, feedback: 'ECHO > Are you there? Same words. Same breath. Three seconds late.' };
  if (node === 'NODE-04') return { ready: true, feedback: 'Return channel found. Write to collect the waiting ticket.' };
  return { ready: false, feedback: node === 'NODE-09' ? 'Playback spool. It can repeat your voice, but it cannot take a message.' : 'No return channel selected. Put one relay address after ASK:.' };
}

export function fileReceipt(text: string): DraftOutcome {
  const original = intakeTape.join('\n') + '\n--- CLAIM SLIP ---\n';
  if (!text.startsWith(original)) return { ready: false, feedback: 'The carbon copy has changed. Undo the change to the tape; only the claim slip is yours.' };
  const lines = text.slice(original.length).trim().split('\n').map(line => line.trim());
  if (!lines.some(line => /^OPERATOR:\s*ECHO$/i.test(line))) return { ready: false, feedback: 'PORTER: “Look at the accepted ticket. I need the name under OPERATOR, not the name of the person collecting it.”' };
  if (lines.length !== 3 || !lines.some(line => /^AT:\s*18:04:52$/i.test(line)) || !lines.some(line => /^DESK:\s*R&D$/i.test(line))) return { ready: false, feedback: 'PORTER: “Give me the AT: time and the DESK: from the accepted stamp. I’m not sending you after a cancelled booking.”' };
  return { ready: true, feedback: 'PORTER: “Wait there. I still have the lid.” Write to claim it.' };
}

export function previewArchive(text: string): DraftOutcome {
  const rules = new Map<string, string>();
  for (const line of text.split('\n')) {
    if (!line.trim() || line.trimStart().startsWith('#')) continue;
    const match = /^(primary|fallback|receipt|ordinary|exception)\s*=\s*(\S+)$/i.exec(line.trim());
    if (!match || rules.has(match[1].toLowerCase())) return { ready: false, feedback: 'Preview paused: use one setting per rule. Undo or repair the ambiguous line.' };
    rules.set(match[1].toLowerCase(), match[2].toLowerCase());
    if (match[1].toLowerCase() === 'exception' && !/^(hold|discard):41$/i.test(match[2])) return { ready: false, feedback: 'Unknown exception. Use hold:41 or discard:41, or remove the exception.' };
  }
  const ordinary = rules.get('ordinary');
  const receipt = rules.get('receipt');
  if (!rules.has('primary') || !rules.has('fallback') || (ordinary !== 'hold' && ordinary !== 'discard') || (receipt !== 'hold' && receipt !== 'discard')) return { ready: false, feedback: 'Preview paused: both spool numbers and both dispositions (hold or discard) are needed.' };
  const disposition = rules.get('exception')?.split(':')[0] ?? receipt;
  const path = (key: string) => rules.get(key) === '41' ? disposition : ordinary;
  const primary = path('primary'), fallback = path('fallback');
  return { ready: primary === 'hold' && fallback === 'hold' && ordinary === 'discard', feedback: `Ticket 41 — primary: ${primary} (spool ${rules.get('primary')}); fallback: ${fallback} (spool ${rules.get('fallback')}). Ordinary tickets: ${ordinary}.` };
}
