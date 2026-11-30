export interface UrlParams {
  missionIndex: number | null;
  skipIntro: boolean;
  debug: boolean;
  tasks: string | null;
  startAtTask: number | null;
}

export function parseUrlParams(): UrlParams {
  if (typeof window === 'undefined') {
    return { missionIndex: null, skipIntro: false, debug: false, tasks: null, startAtTask: null };
  }
  const params = new URLSearchParams(window.location.search);
  const missionParam = params.get('mission') || params.get('level') || params.get('lvl') || params.get('m');
  const epParam = params.get('ep') || params.get('episode');
  let missionIndex: number | null = null;
  if (missionParam) {
    const id = parseInt(missionParam, 10);
    if (!isNaN(id) && id >= 1) missionIndex = id - 1; // 1-based to 0-based
  } else if (epParam) {
    const id = parseInt(epParam, 10);
    if (!isNaN(id) && id >= 1 && id <= 3) missionIndex = (id - 1) * 5; // chapter to first mission
  }
  const skipIntro =
    params.get('intro') === 'false' ||
    params.get('skipIntro') === 'true' ||
    params.get('skip') === 'true';
  const debug = params.get('debug') === 'true' || params.get('debug') === '1';
  const tasks = params.get('tasks') || params.get('task') || params.get('complete');
  const startAtTaskRaw = parseInt(params.get('startAtTask') || '', 10);
  const startAtTask = isNaN(startAtTaskRaw) ? null : startAtTaskRaw;
  return { missionIndex, skipIntro, debug, tasks, startAtTask };
}