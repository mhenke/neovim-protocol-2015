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
          className="size-12 rounded-none object-cover md:size-24"
        />
      ) : (
        <div aria-hidden="true" className="flex size-12 items-center justify-center bg-surface-container md:size-24">
          <span className="text-2xl font-bold text-primary-container font-headline">
            {characterName.charAt(0)}
          </span>
        </div>
      )}
      <div className="mt-2 text-center">
        <p className="text-primary-container font-headline font-bold text-sm tracking-widest uppercase">
          {characterName}
        </p>
      </div>
    </div>
  );
};
