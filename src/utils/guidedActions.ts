import type { GuideAction } from '../types';

type GuideProgress = ReadonlyMap<string, number>;

export function initialGuideProgress(actions: readonly GuideAction[]): Map<string, number> {
  return new Map(actions.map(action => [action.id, 0]));
}

export function observeGuideCommands(
  actions: readonly GuideAction[],
  progress: GuideProgress,
  command: string | undefined,
): { changed: boolean; completed: string[]; progress: Map<string, number> } {
  const next = new Map(progress);
  const completed: string[] = [];
  if (!command) return { changed: false, completed, progress: next };
  for (const action of actions) {
    const index = next.get(action.id) ?? 0;
    if (!action.steps[index]?.commands.includes(command)) continue;
    next.set(action.id, index + 1);
    if (index + 1 === action.steps.length) completed.push(action.id);
  }
  return { changed: true, completed, progress: next };
}

export function guideHint(action: GuideAction, progress: GuideProgress): string | undefined {
  return action.steps[progress.get(action.id) ?? 0]?.hint;
}

export function missingGuideActions(
  actions: readonly GuideAction[],
  completed: ReadonlySet<string>,
): string | undefined {
  return actions.find(action => !completed.has(action.id))?.message;
}
