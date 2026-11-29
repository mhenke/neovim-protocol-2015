const HELP_FOOTER = [
  '',
  'QUICK REFERENCE (SIMULATOR SUBSET)',
  '  Normal mode   h j k l move  |  w next word  |  Ctrl-d / Ctrl-u scroll',
  '  Insert mode   i insert before cursor  |  Esc return to Normal mode',
  '  Commands      :w write & submit  |  :e <file> open file  |  :q close window',
  '  Help          :help [tag] open a help topic  |  :helpc close help',
  '',
  'Full Neovim documentation: https://neovim.io/doc/user/',
];

const HELP_INDEX = [
  'ECHO’S POCKET NOTEBOOK — CONTENTS',
  '',
  'NVIM(1) — ROOK’S FIELD COPY // LOCAL MANUAL (READ-ONLY)',
  '',
  '  Main index: user manual · reference manual · API notes · installed field tags.',
  '  Type :help rook and press Enter to jump to Rook’s field note.',
];

const NEOVIM_PAGE = [
  'NVIM — NEOVIM FIELD COPY',
  '',
  'NVIM(1) — ROOK’S FIELD COPY // LOCAL MANUAL (READ-ONLY)',
  '',
  '  Local note: this simulator uses Neovim command names over CodeMirror Vim keys.',
  '  Type :help rook and press Enter to jump to Rook’s field note.',
];

const TOPICS: Record<string, string[]> = {
  rook: [
    'ROOK — ECHO’S POCKET NOTEBOOK',
    '',
    'NVIM(1) — ROOK’S FIELD COPY // LOCAL MANUAL (READ-ONLY)',
    '',
    '  Normal mode: dd removes a line, u undoes the last change.',
    '  ROOK / Echo: “The line that answers in your own voice is still yours to answer.”',
    '  Type :helpc or :q and press Enter to return to the file.',
  ],
  neovim: NEOVIM_PAGE,
};

export function helpTextFor(topic: string): string {
  const subject = topic.trim();
  const key = subject.toLowerCase();
  const page = subject ? TOPICS[key] ?? [
    `HELP TOPIC: ${subject}`,
    '',
    'NVIM(1) — ROOK’S FIELD COPY // LOCAL MANUAL (READ-ONLY)',
    '',
    `  No local field note is installed for |${subject}|; showing the simulator reference.`,
    '  Type :help rook and press Enter to jump to Rook’s field note.',
  ] : HELP_INDEX;
  return [...page, ...HELP_FOOTER].join('\n');
}
