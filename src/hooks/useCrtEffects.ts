import { useState, useCallback, useEffect } from 'react';

const STORAGE_KEY = 'crt-effects';

export function useCrtEffects(): [boolean, (enabled: boolean) => void] {
  const [enabled, setEnabled] = useState(() => {
    if (typeof window === 'undefined') return true;
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === null ? true : stored === 'true';
  });

  useEffect(() => {
    document.body.classList.toggle('crt-effects', enabled);
  }, [enabled]);

  const toggle = useCallback((value: boolean) => {
    setEnabled(value);
    localStorage.setItem(STORAGE_KEY, String(value));
  }, []);

  return [enabled, toggle];
}
