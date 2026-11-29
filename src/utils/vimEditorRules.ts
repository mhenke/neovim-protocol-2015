import type { GuideAction, GuidedEdit, Task } from '../types';

interface EditExecutionInput {
  technique: GuidedEdit;
  insertMode: boolean;
  overwrite: boolean;
  replaceAction: boolean;
  edit?: { operator?: string; motion?: string };
  sameAsPrevious: boolean;
  typedText: boolean;
  insideVimOp: boolean;
  normalMode: boolean;
  inputKey?: string;
}

function insertReplacement(input: EditExecutionInput): boolean {
  return input.technique === 'r' && input.insertMode && !input.overwrite && input.typedText;
}

function deleteEdit(input: EditExecutionInput): GuidedEdit | undefined {
  const { edit, technique, inputKey } = input;
  if (edit?.operator !== 'delete') return undefined;
  if (technique === 'dd' && inputKey === 'd' && edit.motion === 'expandToLine') return 'dd';
  return technique === 'x' && inputKey === 'x' && edit.motion === 'moveByCharacters' ? 'x' : undefined;
}

function operatorEdit(input: EditExecutionInput): GuidedEdit | undefined {
  if (!input.insideVimOp || !input.normalMode || !input.edit || input.sameAsPrevious) return undefined;
  if (input.technique === 'r' && input.replaceAction) return 'r';
  return deleteEdit(input);
}

export function executedEdit(input: EditExecutionInput): GuidedEdit | 'insert' | undefined {
  return insertReplacement(input) ? 'insert' : operatorEdit(input);
}

export function modeRestrictionMessage(
  technique: GuidedEdit | undefined,
  mode: string,
  observed: ReadonlySet<string>,
): string | undefined {
  const insertLocked = technique === 'dd' || (technique === 'r' && !observed.has('r'));
  if ((mode === 'insert' || mode === 'replace') && insertLocked) {
    return technique === 'dd'
      ? 'AETHELGARD SPOOL: text insertion is locked. Use dd in Normal mode to remove the failed job.'
      : 'AETHELGARD RECORDS: Insert mode unlocks after the operator correction. Use r on the zero.';
  }
  if (technique && mode === 'visual') {
    return 'AETHELGARD: Visual mode is not authorized at this station. Continue in Normal mode.';
  }
  return undefined;
}

export function observationLabel(actions: readonly GuideAction[], value: string): string {
  if (value === 'insert') return 'Desk restored in Insert mode';
  return actions.find(action => action.id === value)?.observed ?? value;
}

export function guidedDraftSteps(
  actions: readonly GuideAction[],
  hintFor: (action: GuideAction) => string | undefined,
  observed: ReadonlySet<string>,
  steps: readonly { description: string; keyHint?: string; completed: boolean }[],
) {
  return [
    ...actions.map(action => ({
      description: action.description,
      keyHint: hintFor(action),
      completed: observed.has(action.id),
    })),
    ...steps,
  ];
}

export function completionIntercept(
  completed: readonly Task[],
  previousId: number,
): { id: number; text: string; announcement: string } {
  const summary = `Step complete: ${completed.map(task => task.description).join(' ')}`;
  const fragment = [...completed].reverse().find(task => task.loreFragment)?.loreFragment;
  return {
    id: previousId + 1,
    text: fragment ?? summary,
    announcement: fragment ? `${summary} — ${fragment}` : summary,
  };
}
