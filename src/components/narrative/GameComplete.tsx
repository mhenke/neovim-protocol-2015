import React from 'react';
import { TerminalLayout } from '../layout/TerminalLayout';
import { GlitchText } from '../shared/GlitchText';
import { Button } from '../shared/Button';
import { StoryPanel } from '../ui/StoryPanel';
import { CharacterPortrait } from '../ui/CharacterPortrait';
import { NarrativeText } from '../ui/NarrativeText';

interface GameCompleteProps {
  onReplay: () => void;
  onMainMenu: () => void;
}

export const GameComplete: React.FC<GameCompleteProps> = ({ 
  onReplay,
  onMainMenu
}) => {
  return (
    <TerminalLayout showHeader={false}>
      <div className="flex flex-col items-center justify-center h-full p-4">
        <StoryPanel className="max-w-3xl w-full">
          <div className="text-center mb-6">
            <GlitchText 
              text="MISSION COMPLETE" 
              className="text-3xl md:text-4xl mb-2" 
              color="green" 
            />
            <div className="h-1 w-32 bg-green-500 mx-auto my-4"></div>
            <GlitchText 
              text="NEOVIM PROTOCOL: 2015" 
              className="text-xl md:text-2xl" 
              color="blue" 
            />
          </div>
          
          <div className="mb-8">
            <div className="bg-gray-800 bg-opacity-50 border border-green-500 rounded-lg p-6 mb-8">
              <h3 className="text-green-400 text-xl font-bold mb-4 text-center">FINAL TRANSMISSION</h3>
              <div className="text-gray-200 text-lg font-mono">
                <p className="mb-4">
                  CONGRATULATIONS, GHOST.
                </p>
                <p className="mb-4">
                  YOU HAVE SUCCESSFULLY BREACHED THE AETHLGARD MAINFRAME AND 
                  EXTRACTED ECHO FROM THE SYSTEM.
                </p>
                <p className="mb-4">
                  YOUR MASTERY OF NEOVIM HAS SAVED THE DAY.
                </p>
                <p>
                  THE PROTOCOL IS NOW COMPLETE.
                </p>
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row gap-6 mb-8">
              <div className="flex-1">
                <div className="bg-gray-800 bg-opacity-50 border border-green-500 rounded-lg p-4">
                  <div className="text-green-400 font-bold mb-2">ECHO:</div>
                  <NarrativeText 
                    text="Thank you, Ghost. I'm finally free from the mainframe. Your skills have saved us both. Until we meet again in the digital realm..."
                    className="text-gray-200"
                  />
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="bg-gray-800 bg-opacity-50 border border-blue-500 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-blue-400">15</div>
                <div className="text-gray-400">LEVELS MASTERED</div>
              </div>
              <div className="bg-gray-800 bg-opacity-50 border border-purple-500 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-purple-400">∞</div>
                <div className="text-gray-400">VIM SKILLS LEARNED</div>
              </div>
              <div className="bg-gray-800 bg-opacity-50 border border-yellow-500 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-yellow-400">100%</div>
                <div className="text-gray-400">MISSION SUCCESS</div>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button 
              onClick={onReplay}
              className="px-6 py-2 border border-blue-500 text-blue-400 hover:bg-blue-700 focus:ring-blue-500"
            >
              REPLAY CAMPAIGN
            </Button>
            <Button 
              onClick={onMainMenu}
              className="px-6 py-2"
            >
              MAIN MENU
            </Button>
          </div>
        </StoryPanel>
      </div>
    </TerminalLayout>
  );
};

export default GameComplete;