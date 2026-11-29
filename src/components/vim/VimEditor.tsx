import React, { useEffect, useRef, useState } from 'react';
import {
  EditorView,
  drawSelection,
  highlightActiveLine,
  highlightActiveLineGutter,
  highlightSpecialChars,
  keymap,
  lineNumbers,
} from '@codemirror/view';
import { defaultKeymap, history, historyKeymap } from '@codemirror/commands';
import { EditorState } from '@codemirror/state';
import { getCM, Vim, vim } from '@replit/codemirror-vim';
import { useGame } from '../../contexts/GameContext';
import type { DraftOutcome, GuidedEdit, Task, VimMode } from '../../types';
import { validateTasks } from '../../utils/validateTasks';
import { checkOpeningEdit } from '../../utils/openingPermissions';
import {
  getEditorSnapshot,
  getVimModeName,
  isWindowCommand,
  recordKeystroke,
  recordNormalKey,
  updateGameState,
} from '../../utils/editorState';
import { VirtualFiles } from '../../utils/virtualFiles';
import { getQuitAction, getSplitAction, getSplitKind, getWindowTarget, HELP_FILE } from '../../utils/windowCommands';
import { Button } from '../ui/Button';
import { EditorWindows, MissionObjectives, SignalIntercept } from './EditorPanels';

const HELP_TEXT = [
  'ECHO’S POCKET NOTEBOOK',
  '',
  'NVIM(1) — ROOK’S FIELD COPY // LOCAL MANUAL (READ-ONLY)',
  '',
  '  Normal mode: dd removes a line, u undoes the last change.',
  '  “I asked the porter why he saves the carbons. ‘People come back,’ he said.” — Echo',
  '  Type :q and press Enter to return to the file.',
  '',
  'QUICK REFERENCE (SIMULATOR SUBSET)',
  '  Normal mode   h j k l move  |  w next word  |  Ctrl-d / Ctrl-u scroll',
  '  Insert mode   i insert before cursor  |  Esc return to Normal mode',
  '  Commands      :w write & submit  |  :q close window  |  :e <file> open file',
  '',
  'Full Neovim documentation: https://neovim.io/doc/user/',
].join('\n');

type VimAdapter = NonNullable<ReturnType<typeof getCM>>;

function getPrompt(cm: VimAdapter | null) {
  return cm?.state.dialog?.querySelector('input');
}

function getMode(cm: VimAdapter | null): VimMode {
  return getVimModeName(!!getPrompt(cm), cm?.state.vim);
}

function getPromptLabel(prefix?: string | null): string {
  if (prefix === ':') return 'Vim command';
  if (prefix === '/' || prefix === '?') return 'Vim search';
  return 'Vim prompt';
}

function handleDialogEvent(cm: VimAdapter, onNotify: (text: string) => void) {
  const prompt = getPrompt(cm);
  if (prompt) {
    prompt.setAttribute('aria-label', getPromptLabel(prompt.previousSibling?.textContent));
    return;
  }
  const text = cm.state.dialog?.querySelector('.cm-vim-message')?.textContent;
  if (text) onNotify(text);
}

function getLatestLoreFragment(tasks: Task[]): string | undefined {
  for (let i = tasks.length - 1; i >= 0; i--) {
    if (tasks[i].loreFragment) return tasks[i].loreFragment;
  }
  return undefined;
}

type MissionEx = (view: EditorView, file: string, argument: string) => void;

const editorTheme = EditorView.theme({
  '&': { height: '100%', backgroundColor: 'var(--surface)', color: 'var(--on-surface)' },
  '.cm-scroller': { overflow: 'auto', fontFamily: "'Fira Code', monospace" },
  '.cm-content': { caretColor: 'var(--primary-container)' },
  '.cm-gutters': { backgroundColor: 'var(--surface-container-lowest)', color: 'var(--outline)', border: 'none' },
  '.cm-panels': { backgroundColor: 'var(--surface-container-lowest)', color: 'var(--on-surface)' },
  '.cm-activeLine, .cm-activeLineGutter': { backgroundColor: 'var(--surface-container-high)' },
  '.cm-activeLineGutter': { color: 'var(--primary-container)' },
  '.cm-vim-panel input': { minWidth: '0', width: '0' },
  '.cm-vim-message': { whiteSpace: 'normal', overflowWrap: 'anywhere' },
  '&.cm-focused': { outline: '1px solid var(--primary-container)' },
});

export const VimEditor: React.FC = () => {
  const { gameState, setGameState, currentLevel, setCurrentLevel } = useGame();
  const levelRef = useRef(currentLevel);
  levelRef.current = currentLevel;
  const mainMount = useRef<HTMLDivElement>(null);
  const splitMount = useRef<HTMLDivElement>(null);
  const splitView = useRef<EditorView | null>(null);
  const exitDialog = useRef<HTMLDialogElement>(null);
  const [fileName, setFileName] = useState(currentLevel?.config.filename ?? '');
  const [splitFile, setSplitFile] = useState<string | null>(null);
  const [intercept, setIntercept] = useState<{ id: number; text: string; announcement: string } | null>(null);
  const [notification, setNotification] = useState<{ id: number; text: string } | null>(null);
  const [draft, setDraft] = useState<DraftOutcome | null>(null);

  useEffect(() => {
    const level = levelRef.current;
    const mainParent = mainMount.current;
    const splitParent = splitMount.current;
    if (!level || !mainParent || !splitParent) return;

    let pendingWindowCommand = false;
    let objectives = level.tasks;
    const keys: string[] = [];
    const observed = new Set<string>();
    let lastDocument: EditorState['doc'] | undefined;
    let outcome: DraftOutcome | undefined;
    const initialFiles = {
      [level.config.filename]: level.initialText.join('\n'),
      ...level.files,
    };
    const files = new VirtualFiles(initialFiles);
    const names = new WeakMap<EditorView, string>();

    const publishMode = (view: EditorView) => {
      if (!names.has(view)) return;
      const mode = getMode(getCM(view));
      setGameState(previous => previous.mode === mode ? previous : { ...previous, mode });
    };

    const sync = (view: EditorView, command?: string) => {
      const name = names.get(view);
      if (name === undefined) return;
      if (name === HELP_FILE) return publishMode(view);
      const cm = getCM(view);
      const vimState = cm?.state.vim;
      const mode = getMode(cm);
      // CodeMirror's selection head is exclusive; Vim's Visual cursor is inclusive.
      const snapshot = getEditorSnapshot(view, vimState?.visualMode ? vimState.sel.head : undefined);
      const tasks = validateTasks(objectives, { ...snapshot, mode, keys, command });
      const draftChanged = !!level.inspectDraft && snapshot.doc !== lastDocument;
      const requiredEdit = level.config.guidedEdit;
      const missingEdit = requiredEdit && !observed.has(requiredEdit) ? requiredEdit
        : requiredEdit === 'r' && !observed.has('insert') ? 'Insert mode' : undefined;
      if (level.inspectDraft) {
        if (draftChanged) {
          lastDocument = snapshot.doc;
          outcome = level.inspectDraft(snapshot.doc.toString());
          setDraft(outcome);
        }
        if (mode === 'INSERT') observed.add('Insert mode');
        if (command) observed.add(command);
        if (command === ':w' && outcome?.ready && !missingEdit) {
          setCurrentLevel({ ...level, observed: [...observed].map(edit => edit === 'insert' ? 'Desk restored in Insert mode' : edit) });
        }
      }
      const nextObjective = command !== ':w' ? undefined : outcome
        ? !outcome.ready
          ? 'Keep editing the current draft, then write again.'
          : missingEdit
            ? `AETHELGARD: demonstrate ${missingEdit} on the designated edit before submitting.`
            : undefined
        : tasks.find(task => !task.completed)?.description;
      const objectiveAdvanced = tasks !== objectives;
      setGameState(previous => updateGameState(
        previous,
        snapshot.cursor,
        mode,
        command,
        nextObjective,
        objectiveAdvanced || draftChanged,
      ));
      if (!objectiveAdvanced) return;
      const completed = tasks.filter((task, index) => task.completed && !objectives[index].completed);
      objectives = tasks;
      setCurrentLevel({ ...level, tasks });
      const summary = `Step complete: ${completed.map(task => task.description).join(' ')}`;
      const latestFragment = getLatestLoreFragment(completed);
      setIntercept(previous => ({
        id: (previous?.id ?? 0) + 1,
        text: latestFragment ?? summary,
        announcement: latestFragment ? `${summary} — ${latestFragment}` : summary,
      }));
    };

    const report = (message: string) => setGameState(previous =>
      previous.status === 'PLAYING' ? { ...previous, message } : previous,
    );

    const moveWindowFocus = (key: string, view: EditorView) => {
      if (!names.has(view)) return;
      const target = getWindowTarget(key, view, main, splitView.current);
      if (!target) return report('NO WINDOW IN THAT DIRECTION');
      target.focus();
      sync(target, `:wincmd ${key}`);
    };

    const handleKey = (event: KeyboardEvent, view: EditorView, scheduleSync: (view: EditorView) => void) => {
      if (['Shift', 'Control', 'Alt', 'Meta'].includes(event.key)) return;
      if (event.key === 'Tab') {
        pendingWindowCommand = false;
        return;
      }
      const cm = getCM(view);
      const insert = !!cm?.state.vim.insertMode;
      const dialog = !!getPrompt(cm);
      setGameState(previous => recordKeystroke(previous, level.config.maxKeystrokes));

      if (isWindowCommand(event, insert, dialog)) {
        event.preventDefault();
        event.stopImmediatePropagation();
        pendingWindowCommand = true;
        return;
      }
      if (pendingWindowCommand) {
        pendingWindowCommand = false;
        event.preventDefault();
        event.stopImmediatePropagation();
        moveWindowFocus(event.key, view);
        return;
      }

      recordNormalKey(keys, event, insert, dialog);
      scheduleSync(view);
    };

    const makeView = (parent: HTMLElement, name: string, text: string) => {
      const readOnly = name === HELP_FILE;
      const technique = !readOnly && name === level.config.filename ? level.config.guidedEdit : undefined;
      let cm: VimAdapter | null = null;
      let previousEdit: NonNullable<VimAdapter['state']['vim']>['lastEditInputState'];
      let inputKey: string | undefined;
      let normalMode = false;
      let proof: { doc: EditorState['doc']; edit: GuidedEdit | 'insert' } | undefined;
      let syncScheduled = false;
      const scheduleSync = (view: EditorView) => {
        if (syncScheduled) return;
        syncScheduled = true;
        queueMicrotask(() => {
          syncScheduled = false;
          if (view.dom.contains(document.activeElement)) sync(view);
        });
      };
      const view = new EditorView({
        doc: text,
        parent,
        extensions: [
          vim({ status: true }),
          lineNumbers(),
          highlightActiveLineGutter(),
          highlightSpecialChars(),
          history(),
          drawSelection(),
          highlightActiveLine(),
          keymap.of([...defaultKeymap, ...historyKeymap]),
          editorTheme,
          EditorState.readOnly.of(readOnly),
          EditorView.editable.of(!readOnly),
          ...(readOnly ? [EditorView.lineWrapping] : []),
          EditorView.contentAttributes.of({
            'aria-label': readOnly ? 'Neovim help' : 'Vim editor',
            ...(readOnly ? { tabindex: '0' } : {}),
          }),
          ...(technique ? [EditorState.changeFilter.of(transaction => {
            const before = transaction.startState.doc;
            const after = transaction.newDoc;
            if (!transaction.docChanged || before.eq(after) || transaction.isUserEvent('undo') || transaction.isUserEvent('redo')) return true;

            // Vim records the operation before dispatching its edit. A fresh edit record
            // inside that operation distinguishes execution from a keypress or browser edit.
            const vimState = cm?.state.vim;
            const edit = vimState?.lastEditInputState;
            const action = vimState?.lastEditActionCommand;
            let executed: GuidedEdit | 'insert' | undefined;
            if (technique === 'r' && vimState?.insertMode && !cm?.state.overwrite && transaction.isUserEvent('input.type')) {
              executed = 'insert';
            } else if (cm?.curOp?.isVimOp && normalMode && edit && edit !== previousEdit) {
              if (technique === 'r' && action && action.action === 'replace') executed = 'r';
              if (edit.operator === 'delete') {
                if (technique === 'dd' && inputKey === 'd' && edit.motion === 'expandToLine') executed = 'dd';
                if (technique === 'x' && inputKey === 'x' && edit.motion === 'moveByCharacters') executed = 'x';
              }
            }
            const permission = checkOpeningEdit(technique, before.toString(), after.toString(), executed, observed);
            if (permission.kind === 'deny') {
              queueMicrotask(() => report(permission.message));
              return false;
            }
            if (permission.kind === 'demonstrated') proof = { doc: after, edit: permission.edit };
            return true;
          })] : []),
          EditorView.updateListener.of(update => {
            if (level.inspectDraft && update.docChanged) {
              const demonstrated = proof?.doc.eq(update.state.doc) ? proof.edit : undefined;
              if (demonstrated) observed.add(demonstrated);
              proof = undefined;
              if (demonstrated === 'r') report('AETHELGARD RECORDS: Insert mode authorized. Restore the desk.');
              else if (technique) setGameState(previous => previous.message.startsWith('AETHELGARD')
                ? { ...previous, message: '' } : previous);
              for (const tx of update.transactions) {
                if (tx.isUserEvent('undo')) observed.add('Undo');
                if (tx.isUserEvent('redo')) observed.add('Redo');
              }
            }
            if (update.docChanged || update.selectionSet) scheduleSync(update.view);
          }),
        ],
      });
      names.set(view, name);
      cm = getCM(view);
      if (technique) cm?.on('inputEvent', (event: { key?: string }) => {
        const vimState = cm?.state.vim;
        previousEdit = vimState?.lastEditInputState;
        inputKey = event.key;
        normalMode = !!vimState && !vimState.insertMode && !vimState.visualMode && !cm?.state.dialog;
      });
      cm?.on('dialog', () => {
        handleDialogEvent(cm, text =>
          setNotification(previous => ({ id: (previous?.id ?? 0) + 1, text })),
        );
        publishMode(view);
      });
      const adapter = cm;
      adapter?.on('vim-mode-change', ({ mode }: { mode: string }) => {
        const insertLocked = technique === 'dd' || (technique === 'r' && !observed.has('r'));
        const message = (mode === 'insert' || mode === 'replace') && insertLocked
          ? technique === 'dd'
            ? 'AETHELGARD SPOOL: text insertion is locked. Use dd in Normal mode to remove the failed job.'
            : 'AETHELGARD RECORDS: Insert mode unlocks after the operator correction. Use r on the zero.'
          : technique && mode === 'visual'
            ? 'AETHELGARD: Visual mode is not authorized at this station. Continue in Normal mode.'
            : undefined;
        if (message) queueMicrotask(() => {
          Vim.handleKey(adapter, '<Esc>', 'user');
          report(message);
        });
        scheduleSync(view);
      });
      view.dom.addEventListener('keydown', event => handleKey(event, view, scheduleSync), true);
      return view;
    };

    const main = makeView(mainParent, level.config.filename, initialFiles[level.config.filename]);

    const openSplit = (name: string, text: string) => {
      splitView.current = makeView(splitParent, name, text);
      setSplitFile(name);
    };

    const destroySplit = (view: EditorView) => {
      splitView.current = null;
      names.delete(view);
      view.destroy();
    };

    const closeSplit = (view: EditorView, command?: string) => {
      // The Ex dispatcher still uses the window while closing its prompt.
      queueMicrotask(() => {
        if (splitView.current !== view) return;
        destroySplit(view);
        setSplitFile(null);
        main.focus();
        sync(main, command);
      });
    };

    const onEx = (command: string, prefix: string, run: MissionEx) => {
      Vim.defineEx(command, prefix, (cm, params) => {
        const view = cm.cm6;
        const file = names.get(view);
        if (file !== undefined) run(view, file, params.argString?.trim() ?? '');
      });
    };

    const write = (view: EditorView, name: string, command = ':w') => {
      if (name === HELP_FILE) {
        report("E45: 'readonly' option is set");
        return false;
      }
      files.write(name, view.state.doc.toString());
      sync(view, command);
      return true;
    };

    const quitFile = (view: EditorView, name: string, force: boolean) => {
      const quittingMission = view === main;
      const result = files.canQuit(name, view.state.doc.toString(), { force, includeHidden: quittingMission });
      if (result.kind === 'error') return report(result.message);
      if (quittingMission) {
        // Let Vim close the command prompt before the dialog takes focus.
        queueMicrotask(() => {
          const dialog = exitDialog.current;
          if (!dialog || dialog.open) return;
          dialog.returnValue = '';
          dialog.showModal();
        });
        return;
      }
      files.discard(name);
      closeSplit(view);
    };

    const quit: MissionEx = (view, name, argument) => {
      const force = argument === '!';
      switch (getQuitAction(name === HELP_FILE, view === main, splitView.current !== null)) {
        case 'close-help': return closeSplit(view, force ? ':q!' : ':q');
        case 'reject-split': return report('CLOSE THE OTHER WINDOW FIRST');
        case 'close-split':
        case 'quit-main': return quitFile(view, name, force);
      }
    };

    const isOpenInOtherWindow = (view: EditorView, name: string) => {
      const other = view === main ? splitView.current : main;
      return other !== null && names.get(other) === name;
    };

    const showFile = (view: EditorView, name: string, text: string) => {
      names.set(view, name);
      if (view === main) setFileName(name);
      else setSplitFile(name);
      view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: text }, selection: { anchor: 0 } });
    };

    onEx('write', 'w', (view, name) => { write(view, name); });
    onEx('quit', 'q', quit);
    onEx('wq', 'wq', (view, name) => {
      if (write(view, name, ':wq')) quit(view, name, '');
    });
    onEx('help', 'h', (view, _name, topic) => {
      const current = splitView.current;
      const action = getSplitAction(getSplitKind(current, names), 'help');
      if (action === 'focus') return current?.focus();
      if (action === 'reject') return report('ONLY TWO WINDOWS ARE AVAILABLE');
      sync(view, `:help ${topic}`.trim());
      openSplit(HELP_FILE, HELP_TEXT);
    });
    onEx('edit', 'e', (view, currentName, name) => {
      if (currentName === HELP_FILE) return report('CLOSE HELP WITH :q FIRST');
      if (isOpenInOtherWindow(view, name)) return report('FILE IS ALREADY OPEN IN THE OTHER WINDOW');
      const result = files.open({ name, currentName, currentText: view.state.doc.toString() });
      if (result.kind === 'error') return report(result.message);
      if (name !== currentName) showFile(view, name, result.text);
      sync(view, `:e ${name}`);
    });
    onEx('vsplit', 'vs', (view, currentName, name) => {
      const result = files.read(name);
      if (result.kind === 'error') return report(result.message);
      if (getSplitAction(getSplitKind(splitView.current, names), 'file') !== 'open') {
        return report('ONLY TWO WINDOWS ARE AVAILABLE');
      }
      if (currentName === name) return report('FILE IS ALREADY OPEN IN THE OTHER WINDOW');
      openSplit(name, result.text);
      sync(view, `:vs ${name}`);
    });
    onEx('wincmd', 'winc', (view, _name, direction) => {
      // The Vim adapter refocuses the originating pane when it closes the prompt.
      queueMicrotask(() => moveWindowFocus(direction, view));
    });

    setFileName(level.config.filename);
    setSplitFile(null);
    setIntercept(null);
    main.focus();
    sync(main);

    return () => {
      if (splitView.current) destroySplit(splitView.current);
      names.delete(main);
      main.destroy();
    };
  }, [currentLevel?.id, setCurrentLevel, setGameState]);

  useEffect(() => {
    if (splitFile !== null) splitView.current?.focus();
  }, [splitFile]);

  if (!currentLevel) return null;

  return (
    <div className="mission-workspace flex flex-col gap-2 p-2 sm:gap-3 sm:p-4 lg:flex-row">
      <div role="status" className="sr-only">
        {notification && <span key={notification.id}>{notification.text}</span>}
      </div>
      <MissionObjectives level={currentLevel} draft={draft} />
      <div className="mission-buffer-stack flex min-w-0 flex-col gap-2">
        <EditorWindows
          fileName={fileName}
          splitFile={splitFile}
          helpFile={HELP_FILE}
          mainMount={mainMount}
          splitMount={splitMount}
        />
        <div
          role="status"
          aria-atomic="true"
          tabIndex={gameState.message ? 0 : undefined}
          className="max-h-[max(2.25rem,14dvh)] shrink-0 overflow-y-auto empty:sr-only focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[color:var(--tertiary-container)]"
        >
          {gameState.message && <p className="mission-message break-words border border-outline bg-surface-container-low px-2 py-1 text-sm text-on-surface">{gameState.message}</p>}
        </div>
        {currentLevel.inspectDraft
          ? <p role="status" className="shrink-0 border-l-2 border-secondary px-2 text-sm text-secondary">{draft?.feedback}</p>
          : <SignalIntercept intercept={intercept} />}
      </div>
      <dialog
        ref={exitDialog}
        aria-labelledby="campaign-exit-title"
        aria-describedby="campaign-exit-consequence"
        className="m-auto w-[calc(100%-2rem)] max-w-md border border-outline bg-surface-container-low p-4 text-on-surface backdrop:bg-surface backdrop:opacity-80 sm:p-6"
        onClose={event => {
          if (event.currentTarget.returnValue === 'leave') {
            setGameState(previous => ({ ...previous, status: 'LANDING', message: '' }));
          }
        }}
      >
        <h2 id="campaign-exit-title" className="font-headline text-xl font-bold text-primary-container">Leave campaign?</h2>
        <p id="campaign-exit-consequence" className="mt-2">You’ll lose this run’s progress. Starting again begins at Level 1.</p>
        <form method="dialog" className="mt-4 flex flex-wrap gap-3">
          <Button type="submit" value="keep">Keep playing</Button>
          <Button type="submit" value="leave" variant="secondary">Leave campaign</Button>
        </form>
      </dialog>
    </div>
  );
};
