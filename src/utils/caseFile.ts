import type { CaseFileEntry, Mission } from '../types';

export function fileMission(entries: readonly CaseFileEntry[], mission: Mission): CaseFileEntry[] {
  const evidence = [
    ...mission.tasks.filter(task => task.completed && task.loreFragment).map(task => task.loreFragment),
    ...(mission.observed ?? []),
  ].filter((value, index, all): value is string => !!value && all.indexOf(value) === index);
  // Extract the investigative lead from the lore reveal (last sentence).
  const sentences = (mission.loreReveal ?? '').split(/(?<=[.!?])\s+/);
  const lead = sentences.length > 1 ? sentences[sentences.length - 1] : undefined;
  const entry: CaseFileEntry = {
    missionId: mission.config.id,
    objective: mission.config.objective,
    evidence,
    ...(lead ? { lead } : {}),
  };
  return [...entries.filter(previous => previous.missionId !== entry.missionId), entry];
}
