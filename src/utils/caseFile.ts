import type { CaseFileEntry, Mission } from '../types';

export function fileMission(entries: readonly CaseFileEntry[], mission: Mission): CaseFileEntry[] {
  const evidence = [
    ...mission.tasks.filter(task => task.completed && task.loreFragment).map(task => task.loreFragment),
    ...(mission.observed ?? []),
  ].filter((value, index, all) => value && all.indexOf(value) === index);
  const entry: CaseFileEntry = {
    missionId: mission.config.id,
    objective: mission.config.objective,
    evidence,
  };
  return [...entries.filter(previous => previous.missionId !== entry.missionId), entry];
}
