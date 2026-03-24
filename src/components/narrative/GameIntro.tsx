import React from 'react';
import { TerminalLayout } from '../layout/TerminalLayout';
import { GlitchText } from '../shared/GlitchText';
import { Button } from '../shared/Button';

interface GameIntroProps {
  onStart: () => void;
}

export const GameIntro: React.FC<GameIntroProps> = ({ onStart }) => {
  return (
    <TerminalLayout showHeader={false}>
      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
        <div className="max-w-3xl">
          <div className="mb-8">
            <GlitchText 
              text="NEOVIM PROTOCOL: 2015" 
              className="text-4xl md:text-5xl mb-4" 
              color="green" 
            />
            <div className="h-1 w-32 bg-green-500 mx-auto my-4"></div>
            <GlitchText 
              text="CYBERPUNK TERMINAL ADVENTURE" 
              className="text-xl md:text-2xl" 
              color="blue" 
            />
          </div>
          
          <div className="cyberpunk-border border rounded-lg p-6 mb-8 bg-black bg-opacity-50">
            <div className="text-left space-y-4 font-mono text-gray-300">
              <p className="text-lg">
                YEAR: 2015 — AETHLGARD BIOTECH CORP.
              </p>
              <p>
                STATUS: MAINFRAME BREACH DETECTED
              </p>
              <p>
                IDENTITY: GHOST // ROLE: INTRUSION SPECIALIST
              </p>
              <p>
                OBJECTIVE: LOCATE AND EXTRACT ECHO // PARTNER/AI HYBRID
              </p>
              <p>
                THREAT LEVEL: CRITICAL // DAEMON ACTIVITY INCREASING
              </p>
            </div>
          </div>
          
          <div className="mb-8">
            <p className="text-gray-400 mb-2">
              A terminal-based adventure to master NeoVim through immersive cyberpunk narrative.
            </p>
            <p className="text-gray-500 text-sm">
              Use Vim keys to navigate. Press H for help. Press SPACE to begin.
            </p>
          </div>
          
          <div className="flex justify-center">
            <Button 
              onClick={onStart}
              className="px-8 py-3 text-xl"
            >
              INITIATE BREACH PROTOCOL
            </Button>
          </div>
        </div>
      </div>
    </TerminalLayout>
  );
};

export default GameIntro;