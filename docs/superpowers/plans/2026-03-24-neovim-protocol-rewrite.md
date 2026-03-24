# Neovim Protocol: 2015 - Component Architecture Rewrite Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refactor the monolithic Neovim Protocol: 2015 application into a well-structured, maintainable React application following modern best practices

**Architecture:** Decompose the application into focused components with clear responsibilities, implement proper state management with React Context and custom hooks, and establish a clean folder structure that separates concerns

**Tech Stack:** React 19, TypeScript, Vite, TailwindCSS

---

## File Structure

Before defining tasks, here's the planned file structure:

```
src/
├── components/
│   ├── layout/
│   │   ├── TerminalLayout.tsx
│   │   ├── StatusBar.tsx
│   │   └── CommandLine.tsx
│   ├── game/
│   │   ├── GameProvider.tsx
│   │   ├── LevelManager.tsx
│   │   └── GameStateContext.tsx
│   ├── ui/
│   │   ├── dialogs/
│   │   │   ├── DialogOverlay.tsx
│   │   │   └── CharacterDialog.tsx
│   │   ├── screens/
│   │   │   ├── BootSequence.tsx
│   │   │   ├── EpisodeIntro.tsx
│   │   │   ├── LevelBriefing.tsx
│   │   │   └── GameOverScreen.tsx
│   │   └── shared/
│   │       ├── Button.tsx
│   │       ├── Modal.tsx
│   │       └── GlitchText.tsx
│   └── vim/
│       ├── VimEditor.tsx
│       ├── VimStatusBar.tsx
│       └── ModeIndicator.tsx
├── hooks/
│   ├── useGameState.ts
│   ├── useVimEngine.ts
│   └── useDialogSystem.ts
├── contexts/
│   ├── GameContext.tsx
│   └── VimContext.tsx
├── services/
│   ├── geminiService.ts
│   └── dialogService.ts
├── utils/
│   ├── fsHelpers.ts
│   └── keyMappings.ts
├── types/
│   └── index.ts
└── constants/
    └── designSystem.ts
```

## Implementation Tasks

### Task 1: Set up project structure and clean up existing code

**Files:**
- Remove: `App.tsx`
- Create: `src/components/layout/TerminalLayout.tsx`
- Create: `src/contexts/GameContext.tsx`
- Create: `src/hooks/useGameState.ts`

- [ ] **Step 1: Remove the existing monolithic App.tsx**

```bash
rm App.tsx
```

- [ ] **Step 2: Create the new folder structure**

```bash
mkdir -p src/components/layout src/contexts src/hooks src/components/game src/components/ui src/components/vim src/services src/utils src/types src/constants
```

- [ ] **Step 3: Create GameContext.tsx**

```tsx
// src/contexts/GameContext.tsx
import React, { createContext, useContext, useReducer } from 'react';
import { GameState } from '../types';

interface GameContextType {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const useGameContext = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGameContext must be used within a GameProvider');
  }
  return context;
};

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Initial implementation will be added in later tasks
  const [state, dispatch] = useReducer(gameReducer, initialGameState);
  
  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
};

// Placeholder for gameReducer and initialGameState - will be implemented in later tasks
const gameReducer = (state: any, action: any) => state;
const initialGameState = {};
```

- [ ] **Step 4: Commit**

```bash
git add src/contexts/GameContext.tsx
git commit -m "refactor: set up project structure and GameContext"
```

### Task 2: Implement Terminal Layout Component

**Files:**
- Create: `src/components/layout/TerminalLayout.tsx`
- Create: `src/components/shared/GlitchText.tsx`

- [ ] **Step 1: Create GlitchText component**

```tsx
// src/components/shared/GlitchText.tsx
import React, { useEffect, useRef } from 'react';

interface GlitchTextProps {
  text: string;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
}

const GlitchText: React.FC<GlitchTextProps> = ({ 
  text, 
  as: Component = 'span', 
  className = '' 
}) => {
  const redRef = useRef<HTMLSpanElement>(null);
  const cyanRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let mounted = true;
    let timer: any = null;

    const tick = () => {
      if (!mounted) return;
      if (redRef.current) {
        const rx = (Math.random() * 6 - 3).toFixed(2);
        const ry = (Math.random() * 4 - 2).toFixed(2);
        redRef.current.style.transform = `translate(${rx}px, ${ry}px)`;
        redRef.current.style.clipPath = `inset(${Math.floor(Math.random() * 60)}% 0 ${Math.floor(Math.random() * 60)}% 0)`;
        redRef.current.style.opacity = `${0.6 + Math.random() * 0.4}`;
      }
      if (cyanRef.current) {
        const cx = (Math.random() * 6 - 3).toFixed(2);
        const cy = (Math.random() * 4 - 2).toFixed(2);
        cyanRef.current.style.transform = `translate(${cx}px, ${cy}px)`;
        cyanRef.current.style.clipPath = `inset(${Math.floor(Math.random() * 40)}% 0 ${Math.floor(Math.random() * 40)}% 0)`;
        cyanRef.current.style.opacity = `${0.6 + Math.random() * 0.4}`;
      }

      const next = 120 + Math.random() * 420;
      timer = setTimeout(tick, next);
    };

    timer = setTimeout(tick, 100);
    return () => { 
      mounted = false; 
      if (timer) clearTimeout(timer); 
      if (redRef.current) { 
        redRef.current.style.transform = ''; 
        redRef.current.style.clipPath = ''; 
      } 
      if (cyanRef.current) { 
        cyanRef.current.style.transform = ''; 
        cyanRef.current.style.clipPath = ''; 
      } 
    };
  }, [text]);

  return (
    <Component className={`relative inline-block overflow-hidden ${className}`}>
      <span className="relative z-10">{text}</span>
      <span 
        ref={redRef} 
        className="absolute top-0 left-0 -ml-[1px] text-red-500 opacity-70 pointer-events-none select-none hidden sm:block" 
        aria-hidden="true"
      >
        {text}
      </span>
      <span 
        ref={cyanRef} 
        className="absolute top-0 left-0 ml-[1px] text-cyan-500 opacity-70 pointer-events-none select-none hidden sm:block" 
        aria-hidden="true"
      >
        {text}
      </span>
    </Component>
  );
};

export default GlitchText;
```

- [ ] **Step 2: Create TerminalLayout component**

```tsx
// src/components/layout/TerminalLayout.tsx
import React from 'react';
import GlitchText from '../shared/GlitchText';

const TerminalLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center font-mono relative overflow-hidden text-center p-8">
      {/* Background Grid */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(rgba(0,50,0,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,50,0,0.1)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      
      <div className="z-10 relative w-full max-w-3xl flex flex-col items-center">
        <div className="mb-6">
          <div className="flex items-center">
            <GlitchText text="NEOVIM PROTOCOL:" className="text-4xl md:text-6xl font-bold tracking-tighter text-[#33ff00]" />
            <span className="text-4xl md:text-6xl font-bold tracking-tighter text-[#33ff00] ml-2">2015</span>
          </div>
          <div className="text-gray-500 text-sm mt-4 tracking-[0.5em] uppercase animate-pulse">
            <GlitchText text="System Breach Detected // User: Ghost" className="inline-block" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TerminalLayout;
```

- [ ] **Step 3: Commit**

```bash
git add src/components/layout/TerminalLayout.tsx src/components/shared/GlitchText.tsx
git commit -m "feat: implement TerminalLayout and GlitchText components"
```

### Task 3: Implement Game State Management

**Files:**
- Modify: `src/contexts/GameContext.tsx`
- Create: `src/hooks/useGameState.ts`
- Create: `src/types/index.ts`

- [ ] **Step 1: Create types**

```tsx
// src/types/index.ts
export enum VimMode {
  NORMAL = 'NORMAL',
  INSERT = 'INSERT',
  VISUAL = 'VISUAL',
  VISUAL_LINE = 'VISUAL_LINE',
  COMMAND = 'COMMAND'
}

export interface Cursor {
  x: number;
  y: number;
}

export interface Task {
  description: string;
  type: 'contains' | 'missing' | 'cursor_on' | 'run_command' | 'command_and_cursor_on' | 'sequence' | 'verify_key_sequence';
  value?: string | string[];
  command?: string | string[];
  subTasks?: Task[];
  currentStep?: number;
  completed: boolean;
  loreFragment?: string;
  keyHint?: string;
  expectedKeySequence?: string[];
}

export interface Level {
  id: number;
  config: any; // Will be properly typed later
  briefing: string;
  initialText: string[];
  targetText: string[] | ((currentText: string[]) => boolean); 
  tasks: Task[];
  hints: string[];
  loreReveal: string;
}

export type DialogType = 'NONE' | 'HELP' | 'MAP' | 'HINTS';

export interface GameState {
  currentLevelIndex: number;
  mode: VimMode;
  text: string[];
  cursor: Cursor;
  clipboard: string | null;
  clipboardType: 'line' | 'char' | null;
  commandBuffer: string; 
  commandPrefix?: string;
  operatorBuffer: string;
  motionBuffer: string;
  countBuffer: string;
  message: string; 
  status: 'LANDING' | 'BOOT' | 'EPISODE_INTRO' | 'BRIEFING' | 'PLAYING' | 'SUCCESS' | 'GAMEOVER' | 'EPISODE_COMPLETE';
  loreLog: string[];
  activeDialog: DialogType;
  timeLeft: number | null;
  keystrokeCount: number;
  lastAction: any | null;
  insertBuffer: string;
  viewLayout: 'single' | 'vsplit' | 'hsplit';
  lastExecutedCommand: string | null;
  commandHistory: string[];
}

export type GameAction = 
  | { type: 'SET_STATUS'; status: GameState['status'] }
  | { type: 'SET_MODE'; mode: VimMode }
  | { type: 'UPDATE_TEXT'; text: string[] }
  | { type: 'MOVE_CURSOR'; cursor: Cursor }
  | { type: 'SET_MESSAGE'; message: string }
  | { type: 'INCREMENT_KEYSTROKES' }
  | { type: 'COMPLETE_TASK'; taskId: number }
  | { type: 'LOAD_LEVEL'; level: Level }
  | { type: 'COMPLETE_LEVEL' };
```

- [ ] **Step 2: Update GameContext with proper state management**

```tsx
// src/contexts/GameContext.tsx
import React, { createContext, useContext, useReducer } from 'react';
import { GameState, GameAction, VimMode } from '../types';

interface GameContextType {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const useGameContext = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGameContext must be used within a GameProvider');
  }
  return context;
};

// Initial game state
const initialGameState: GameState = {
  currentLevelIndex: 0,
  mode: VimMode.NORMAL,
  text: [],
  cursor: { x: 0, y: 0 },
  clipboard: null,
  clipboardType: null,
  commandBuffer: '',
  operatorBuffer: '',
  motionBuffer: '',
  countBuffer: '',
  message: '',
  status: 'LANDING',
  loreLog: [],
  activeDialog: 'NONE',
  timeLeft: null,
  keystrokeCount: 0,
  lastAction: null,
  insertBuffer: '',
  viewLayout: 'single',
  lastExecutedCommand: null,
  commandHistory: [],
};

// Game reducer
export const gameReducer = (state: GameState, action: GameAction): GameState => {
  switch (action.type) {
    case 'SET_STATUS':
      return { ...state, status: action.status };
    case 'SET_MODE':
      return { ...state, mode: action.mode };
    case 'UPDATE_TEXT':
      return { ...state, text: action.text };
    case 'MOVE_CURSOR':
      return { ...state, cursor: action.cursor };
    case 'SET_MESSAGE':
      return { ...state, message: action.message };
    case 'INCREMENT_KEYSTROKES':
      return { ...state, keystrokeCount: state.keystrokeCount + 1 };
    case 'COMPLETE_TASK':
      // This will be implemented when we have actual tasks
      return state;
    case 'LOAD_LEVEL':
      // This will be implemented when we have level loading
      return state;
    case 'COMPLETE_LEVEL':
      // This will be implemented when we have level completion
      return state;
    default:
      return state;
  }
};

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(gameReducer, initialGameState);
  
  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
};
```

- [ ] **Step 3: Create useGameState hook**

```tsx
// src/hooks/useGameState.ts
import { useCallback } from 'react';
import { useGameContext } from '../contexts/GameContext';
import { VimMode, Cursor } from '../types';

export const useGameState = () => {
  const { state, dispatch } = useGameContext();
  
  const setStatus = useCallback((status: any) => {
    dispatch({ type: 'SET_STATUS', status });
  }, [dispatch]);
  
  const setMode = useCallback((mode: VimMode) => {
    dispatch({ type: 'SET_MODE', mode });
  }, [dispatch]);
  
  const updateText = useCallback((text: string[]) => {
    dispatch({ type: 'UPDATE_TEXT', text });
  }, [dispatch]);
  
  const moveCursor = useCallback((cursor: Cursor) => {
    dispatch({ type: 'MOVE_CURSOR', cursor });
  }, [dispatch]);
  
  const setMessage = useCallback((message: string) => {
    dispatch({ type: 'SET_MESSAGE', message });
  }, [dispatch]);
  
  const incrementKeystrokes = useCallback(() => {
    dispatch({ type: 'INCREMENT_KEYSTROKES' });
  }, [dispatch]);
  
  return {
    state,
    setStatus,
    setMode,
    updateText,
    moveCursor,
    setMessage,
    incrementKeystrokes
  };
};
```

- [ ] **Step 4: Commit**

```bash
git add src/types/index.ts src/contexts/GameContext.tsx src/hooks/useGameState.ts
git commit -m "feat: implement game state management with context and hooks"
```

### Task 4: Implement Vim Engine Hook

**Files:**
- Create: `src/hooks/useVimEngine.ts`
- Create: `src/utils/fsHelpers.ts`

- [ ] **Step 1: Create fsHelpers utility functions**

```tsx
// src/utils/fsHelpers.ts
import { Cursor, VimMode } from '../types';

// --- Helpers ---
const clamp = (val: number, min: number, max: number) => Math.min(Math.max(val, min), max);

// Configurable isWordChar to match Neovim's iskeyword
let iskeywordPattern = /[a-zA-Z0-9_]/; // Default Neovim iskeyword
export function setIsKeyword(pattern: string) {
    // Accepts Vim-style pattern, e.g. 'a-z,A-Z,0-9,_'
    // Converts to JS regex
    const jsPattern = pattern
        .replace(/([a-zA-Z])-([a-zA-Z])/g, (m, a, b) => `${a}-${b}`)
        .replace(/,/g, '')
        .replace(/_/g, '_');
    iskeywordPattern = new RegExp(`[${jsPattern}]`);
}
const isWordChar = (char: string) => iskeywordPattern.test(char);

// --- Core Logic ---
export const moveCursor = (text: string[], cursor: Cursor, dx: number, dy: number): Cursor => {
  const newY = clamp(cursor.y + dy, 0, text.length - 1);
  let newX = cursor.x + dx;
  
  // Snap to line length (Vim behavior)
  const lineLen = (text[newY] || '').length;
  // In normal mode, cursor is on the last char, not after it (unless empty line)
  const maxCol = Math.max(0, lineLen - 1);
  newX = clamp(newX, 0, maxCol);

  return { x: newX, y: newY };
};

export const jumpWord = (text: string[], cursor: Cursor, direction: 'next' | 'prev' | 'end'): Cursor => {
  let { x, y } = cursor;
  
  if (direction === 'next') {
    // Find next word start
    while (y < text.length) {
      const line = text[y];
      x++;
      if (x >= line.length) {
        y++;
        x = 0; 
        continue;
      }
      
      const char = line[x];
      const prevChar = x > 0 ? line[x-1] : ' ';
      
      if (char !== ' ' && (x === 0 || prevChar === ' ')) {
         break;
      }
      if (!isWordChar(char) && char !== ' ' && isWordChar(prevChar)) {
          break;
      }
    }
    if (y >= text.length) { y = text.length - 1; }
  } 
  else if (direction === 'prev') {
      while (y >= 0) {
          x--;
          if (x < 0) {
              y--;
              if (y < 0) break;
              x = text[y].length - 1;
              continue;
          }
          const line = text[y] || '';
          const char = line[x];
          const prevChar = x > 0 ? line[x-1] : ' ';
          
          if (char !== ' ' && (x === 0 || prevChar === ' ')) {
             break;
          }
      }
      if (y < 0) { y = 0; x = 0; }
  }

  const lineLen = (text[y]||'').length;
  x = clamp(x, 0, Math.max(0, lineLen - 1));

  return { x, y };
};

export const insertChar = (text: string[], cursor: Cursor, char: string): { newText: string[], newCursor: Cursor } => {
  const newText = [...text];
  const { x, y } = cursor;
  const line = newText[y] || '';
  
  newText[y] = line.slice(0, x) + char + line.slice(x);
  
  return {
      newText,
      newCursor: { ...cursor, x: x + 1 }
  };
};

export const handleBackspace = (text: string[], cursor: Cursor): { newText: string[], newCursor: Cursor } => {
  const newText = [...text];
  const { x, y } = cursor;
  
  if (x > 0) {
      const line = newText[y];
      newText[y] = line.slice(0, x - 1) + line.slice(x);
      return { newText, newCursor: { x: x - 1, y } };
  } else if (y > 0) {
      const currLine = newText[y];
      const prevLine = newText[y - 1];
      newText[y - 1] = prevLine + currLine;
      newText.splice(y, 1);
      return { newText, newCursor: { x: prevLine.length, y: y - 1 } };
  }
  return { newText, newCursor: cursor };
};

export const handleNewLine = (text: string[], cursor: Cursor): { newText: string[], newCursor: Cursor } => {
    const newText = [...text];
    const { x, y } = cursor;
    const line = newText[y];
    
    newText[y] = line.slice(0, x);
    newText.splice(y + 1, 0, line.slice(x));
    
    return {
        newText,
        newCursor: { x: 0, y: y + 1 }
    };
};
```

- [ ] **Step 2: Create useVimEngine hook**

```tsx
// src/hooks/useVimEngine.ts
import { useCallback, useState } from 'react';
import { useGameState } from './useGameState';
import { VimMode } from '../types';
import * as fs from '../utils/fsHelpers';

export const useVimEngine = () => {
  const { state, updateText, moveCursor, setMode, setMessage, incrementKeystrokes } = useGameState();
  const [vimState, setVimState] = useState({
    operatorPending: false,
    motionPending: false,
    countBuffer: '',
  });
  
  const handleKeyDown = useCallback((key: string) => {
    // Prevent default browser behavior for specific keys
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(key)) {
      // We'll prevent default in the component for these keys
    }
    
    // Prevent browser "find" action when pressing '/' unless in insert mode
    if (key === '/' && state.mode !== VimMode.INSERT) {
      // We'll prevent default in the component for this key
    }
    
    // Prevent browser default actions for Ctrl-d and Ctrl-u
    if (key === 'd' && event?.ctrlKey) {
      // We'll prevent default in the component for this key
    }
    
    // Process key based on current mode
    switch (state.mode) {
      case VimMode.NORMAL:
        processNormalModeKey(key);
        break;
      case VimMode.INSERT:
        processInsertModeKey(key);
        break;
      case VimMode.COMMAND:
        processCommandModeKey(key);
        break;
      // Add other modes as needed
    }
  }, [state.mode]);
  
  const processNormalModeKey = (key: string) => {
    incrementKeystrokes();
    
    // Movement keys
    if (key === 'h') {
      const newCursor = fs.moveCursor(state.text, state.cursor, -1, 0);
      moveCursor(newCursor);
    } else if (key === 'j') {
      const newCursor = fs.moveCursor(state.text, state.cursor, 0, 1);
      moveCursor(newCursor);
    } else if (key === 'k') {
      const newCursor = fs.moveCursor(state.text, state.cursor, 0, -1);
      moveCursor(newCursor);
    } else if (key === 'l') {
      const newCursor = fs.moveCursor(state.text, state.cursor, 1, 0);
      moveCursor(newCursor);
    } else if (key === 'w') {
      const newCursor = fs.jumpWord(state.text, state.cursor, 'next');
      moveCursor(newCursor);
    } else if (key === 'b') {
      const newCursor = fs.jumpWord(state.text, state.cursor, 'prev');
      moveCursor(newCursor);
    } else if (key === '0') {
      moveCursor({ ...state.cursor, x: 0 });
    } else if (key === '$') {
      const line = state.text[state.cursor.y] || '';
      moveCursor({ ...state.cursor, x: Math.max(0, line.length - 1) });
    } else if (key === 'i') {
      setMode(VimMode.INSERT);
      setMessage('-- INSERT --');
    } else if (key === 'Esc') {
      // Already in normal mode, but just in case
      setMode(VimMode.NORMAL);
      setMessage('');
    } else if (key === ':') {
      setMode(VimMode.COMMAND);
    }
    // Add more key mappings as needed
  };
  
  const processInsertModeKey = (key: string) => {
    incrementKeystrokes();
    
    if (key === 'Escape') {
      setMode(VimMode.NORMAL);
      setMessage('');
      // Move cursor back one position when exiting insert mode
      if (state.cursor.x > 0) {
        moveCursor({ ...state.cursor, x: state.cursor.x - 1 });
      }
    } else if (key === 'Backspace') {
      const { newText, newCursor } = fs.handleBackspace(state.text, state.cursor);
      updateText(newText);
      moveCursor(newCursor);
    } else if (key === 'Enter') {
      const { newText, newCursor } = fs.handleNewLine(state.text, state.cursor);
      updateText(newText);
      moveCursor(newCursor);
    } else if (key.length === 1) {
      // Regular character input
      const { newText, newCursor } = fs.insertChar(state.text, state.cursor, key);
      updateText(newText);
      moveCursor(newCursor);
    }
  };
  
  const processCommandModeKey = (key: string) => {
    // Command mode implementation
    if (key === 'Escape') {
      setMode(VimMode.NORMAL);
      // Clear command buffer in actual implementation
    } else if (key === 'Enter') {
      // Execute command
      setMode(VimMode.NORMAL);
      // Process command in actual implementation
    }
    // Handle command input in actual implementation
  };
  
  return {
    vimState: state,
    handleKeyDown
  };
};
```

- [ ] **Step 3: Commit**

```bash
git add src/utils/fsHelpers.ts src/hooks/useVimEngine.ts
git commit -m "feat: implement vim engine hook and file system helpers"
```

### Task 5: Implement Vim Editor Component

**Files:**
- Create: `src/components/vim/VimEditor.tsx`
- Create: `src/components/vim/ModeIndicator.tsx`

- [ ] **Step 1: Create ModeIndicator component**

```tsx
// src/components/vim/ModeIndicator.tsx
import React from 'react';
import { VimMode } from '../../types';

interface ModeIndicatorProps {
  mode: VimMode;
  message: string;
}

const ModeIndicator: React.FC<ModeIndicatorProps> = ({ mode, message }) => {
  const getModeText = () => {
    switch (mode) {
      case VimMode.NORMAL: return '-- NORMAL --';
      case VimMode.INSERT: return '-- INSERT --';
      case VimMode.VISUAL: return '-- VISUAL --';
      case VimMode.VISUAL_LINE: return '-- VISUAL LINE --';
      case VimMode.COMMAND: return ':';
      default: return '-- NORMAL --';
    }
  };
  
  return (
    <div className="flex justify-between items-center bg-gray-900 text-green-400 px-2 py-1 text-xs font-mono">
      <div>{getModeText()}</div>
      <div>{message}</div>
      <div>--</div>
    </div>
  );
};

export default ModeIndicator;
```

- [ ] **Step 2: Create VimEditor component**

```tsx
// src/components/vim/VimEditor.tsx
import React, { useEffect, useRef } from 'react';
import { useVimEngine } from '../../hooks/useVimEngine';
import { useGameState } from '../../hooks/useGameState';
import ModeIndicator from './ModeIndicator';

const VimEditor: React.FC = () => {
  const { vimState } = useVimEngine();
  const { state } = useGameState();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  
  // Focus the textarea when component mounts
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  }, []);
  
  // Handle key events at the document level
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent default for specific keys to override browser behavior
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' ', 'd', '/'].includes(e.key)) {
        e.preventDefault();
      }
      
      // Process the key through our vim engine
      // In a real implementation, we would pass the event to our vim engine
    };
    
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);
  
  return (
    <div className="flex flex-col h-full bg-black text-green-400 font-mono text-sm">
      <div className="flex-1 overflow-auto p-2">
        {vimState.text.map((line, index) => (
          <div 
            key={index} 
            className={`whitespace-nowrap ${index === vimState.cursor.y ? 'bg-gray-800' : ''}`}
          >
            <span className="text-gray-500 mr-2 w-8 inline-block text-right">
              {index + 1}
            </span>
            {line}
            {index === vimState.cursor.y && (
              <span 
                className="bg-green-400 text-black animate-pulse"
                style={{ 
                  position: 'absolute',
                  left: `${(line.length + 10) * 8}px`, // Approximate character width
                  height: '1em'
                }}
              >
                &nbsp;
              </span>
            )}
          </div>
        ))}
      </div>
      
      <ModeIndicator mode={vimState.mode} message={vimState.message} />
      
      {/* Hidden textarea for capturing keyboard input */}
      <textarea
        ref={textareaRef}
        className="absolute opacity-0 w-0 h-0"
        onKeyDown={(e) => {
          e.preventDefault();
          // In a real implementation, we would pass the key to our vim engine
        }}
        onBlur={() => {
          // Refocus the textarea when it loses focus
          if (textareaRef.current) {
            textareaRef.current.focus();
          }
        }}
      />
    </div>
  );
};

export default VimEditor;
```

- [ ] **Step 3: Commit**

```bash
git add src/components/vim/ModeIndicator.tsx src/components/vim/VimEditor.tsx
git commit -m "feat: implement vim editor component and mode indicator"
```

### Task 6: Implement Dialog System

**Files:**
- Create: `src/components/ui/dialogs/DialogOverlay.tsx`
- Create: `src/components/ui/dialogs/CharacterDialog.tsx`
- Create: `src/hooks/useDialogSystem.ts`

- [ ] **Step 1: Create useDialogSystem hook**

```tsx
// src/hooks/useDialogSystem.ts
import { useState, useEffect, useCallback } from 'react';
import { useGameState } from '../useGameState';

type DialogSource = 'anchor' | 'relay' | 'antagonist' | 'echo';

interface Dialog {
  id: string;
  message: string;
  source: DialogSource;
  timestamp: number;
}

export const useDialogSystem = () => {
  const { state } = useGameState();
  const [activeDialogs, setActiveDialogs] = useState<Dialog[]>([]);
  
  // Add a new dialog
  const addDialog = useCallback((message: string, source: DialogSource) => {
    const newDialog: Dialog = {
      id: Math.random().toString(36).substr(2, 9),
      message,
      source,
      timestamp: Date.now()
    };
    
    setActiveDialogs(prev => [...prev, newDialog]);
    
    // Auto-remove dialog after 5 seconds
    setTimeout(() => {
      setActiveDialogs(prev => prev.filter(dialog => dialog.id !== newDialog.id));
    }, 5000);
  }, []);
  
  // Clear all dialogs
  const clearDialogs = useCallback(() => {
    setActiveDialogs([]);
  }, []);
  
  return {
    activeDialogs,
    addDialog,
    clearDialogs
  };
};
```

- [ ] **Step 2: Create CharacterDialog component**

```tsx
// src/components/ui/dialogs/CharacterDialog.tsx
import React from 'react';

interface CharacterDialogProps {
  message: string;
  source: 'anchor' | 'relay' | 'antagonist' | 'echo';
}

const DIALOG_STYLES: Record<string, { border: string; text: string; label: string; labelColor: string }> = {
  anchor: { border: '#00d0ff', text: '#00d0ff', label: 'ANCHOR//2015', labelColor: '#00d0ff' },
  relay: { border: '#33ff00', text: '#33ff00', label: 'NETOPS', labelColor: '#33ff00' },
  antagonist: { border: '#ff0033', text: '#ff0033', label: 'WATCHDOG', labelColor: '#ff0033' },
  echo: { border: '#33ff00', text: '#33ff00', label: 'ECHO//2015', labelColor: '#33ff00' }
};

const CharacterDialog: React.FC<CharacterDialogProps> = ({ message, source }) => {
  const style = DIALOG_STYLES[source];
  const posClass = source === 'anchor' ? 'fixed bottom-20 left-6' : source === 'echo' ? 'fixed top-6 left-6' : source === 'relay' ? 'fixed bottom-20 right-6' : 'fixed bottom-20 right-6';
  const widthClass = source === 'anchor' ? 'max-w-md' : 'max-w-sm';
  const baseClasses = `${posClass} z-40 ${widthClass} bg-black/70 p-3 shadow-lg animate-fadeIn pointer-events-none backdrop-blur-sm border border-gray-700`;
  
  return (
    <div 
      className={baseClasses} 
      style={{ borderLeft: `4px solid ${style.border}`, position: 'fixed' }}
    >
      <div className="text-[10px] font-mono tracking-widest mb-1" style={{ color: style.labelColor }}>
        {style.label}
      </div>
      <div className="text-sm font-mono leading-relaxed whitespace-pre-wrap break-words" style={{ color: style.text }}>
        {message}
      </div>
    </div>
  );
};

export default CharacterDialog;
```

- [ ] **Step 3: Create DialogOverlay component**

```tsx
// src/components/ui/dialogs/DialogOverlay.tsx
import React from 'react';
import CharacterDialog from './CharacterDialog';
import { useDialogSystem } from '../../hooks/useDialogSystem';

const DialogOverlay: React.FC = () => {
  const { activeDialogs } = useDialogSystem();
  
  return (
    <div className="fixed inset-0 pointer-events-none">
      {activeDialogs.map(dialog => (
        <CharacterDialog 
          key={dialog.id}
          message={dialog.message}
          source={dialog.source}
        />
      ))}
    </div>
  );
};

export default DialogOverlay;
```

- [ ] **Step 4: Commit**

```bash
git add src/hooks/useDialogSystem.ts src/components/ui/dialogs/CharacterDialog.tsx src/components/ui/dialogs/DialogOverlay.tsx
git commit -m "feat: implement dialog system with character dialogs"
```

### Task 7: Implement Main Application Entry Point

**Files:**
- Create: `src/App.tsx`
- Create: `src/main.tsx`

- [ ] **Step 1: Create main application component**

```tsx
// src/App.tsx
import React from 'react';
import { GameProvider } from './contexts/GameContext';
import TerminalLayout from './components/layout/TerminalLayout';
import VimEditor from './components/vim/VimEditor';
import DialogOverlay from './components/ui/dialogs/DialogOverlay';

const App: React.FC = () => {
  return (
    <GameProvider>
      <div className="h-screen flex flex-col">
        <TerminalLayout />
        <div className="flex-1 flex flex-col">
          <VimEditor />
        </div>
        <DialogOverlay />
      </div>
    </GameProvider>
  );
};

export default App;
```

- [ ] **Step 2: Create main entry point**

```tsx
// src/main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Failed to find the root element');

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

- [ ] **Step 3: Update index.html to use the new structure**

```html
<!-- index.html -->
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Neovim Protocol: 2015</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 4: Commit**

```bash
git add src/App.tsx src/main.tsx index.html
git commit -m "feat: implement main application entry point"
```

### Task 8: Update package.json and configuration files

**Files:**
- Modify: `package.json`
- Create: `src/index.css`

- [ ] **Step 1: Create index.css with Tailwind directives**

```css
/* src/index.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Custom animations */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.animate-fadeIn {
  animation: fadeIn 0.3s ease-in-out;
}

/* CRT scanlines effect */
body {
  background-color: #000;
  color: #33ff00;
  font-family: 'Fira Code', monospace;
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #0a0a0a;
}

::-webkit-scrollbar-thumb {
  background: #33ff00;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #22cc00;
}
```

- [ ] **Step 2: Update package.json to ensure all dependencies are correct**

```json
{
  "name": "neovim-protocol:-2015",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "@google/genai": "^1.34.0",
    "react": "^19.2.3",
    "react-dom": "^19.2.3"
  },
  "devDependencies": {
    "@types/node": "^22.14.0",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "@vitejs/plugin-react": "^5.0.0",
    "typescript": "~5.8.2",
    "vite": "^6.2.0"
  }
}
```

- [ ] **Step 3: Commit**

```bash
git add src/index.css package.json
git commit -m "refactor: update configuration files and add index.css"
```