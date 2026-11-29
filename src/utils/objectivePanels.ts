interface CheckStep {
  description: string;
  keyHint?: string;
  completed: boolean;
}

interface ChecklistTask {
  description: string;
  keyHint?: string;
  completed: boolean;
}

const SAVE_STEP: CheckStep = {
  description: 'Save the repaired file.',
  keyHint: 'Press Esc for Normal mode, type :w, then press Enter.',
  completed: false,
};

export function guidedChecklist(steps: readonly CheckStep[] | null | undefined): CheckStep[] | null {
  return steps ? [...steps, SAVE_STEP] : null;
}

export function checklistProgress(steps: readonly CheckStep[] | null) {
  return {
    index: steps?.findIndex(step => !step.completed),
    completed: steps?.filter(step => step.completed).length ?? 0,
  };
}

export function activeChecklistTask(tasks: readonly ChecklistTask[]) {
  const index = tasks.findIndex(task => !task.completed);
  return { index, task: tasks[index] };
}
