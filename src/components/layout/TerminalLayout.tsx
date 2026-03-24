import React from 'react';
import { GlitchText } from '../shared/GlitchText';

interface TerminalLayoutProps {
  children: React.ReactNode;
  showHeader?: boolean;
}

export const TerminalLayout: React.FC<TerminalLayoutProps> = ({ children, showHeader = true }) => {
  return (
    <div className="h-screen cyberpunk-bg font-mono flex flex-col relative overflow-hidden">
      {/* Background Grid with design system colors */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-0 pointer-events-none bg-[length:100%_4px,3px_100%]"></div>
      
      {/* CRT Scanline Overlay */}
      <div className="scanline-overlay z-10"></div>
      
      {/* Header */}
      {showHeader && (
        <div className="border-b cyberpunk-border py-2 px-4 flex items-center justify-between">
          <GlitchText 
            text="NEOVIM PROTOCOL: 2015" 
            className="text-xl" 
            color="green" 
          />
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-red-500 rounded-full mr-1"></div>
              <span className="text-xs">SYS</span>
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
              <span className="text-xs">NET</span>
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-blue-500 rounded-full mr-1"></div>
              <span className="text-xs">USR</span>
            </div>
          </div>
        </div>
      )}
      
      {/* Main content area */}
      <div className="flex-1 flex overflow-hidden">
        {children}
      </div>
      
      {/* Status bar */}
      {showHeader && (
        <div className="status-bar">
          <div>STATUS: OPERATIONAL</div>
          <div>ENCRYPTION: AES-256</div>
        </div>
      )}
    </div>
  );
};

export default TerminalLayout;