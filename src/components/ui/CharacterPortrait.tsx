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