import { useSyncExternalStore } from 'react';

// ADR-0001 (adapted): the editor view requires 1024 CSS px and a hardware
// keyboard. Cinematic surfaces (briefing, debrief, landing, chapter complete) are
// exempt so zoomed/low-vision players still get the story.
const VIEWPORT_FLOOR_CSS_PX = 1024;

const WIDTH_QUERY = `(min-width: ${VIEWPORT_FLOOR_CSS_PX}px)`;
const TOUCH_ONLY_QUERY = '(hover: none) and (pointer: coarse)';

function subscribe(query: string) {
  return (onChange: () => void) => {
    const media = window.matchMedia?.(query);
    media?.addEventListener('change', onChange);
    return () => media?.removeEventListener('change', onChange);
  };
}

function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(subscribe(query), () => window.matchMedia?.(query).matches ?? false);
}

export function useTouchOnly(): boolean {
  return useMediaQuery(TOUCH_ONLY_QUERY);
}

export function useAtFloor(): boolean {
  return useMediaQuery(WIDTH_QUERY);
}

export function useEditorView(): boolean {
  return useAtFloor() && !useTouchOnly();
}