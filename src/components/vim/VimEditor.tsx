import React, { useEffect, useRef, useState } from 'react';
import { basicSetup, EditorView } from 'codemirror';
import { EditorState } from '@codemirror/state';
import { getCM, Vim, vim } from '@replit/codemirror-vim';
import { useGame } from '../../contexts/GameContext';
import { VimMode } from '../../types';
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
import { getQuitAction, getSplitAction, getWindowTarget } from '../../utils/windowCommands';
import { EditorWindows, MissionObjectives } from './EditorPanels';

interface VimEditorProps {
  className?: string;
}

const HELP_FILE = '[Neovim help]';
const HELP_TEXT = [
  'NEOVIM PROTOCOL: BEGINNER HELP',
  '',
  'This is the simulator’s short guide, not the full Neovim help.',
  'Normal mode: h left, j down, k up, l right; w moves by words.',
  'Insert mode: i inserts text; Esc returns to Normal mode.',
  ':w writes the in-memory file. :e filename opens a mission file.',
  ':q closes this help window. Press Enter after a colon command.',
  '',
  'Full Neovim documentation: https://neovim.io/doc/user/',
].join('\n');

const levelFiles: Record<number, Record<string, string>> = {
  5: {
    'manifest_part_2.log': '// manifest_part_2.log\nTRACE: secondary manifest accessed.',
  },
  11: {
    'credentials.cfg': '// credentials.cfg\naccess=authorized\nsource=main.log',
  },
};

const editorTheme = EditorView.theme({
  '&': { height: '100%', backgroundColor: 'var(--surface)', color: 'var(--on-surface)' },
  '.cm-scroller': { overflow: 'auto', fontFamily: "'Fira Code', monospace" },
  '.cm-content': { caretColor: 'var(--primary-container)' },
  '.cm-gutters': { backgroundColor: 'var(--surface-container-lowest)', color: 'var(--outline)', border: 'none' },
  '.cm-panels': { backgroundColor: 'var(--surface-container-lowest)', color: 'var(--on-surface)' },
  '&.cm-focused': { outline: '1px solid var(--primary-container)' },
});

export const VimEditor: React.FC<VimEditorProps> = ({ className = '' }) => {
  const { gameState, setGameState, currentLevel, setCurrentLevel } = useGame();
  const levelRef = useRef(currentLevel);
  levelRef.current = currentLevel;
  const mainMount = useRef<HTMLDivElement>(null);
  const splitMount = useRef<HTMLDivElement>(null);
  const mainView = useRef<EditorView | null>(null);
  const splitView = useRef<EditorView | null>(null);
  const makeView = useRef<((parent: HTMLElement, name: string, text: string) => EditorView) | null>(null);
  const filesRef = useRef<VirtualFiles | null>(null);
  const [fileName, setFileName] = useState(currentLevel?.config.filename ?? '');
  const [splitFile, setSplitFile] = useState<string | null>(null);

  useEffect(() => {
    const level = levelRef.current;
    if (!level || !mainMount.current) return;

    let closed = false;
    let pendingWindowCommand = false;
    const keys: string[] = [];
    const initialFiles = {
      [level.config.filename]: level.initialText.join('\n'),
      ...levelFiles[level.id],
    };
    const files = new VirtualFiles(initialFiles);
    filesRef.current = files;
    const names = new WeakMap<EditorView, string>();

    const sync = (view: EditorView, command?: string) => {
      const current = levelRef.current;
      if (closed || !current || names.get(view) === HELP_FILE) return;
      const snapshot = getEditorSnapshot(view);
      const tasks = validateTasks(current.tasks, { ...snapshot, keys, command });
      if (tasks.some((task, index) => task !== current.tasks[index])) {
        const updated = { ...current, tasks };
        levelRef.current = updated;
        setCurrentLevel(updated);
      }
      const cm = getCM(view);
      const mode = VimMode[getVimModeName(!!cm?.state.dialog, cm?.state.vim)];
      setGameState(previous => updateGameState(
        previous,
        snapshot,
        mode,
        command,
        tasks.every(task => task.completed),
      ));
    };

    const report = (message: string) => setGameState(previous => ({ ...previous, message }));

    const handleKey = (event: KeyboardEvent, view: EditorView) => {
      if (['Shift', 'Control', 'Alt', 'Meta'].includes(event.key)) return;
      const cm = getCM(view);
      const insert = !!cm?.state.vim.insertMode;
      const dialog = !!cm?.state.dialog;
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
        const target = getWindowTarget(event.key, view, mainView.current, splitView.current);
        if (target) {
          target.focus();
          sync(target, `Ctrl-w ${event.key}`);
        } else {
          report('NO WINDOW IN THAT DIRECTION');
        }
        return;
      }

      recordNormalKey(keys, event, insert, dialog);
      queueMicrotask(() => sync(view));
    };

    makeView.current = (parent, name, text) => {
      const view = new EditorView({
        doc: text,
        parent,
        extensions: [
          vim({ status: true }),
          basicSetup,
          editorTheme,
          EditorState.readOnly.of(name === HELP_FILE),
          EditorView.editable.of(name !== HELP_FILE),
          EditorView.contentAttributes.of({
            'aria-label': `Vim editor: ${name}`,
            ...(name === HELP_FILE ? { tabindex: '0' } : {}),
          }),
          EditorView.updateListener.of(update => {
            if (update.docChanged || update.selectionSet) sync(update.view);
          }),
        ],
      });
      names.set(view, name);
      view.dom.addEventListener('keydown', event => handleKey(event, view), true);
      return view;
    };

    const write = (cm: { cm6: EditorView }, command = ':w') => {
      const view = cm.cm6;
      const name = names.get(view);
      if (!name) return false;
      if (name === HELP_FILE) {
        report("E45: 'readonly' option is set");
        return false;
      }
      files.write(name, view.state.doc.toString());
      sync(view, command);
      return true;
    };

    const quit = (cm: { cm6: EditorView }, params: { argString?: string } = {}) => {
      const view = cm.cm6;
      const name = names.get(view);
      if (!name) return;
      const force = params.argString?.trim() === '!';
      const action = getQuitAction(name === HELP_FILE, view === mainView.current, !!splitView.current);
      if (action === 'close-help') {
        setSplitFile(null);
        mainView.current?.focus();
        if (mainView.current) sync(mainView.current, force ? ':q!' : ':q');
        return;
      }
      if (action === 'reject-split') return report('CLOSE THE OTHER WINDOW FIRST');
      const result = files.canQuit(name, view.state.doc.toString(), {
        force,
        includeHidden: view === mainView.current,
      });
      if (result.ok === false) return report(result.message);
      if (action === 'close-split') {
        files.discard(name);
        setSplitFile(null);
        mainView.current?.focus();
      } else {
        setGameState(previous => ({ ...previous, status: 'LANDING', message: '' }));
      }
    };

    Vim.defineEx('write', 'w', cm => { write(cm); });
    Vim.defineEx('quit', 'q', quit);
    Vim.defineEx('wq', 'wq', cm => { if (write(cm, ':wq')) quit(cm); });
    Vim.defineEx('help', 'h', (cm: { cm6: EditorView }, params: { argString?: string }) => {
      const current = splitView.current;
      const action = getSplitAction(current ? names.get(current) === HELP_FILE ? 'help' : 'file' : null, 'help');
      if (action === 'focus') return current?.focus();
      if (action === 'reject') return report('ONLY TWO WINDOWS ARE AVAILABLE');
      const topic = String(params.argString ?? '').trim();
      sync(cm.cm6, `:help${topic ? ` ${topic}` : ''}`);
      setSplitFile(HELP_FILE);
    });
    Vim.defineEx('edit', 'e', (cm: { cm6: EditorView }, params: { argString?: string }) => {
      const view = cm.cm6;
      const name = String(params.argString ?? '').trim();
      const currentName = names.get(view);
      if (currentName === HELP_FILE) return report('CLOSE HELP WITH :q FIRST');
      if (!currentName) return;
      const result = files.open(name, currentName, view.state.doc.toString());
      if (result.ok === false) return report(result.message);
      names.set(view, name);
      if (view === mainView.current) setFileName(name);
      view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: result.text }, selection: { anchor: 0 } });
      sync(view, `:e ${name}`);
    });
    Vim.defineEx('vsplit', 'vs', (cm: { cm6: EditorView }, params: { argString?: string } = {}) => {
      const name = String(params.argString ?? '').trim();
      const result = files.read(name);
      if (result.ok === false) return report(result.message);
      const current = splitView.current;
      const kind = current ? names.get(current) === HELP_FILE ? 'help' : 'file' : null;
      // shortcut: one secondary split per level; expand if a challenge needs more.
      if (getSplitAction(kind, 'file') !== 'open') return report('ONLY TWO WINDOWS ARE AVAILABLE');
      setSplitFile(name);
      sync(cm.cm6, `:vs ${name}`);
    });

    setFileName(level.config.filename);
    const view = makeView.current(mainMount.current, level.config.filename, initialFiles[level.config.filename]);
    mainView.current = view;
    view.focus();
    sync(view);

    return () => {
      closed = true;
      mainView.current = null;
      makeView.current = null;
      filesRef.current = null;
      view.destroy();
    };
  }, [currentLevel?.id, setCurrentLevel, setGameState]);

  useEffect(() => {
    if (!splitFile || !splitMount.current || !makeView.current) return;
    const result = splitFile === HELP_FILE ? null : filesRef.current?.read(splitFile);
    const text = splitFile === HELP_FILE ? HELP_TEXT : result?.ok ? result.text : undefined;
    if (text === undefined) return;
    const view = makeView.current(splitMount.current, splitFile, text);
    splitView.current = view;
    view.focus();
    return () => {
      splitView.current = null;
      view.destroy();
    };
  }, [splitFile]);

  if (!currentLevel) return null;

  return (
    <div className={`flex h-full min-h-0 flex-col gap-3 p-4 lg:flex-row ${className}`}>
      <aside className="max-h-48 overflow-auto border border-outline p-3 lg:max-h-none lg:w-80 lg:shrink-0">
        <h2 className="mb-2 font-headline font-bold text-primary-container">MISSION OBJECTIVES</h2>
        <ol className="space-y-3 text-sm" aria-label="Mission objectives">
          {currentLevel.tasks.map((task, index) => (
            <li key={index}>
              <span className={task.completed ? 'text-primary-container' : 'text-on-surface'}>
                {task.completed ? '[x]' : '[ ]'} {task.description}
              </span>
              {task.keyHint && <div className="text-on-surface-variant">Hint: {task.keyHint}</div>}
            </li>
          ))}
        </ol>
        <p className="mt-4 text-on-surface-variant">Complete the objectives, then type :w and press Enter.</p>
        {gameState.timeLeft !== null && <p className="mt-2">TIME LEFT: {gameState.timeLeft}s</p>}
      </aside>
      <div className={`flex min-h-0 min-w-0 flex-1 gap-2 ${splitFile === HELP_FILE ? 'flex-col' : ''}`}>
        <section className="flex min-w-0 flex-1 flex-col border border-outline" aria-label={fileName}>
          <div className="bg-surface-container-lowest px-2 py-1 text-xs">{fileName}</div>
          <div ref={mainMount} className="min-h-0 flex-1" />
        </section>
        {splitFile && (
          <section className={`flex min-w-0 flex-1 flex-col border border-outline ${splitFile === HELP_FILE ? 'order-first' : ''}`} aria-label={splitFile}>
            <div className="bg-surface-container-lowest px-2 py-1 text-xs">{splitFile}</div>
            <div ref={splitMount} className="min-h-0 flex-1" />
          </section>
        )}
      </div>
    </div>
  );
};
