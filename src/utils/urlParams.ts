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
  // Support both query params (?mission=3) and hash routes (/#/mission/3)
  const hash = window.location.hash.replace(/^#\/?/, '');
  const hashParams = new URLSearchParams(hash.includes('?') ? hash.split('?')[1] : '');
  const hashPath = hash.split('?')[0];
  const hashMissionMatch = hashPath.match(/^mission\/(\d+)$/i) || hashPath.match(/^m\/(\d+)$/i) || hashPath.match(/^level\/(\d+)$/i);

  const params = new URLSearchParams(window.location.search);
  // Merge: query params take precedence, then hash params
  const get = (key: string) => params.get(key) ?? hashParams.get(key);

  const missionParam = get('mission') || get('level') || get('lvl') || get('m') || (hashMissionMatch ? hashMissionMatch[1] : null);
  const epParam = get('ep') || get('episode');
  let missionIndex: number | null = null;
  if (missionParam) {
    const id = parseInt(missionParam, 10);
    if (!isNaN(id) && id >= 1) missionIndex = id - 1; // 1-based to 0-based
  } else if (epParam) {
    const id = parseInt(epParam, 10);
    if (!isNaN(id) && id >= 1 && id <= 3) missionIndex = (id - 1) * 5; // chapter to first mission
  }
  const skipIntro =
    get('intro') === 'false' ||
    get('skipIntro') === 'true' ||
    get('skip') === 'true';
  const debug = get('debug') === 'true' || get('debug') === '1';
  const tasks = get('tasks') || get('task') || get('complete');
  const startAtTaskRaw = parseInt(get('startAtTask') || '', 10);
  const startAtTask = isNaN(startAtTaskRaw) ? null : startAtTaskRaw;
  return { missionIndex, skipIntro, debug, tasks, startAtTask };
}

export function buildMissionUrl(missionIndex: number): string {
  return `#/mission/${missionIndex + 1}`;
}