export interface UrlParams {
  missionIndex: number | null;
  skipIntro: boolean;
  debug: boolean;
}

export function parseUrlParams(): UrlParams {
  if (typeof window === 'undefined') {
    return { missionIndex: null, skipIntro: false, debug: false };
  }
  const params = new URLSearchParams(window.location.search);
  const missionParam = params.get('mission') || params.get('level') || params.get('lvl') || params.get('m');
  let missionIndex: number | null = null;
  if (missionParam) {
    const id = parseInt(missionParam, 10);
    if (!isNaN(id) && id >= 1) missionIndex = id - 1; // 1-based to 0-based
  }
  const skipIntro =
    params.get('intro') === 'false' ||
    params.get('skipIntro') === 'true' ||
    params.get('skip') === 'true';
  const debug = params.get('debug') === 'true' || params.get('debug') === '1';
  return { missionIndex, skipIntro, debug };
}