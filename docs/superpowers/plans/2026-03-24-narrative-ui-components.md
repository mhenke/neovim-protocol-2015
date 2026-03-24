# Narrative UI Components Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create narrative UI components for displaying story content in the Neovim Protocol: 2015 cinematic experience

**Architecture:** Create four React components that work together to display narrative content with a cyberpunk aesthetic, including a story panel, character portraits, typewriter text effect, and a combined story screen.

**Tech Stack:** React, TypeScript, TailwindCSS

---

### Task 1: Create StoryPanel Component

**Files:**
- Create: `src/components/ui/StoryPanel.tsx`

- [ ] **Step 1: Create the StoryPanel component with design system integration**

```tsx
import React from 'react';

interface StoryPanelProps {
  children: React.ReactNode;
  className?: string;
}

export const StoryPanel: React.FC<StoryPanelProps> = ({ 
  children, 
  className = '' 
}) => {
  return (
    <div className={`bg-gray-900 bg-opacity-80 border border-green-500 rounded-lg p-6 backdrop-blur-sm ${className}`}>
      <div className="relative">
        {children}
      </div>
    </div>
  );
};

export default StoryPanel;
```

- [ ] **Step 2: Commit**

```bash
git add src/components/ui/StoryPanel.tsx
git commit -m "feat: add StoryPanel component for narrative UI"
```

### Task 2: Create CharacterPortrait Component

**Files:**
- Create: `src/components/ui/CharacterPortrait.tsx`

- [ ] **Step 1: Create the CharacterPortrait component with character-specific styling**

```tsx
import React from 'react';

interface CharacterPortraitProps {
  src?: string;
  alt: string;
  characterName: string;
  className?: string;
}

export const CharacterPortrait: React.FC<CharacterPortraitProps> = ({ 
  src, 
  alt, 
  characterName,
  className = '' 
}) => {
  return (
    <div className={`flex flex-col items-center ${className}`}>
      {src ? (
        <img 
          src={src} 
          alt={alt} 
          className="w-24 h-24 rounded-full object-cover border-2 border-green-500 shadow-lg shadow-green-500/30"
        />
      ) : (
        <div className="w-24 h-24 rounded-full bg-gray-700 border-2 border-green-500 flex items-center justify-center">
          <span className="text-2xl font-bold text-green-400">
            {characterName.charAt(0)}
          </span>
        </div>
      )}
      <div className="mt-2 text-center">
        <h3 className="text-green-400 font-bold text-sm tracking-wider uppercase">
          {characterName}
        </h3>
      </div>
    </div>
  );
};

export default CharacterPortrait;
```

- [ ] **Step 2: Commit**

```bash
git add src/components/ui/CharacterPortrait.tsx
git commit -m "feat: add CharacterPortrait component for narrative UI"
```

### Task 3: Create NarrativeText Component

**Files:**
- Create: `src/components/ui/NarrativeText.tsx`

- [ ] **Step 1: Create the NarrativeText component with typewriter effect**

```tsx
import React, { useState, useEffect } from 'react';

interface NarrativeTextProps {
  text: string;
  speed?: number;
  className?: string;
  onComplete?: () => void;
}

export const NarrativeText: React.FC<NarrativeTextProps> = ({ 
  text, 
  speed = 30,
  className = '',
  onComplete 
}) => {
  const [displayedText, setDisplayedText] = useState('');
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + text[index]);
        setIndex(prev => prev + 1);
      }, speed);
      
      return () => clearTimeout(timeout);
    } else if (onComplete) {
      onComplete();
    }
  }, [index, text, speed, onComplete]);

  const handleSkip = () => {
    setDisplayedText(text);
    setIndex(text.length);
    if (onComplete) {
      onComplete();
    }
  };

  return (
    <div 
      className={`text-gray-200 cursor-pointer ${className}`}
      onClick={handleSkip}
    >
      <p className="whitespace-pre-line font-mono">{displayedText}</p>
      <span className="inline-block w-2 h-5 bg-green-400 ml-1 animate-pulse"></span>
    </div>
  );
};

export default NarrativeText;
```

- [ ] **Step 2: Commit**

```bash
git add src/components/ui/NarrativeText.tsx
git commit -m "feat: add NarrativeText component with typewriter effect"
```

### Task 4: Create StoryScreen Component

**Files:**
- Create: `src/components/screens/StoryScreen.tsx`

- [ ] **Step 1: Create the StoryScreen component that combines all narrative elements**

```tsx
import React from 'react';
import { StoryPanel } from '../ui/StoryPanel';
import { CharacterPortrait } from '../ui/CharacterPortrait';
import { NarrativeText } from '../ui/NarrativeText';

interface StoryScreenProps {
  title?: string;
  characterName: string;
  characterImage?: string;
  narrativeText: string;
  onContinue: () => void;
}

export const StoryScreen: React.FC<StoryScreenProps> = ({ 
  title,
  characterName,
  characterImage,
  narrativeText,
  onContinue 
}) => {
  return (
    <div className="h-screen flex items-center justify-center p-4">
      <StoryPanel className="max-w-2xl w-full">
        {title && (
          <h2 className="text-green-400 text-xl font-bold mb-6 text-center border-b border-green-500 pb-2">
            {title}
          </h2>
        )}
        
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-shrink-0">
            <CharacterPortrait 
              src={characterImage}
              alt={`${characterName} portrait`}
              characterName={characterName}
            />
          </div>
          
          <div className="flex-1">
            <div className="mb-4">
              <NarrativeText 
                text={narrativeText}
                onComplete={onContinue}
                className="text-lg"
              />
            </div>
            
            <div className="mt-6 flex justify-end">
              <button
                onClick={onContinue}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition-colors"
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      </StoryPanel>
    </div>
  );
};

export default StoryScreen;
```

- [ ] **Step 2: Commit**

```bash
git add src/components/screens/StoryScreen.tsx
git commit -m "feat: add StoryScreen component combining all narrative elements"
```