import { useState, useCallback, useEffect } from 'react';

const STORAGE_KEY = 'crt-effects';

export function useCrtEffects(): [boolean, (enabled: boolean) => void] {
  const [enabled, setEnabled] = useState(() => {
    if (typeof window === 'undefined') return true;
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored === null ? true : stored === 'true';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    document.body.classList.toggle('crt-effects', enabled);
  }, [enabled]);

  const toggle = useCallback((value: boolean) => {
    setEnabled(value);
    try {
      localStorage.setItem(STORAGE_KEY, String(value));
    } catch {
      // ignore storage failures (private mode, disabled storage)
    }
  }, []);

  return [enabled, toggle];
}
