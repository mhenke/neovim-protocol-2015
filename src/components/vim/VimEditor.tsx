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
import type { Task, VimMode } from '../../types';
import { validateTasks } from '../../utils/validateTasks';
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
import { EditorWindows, MissionObjectives, SignalIntercept } from './EditorPanels';

interface VimEditorProps {
  className?: string;
}

const HELP_TEXT = [
  'NVIM(1) — GHOST FIELD PROTOCOL // LOCAL MANUAL (READ-ONLY)',
  '',
  '[DEAD DROP // ECHO -72H]',
  '  Uplink handshake: // GHOST ONLINE',
  '  If the perimeter log cuts to carrier noise, scroll past it with Ctrl-d.',
  '  Close this manual with :q before editing.',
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
  '.cm-vim-panel input': { minWidth: '0', width: '0' },
  '.cm-vim-message': { whiteSpace: 'normal', overflowWrap: 'anywhere' },
  '&.cm-focused': { outline: '1px solid var(--primary-container)' },
});

export const VimEditor: React.FC<VimEditorProps> = ({ className = '' }) => {
  const { gameState, setGameState, currentLevel, setCurrentLevel } = useGame();
  const levelRef = useRef(currentLevel);
  levelRef.current = currentLevel;
  const mainMount = useRef<HTMLDivElement>(null);
  const splitMount = useRef<HTMLDivElement>(null);
  const splitView = useRef<EditorView | null>(null);
  const [fileName, setFileName] = useState(currentLevel?.config.filename ?? '');
  const [splitFile, setSplitFile] = useState<string | null>(null);
  const [intercept, setIntercept] = useState<{ id: number; text: string; announcement: string } | null>(null);
  const [notification, setNotification] = useState<{ id: number; text: string } | null>(null);

  useEffect(() => {
    const level = levelRef.current;
    const mainParent = mainMount.current;
    const splitParent = splitMount.current;
    if (!level || !mainParent || !splitParent) return;

    let pendingWindowCommand = false;
    let objectives = level.tasks;
    const keys: string[] = [];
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
      const tasks = validateTasks(objectives, { ...snapshot, keys, command });
      setGameState(previous => updateGameState(
        previous,
        snapshot.cursor,
        mode,
        command,
        tasks.every(task => task.completed),
      ));
      if (!tasks.some((task, index) => task !== objectives[index])) return;
      const completed = tasks.filter((task, index) => task.completed && !objectives[index].completed);
      objectives = tasks;
      setCurrentLevel({ ...level, tasks });
      if (completed.length === 0) return;
      const summary = `Objective complete: ${completed.map(task => task.description).join(' ')}`;
      const latestFragment = getLatestLoreFragment(completed);
      setIntercept(previous => ({
        id: (previous?.id ?? 0) + 1,
        text: latestFragment ?? summary,
        announcement: latestFragment ? `${summary} — ${latestFragment}` : summary,
      }));
    };

    const report = (message: string) => setGameState(previous => ({ ...previous, message }));

    const moveWindowFocus = (key: string, view: EditorView) => {
      const target = getWindowTarget(key, view, main, splitView.current);
      if (!target) return report('NO WINDOW IN THAT DIRECTION');
      target.focus();
      sync(target, `Ctrl-w ${key}`);
    };

    const handleKey = (event: KeyboardEvent, view: EditorView) => {
      if (['Shift', 'Control', 'Alt', 'Meta'].includes(event.key)) return;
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
      queueMicrotask(() => sync(view));
    };

    const makeView = (parent: HTMLElement, name: string, text: string) => {
      const readOnly = name === HELP_FILE;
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
          EditorView.updateListener.of(update => {
            if (update.docChanged || update.selectionSet) sync(update.view);
          }),
        ],
      });
      names.set(view, name);
      const cm = getCM(view);
      cm?.on('dialog', () => {
        handleDialogEvent(cm, text =>
          setNotification(previous => ({ id: (previous?.id ?? 0) + 1, text })),
        );
        publishMode(view);
      });
      cm?.on('vim-mode-change', () => sync(view));
      view.dom.addEventListener('keydown', event => handleKey(event, view), true);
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
        setGameState(previous => ({ ...previous, status: 'LANDING', message: '' }));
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
    <div className={`mission-workspace flex min-h-0 flex-col gap-2 p-2 sm:gap-3 sm:p-4 lg:flex-row ${className}`}>
      <div role="status" className="sr-only">
        {notification && <span key={notification.id}>{notification.text}</span>}
      </div>
      <MissionObjectives tasks={currentLevel.tasks} timeLeft={gameState.timeLeft} />
      <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-2">
        <EditorWindows
          fileName={fileName}
          splitFile={splitFile}
          helpFile={HELP_FILE}
          mainMount={mainMount}
          splitMount={splitMount}
        />
        <SignalIntercept intercept={intercept} />
      </div>
    </div>
  );
};
