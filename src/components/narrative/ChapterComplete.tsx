import React from 'react';
import { GlitchText } from '../ui/GlitchText';
import { Button } from '../ui/Button';
import { CharacterPortrait } from '../ui/CharacterPortrait';
import { NarrativeText } from '../ui/NarrativeText';
import { ChapterFrame } from './ChapterFrame';

interface ChapterCompleteProps {
  chapter: {
    number: number;
    summary: string;
    nextChapterTitle: string;
  };
  character?: {
    name: string;
    message: string;
  };
  caseFile?: { missionId: number; objective: string; evidence: string[]; lead?: string }[];
  demonstratedSkills?: string[];
  onNext: () => void;
}

export const ChapterComplete: React.FC<ChapterCompleteProps> = ({ 
  chapter,
  character,
  caseFile,
  demonstratedSkills,
  onNext 
}) => {
  const [revealed, setRevealed] = React.useState(false);
  const handleTransmissionComplete = React.useCallback(() => setRevealed(true), []);
  return (
    <ChapterFrame
      title={`CHAPTER ${chapter.number} COMPLETE`}
      glitchColor="green"
      ruleClassName="bg-primary-container"
    >
      <div className="mb-8">
        <h2 className="text-primary-container text-xl font-headline font-bold mb-4 text-center">MISSION SUMMARY</h2>
        <div className="mb-6 bg-surface-container-low p-4">
          <p className="text-on-surface text-lg font-body text-center">
            {chapter.summary}
          </p>
        </div>

        {caseFile && caseFile.length > 0 && (
          <section aria-label="Recovered evidence" className="mb-6 border border-outline bg-surface-container-low p-4">
            <h3 className="font-headline font-bold text-primary-container mb-2">RECOVERED EVIDENCE</h3>
            <ol className="space-y-2 text-sm">
              {caseFile.map(entry => (
                <li key={entry.missionId} className="border-l-2 border-primary-container pl-3">
                  <span className="font-mono text-primary-container">MISSION {entry.missionId}</span>
                  <p className="text-on-surface">{entry.objective}</p>
                  {entry.evidence.length > 0 && (
                    <p className="text-on-surface-variant text-xs">{entry.evidence.join(' · ')}</p>
                  )}
                  {entry.lead && (
                    <p className="text-secondary text-xs mt-1">→ {entry.lead}</p>
                  )}
                </li>
              ))}
            </ol>
          </section>
        )}

        {demonstratedSkills && demonstratedSkills.length > 0 && (
          <section aria-label="Demonstrated skills" className="mb-6 border border-outline bg-surface-container-low p-4">
            <h3 className="font-headline font-bold text-primary-container mb-2">DEMONSTRATED SKILLS</h3>
            <ul className="flex flex-wrap gap-2" aria-label="Learned commands">
              {[...new Set(demonstratedSkills)].map(skill => (
                <li key={skill} className="border border-outline px-2 py-1 text-sm text-primary-container">
                  <kbd className="font-mono">{skill}</kbd>
                </li>
              ))}
            </ul>
          </section>
        )}
        
        {character && (
          <div className="flex flex-col md:flex-row gap-6 mb-8">
            <div className="flex-shrink-0 flex justify-center md:justify-start">
              <CharacterPortrait 
                alt={`${character.name} portrait`}
                characterName={character.name}
              />
            </div>
            
            <div className="min-w-0 flex-1">
              <div className="bg-surface-container-low p-4">
                <div className="mb-2 text-xs font-headline font-bold tracking-widest uppercase text-primary-container">
                  RECOVERED SHIFT NOTE
                </div>
                <NarrativeText 
                  text={character.message}
                  reveal={revealed}
                  onComplete={handleTransmissionComplete}
                  className="text-on-surface font-body"
                />
              </div>
            </div>
          </div>
        )}
        
        <div className="text-center mt-8">
          <GlitchText 
            text={`NEXT: ${chapter.nextChapterTitle}`}
            className="text-xl mb-4 font-headline font-black" 
            color="blue" 
          />
        </div>
      </div>
      
      <div className="flex flex-wrap justify-center gap-3">
        {character && (
          <Button
            variant="secondary"
            aria-disabled={revealed}
            onClick={() => setRevealed(true)}
            className="motion-reduce:hidden"
          >
            Reveal transmission
          </Button>
        )}
        <Button 
          autoFocus
          onClick={onNext}
          className="px-6 py-2 font-headline font-bold"
        >
          {chapter.number === 1 ? 'Enter the R&D stairwell' : 'Take the freight lift'}
        </Button>
      </div>
    </ChapterFrame>
  );
};
