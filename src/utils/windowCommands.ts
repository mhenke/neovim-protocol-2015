import type { EditorView } from 'codemirror';

type SplitKind = 'help' | 'file';
type SplitAction = 'open' | 'focus' | 'reject';
type QuitAction = 'close-help' | 'close-split' | 'quit-main' | 'reject-split';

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
