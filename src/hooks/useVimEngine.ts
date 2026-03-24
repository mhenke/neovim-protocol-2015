// src/hooks/useVimEngine.ts
import { useState, useCallback } from 'react';
import { fsHelpers } from '../utils/fsHelpers';

export type VimMode = 'normal' | 'insert' | 'visual' | 'command';

export interface VimState {
  content: string;
  cursorPosition: number;
  mode: VimMode;
  commandBuffer: string;
}

export const useVimEngine = (initialContent: string = '') => {
  const [vimState, setVimState] = useState<VimState>({
    content: initialContent,
    cursorPosition: 0,
    mode: 'normal',
    commandBuffer: '',
  });

  const insertText = useCallback((text: string) => {
    setVimState(prev => {
      const newContent = fsHelpers.insertTextAtCursor(text, prev.content, prev.cursorPosition);
      return {
        ...prev,
        content: newContent,
        cursorPosition: prev.cursorPosition + text.length,
      };
    });
  }, []);

  const deleteText = useCallback((count: number = 1) => {
    setVimState(prev => {
      const newContent = fsHelpers.deleteTextAtCursor(prev.content, prev.cursorPosition.toString(), count);
      return {
        ...prev,
        content: newContent,
        cursorPosition: Math.max(0, prev.cursorPosition - count),
      };
    });
  }, []);

  const moveCursor = useCallback((direction: 'left' | 'right') => {
    setVimState(prev => {
      const newPosition = fsHelpers.moveCursor(prev.cursorPosition, direction, prev.content, prev.content.split('\n'));
      return {
        ...prev,
        cursorPosition: newPosition,
      };
    });
  }, []);

  const switchMode = useCallback((mode: VimMode) => {
    setVimState(prev => ({
      ...prev,
      mode,
    }));
  }, []);

  const handleKeyDown = useCallback((key: string) => {
    // Basic key handling for vim modes
    switch (vimState.mode) {
      case 'insert':
        if (key === 'Escape') {
          switchMode('normal');
        } else {
          insertText(key);
        }
        break;
      case 'normal':
        switch (key) {
          case 'i':
            switchMode('insert');
            break;
          case 'h':
            moveCursor('left');
            break;
          case 'l':
            moveCursor('right');
            break;
          case 'x':
            deleteText(1);
            break;
        }
        break;
    }
  }, [vimState.mode, insertText, moveCursor, deleteText, switchMode]);

  return {
    ...vimState,
    handleKeyDown,
    insertText,
    deleteText,
    moveCursor,
    switchMode,
  };
};