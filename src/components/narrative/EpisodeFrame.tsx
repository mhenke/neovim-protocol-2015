import React from 'react';
import { TerminalLayout } from '../layout/TerminalLayout';
import { GlitchText } from '../shared/GlitchText';
import { StoryPanel } from '../ui/StoryPanel';

interface EpisodeFrameProps {
  title: string;
  glitchColor: 'red' | 'blue' | 'green' | 'white';
  ruleClassName: string;
  children: React.ReactNode;
}

export const EpisodeFrame: React.FC<EpisodeFrameProps> = ({
  title,
  glitchColor,
  ruleClassName,
  children,
}) => (
  <TerminalLayout>
    <StoryPanel className="my-auto w-full max-w-3xl shrink-0">
      <div className="text-center mb-6">
        <GlitchText
          as="h1"
          text={title}
          className="text-2xl md:text-3xl mb-2 font-headline font-black"
          color={glitchColor}
        />
        <div className={`mx-auto my-4 h-1 w-24 ${ruleClassName}`} />
      </div>
      {children}
    </StoryPanel>
  </TerminalLayout>
);
