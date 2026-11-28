import type { EditorView } from '@codemirror/view';

type SplitKind = 'help' | 'file';
type SplitAction = 'open' | 'focus' | 'reject';
type QuitAction = 'close-help' | 'close-split' | 'quit-main' | 'reject-split';

export const HELP_FILE = '[Neovim help]';

export function getSplitKind(
  view: EditorView | null,
  names: WeakMap<EditorView, string>,
): SplitKind | null {
  if (!view) return null;
  return names.get(view) === HELP_FILE ? 'help' : 'file';
}

export function getWindowTarget(
  key: string,
  current: EditorView,
  main: EditorView | null,
  split: EditorView | null,
): EditorView | null {
  const target = key === 'h' ? main : key === 'l' ? split : null;
  return target && target !== current ? target : null;
}

export function getSplitAction(current: SplitKind | null, requested: SplitKind): SplitAction {
  if (!current) return 'open';
  return current === 'help' && requested === 'help' ? 'focus' : 'reject';
}

export function getQuitAction(help: boolean, main: boolean, hasSplit: boolean): QuitAction {
  if (help) return 'close-help';
  if (!main) return 'close-split';
  return hasSplit ? 'reject-split' : 'quit-main';
}
