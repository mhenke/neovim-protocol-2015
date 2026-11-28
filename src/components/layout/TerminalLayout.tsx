import React from 'react';
import { GlitchText } from '../shared/GlitchText';

interface TerminalLayoutProps {
  children: React.ReactNode;
  showHeader?: boolean;
}

export const TerminalLayout: React.FC<TerminalLayoutProps> = ({ children, showHeader = true }) => {
  return (
    <div className="h-screen bg-surface text-on-surface font-body flex flex-col relative overflow-hidden crt-flicker">
      {/* Background Grid with design system colors */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-0 pointer-events-none bg-[length:100%_4px,3px_100%]"></div>
      
      {/* CRT Scanline Overlay */}
      <div className="scanline-overlay z-10"></div>
      
      {/* Header */}
      {showHeader && (
        <div className="border-b-0 py-2 px-4 flex items-center justify-between bg-surface/80 backdrop-blur">
          <GlitchText 
            text="NEOVIM PROTOCOL: 2015" 
            className="text-xl font-headline font-bold text-glow-primary" 
            color="green" 
          />
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-error rounded-full mr-1"></div>
              <span className="text-xs font-label">SYS</span>
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-primary-container rounded-full mr-1"></div>
              <span className="text-xs font-label">NET</span>
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-tertiary-container rounded-full mr-1"></div>
              <span className="text-xs font-label">USR</span>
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
        <div className="border-t-0 py-1 px-4 flex items-center justify-between text-[10px] font-mono bg-surface-container-lowest">
          <div>STATUS: OPERATIONAL</div>
          <div>ENCRYPTION: AES-256</div>
        </div>
      )}
    </div>
  );
};
