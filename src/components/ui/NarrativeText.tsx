import React, { useEffect, useState, useRef, useSyncExternalStore } from 'react';
import { useCrtEffects } from '../../hooks/useCrtEffects';

interface NarrativeTextProps {
  text: string;
  speed?: number;
  className?: string;
  reveal?: boolean;
  onComplete?: () => void;
}

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)');

function subscribeToMotion(listener: () => void) {
  const preference = reducedMotion();
  preference.addEventListener('change', listener);
  return () => preference.removeEventListener('change', listener);
}

export const NarrativeText: React.FC<NarrativeTextProps> = ({ 
  text, 
  speed = 30,
  className = '',
  reveal = false,
  onComplete 
}) => {
  const [index, setIndex] = useState(0);
  const [crtEnabled] = useCrtEffects();
  const reduce = useSyncExternalStore(subscribeToMotion, () => reducedMotion().matches);
  const complete = reveal || reduce || !crtEnabled || index >= text.length;
  const onCompleteRef = useRef(onComplete);
  useEffect(() => { onCompleteRef.current = onComplete; }, [onComplete]);

  useEffect(() => {
    if (complete) {
      if (index < text.length) setIndex(text.length);
      else onCompleteRef.current?.();
      return;
    }
    const timeout = setTimeout(() => setIndex(index + 1), speed);
    return () => clearTimeout(timeout);
  }, [complete, index, text.length, speed]);

  return (
    <div className={`relative text-on-surface ${className}`}>
      <p className={`whitespace-pre-line font-body ${complete ? '' : 'opacity-0'}`}>{text}</p>
      {!complete && (
        <p aria-hidden="true" className="absolute inset-0 whitespace-pre-line font-body">
          {text.slice(0, index)}
        </p>
      )}
    </div>
  );
};
