import React, { useCallback, useEffect, useRef } from 'react';
import { useGame } from '../../contexts/GameContext';
import { VimMode } from '../../types';
import { ModeIndicator } from './ModeIndicator';

interface VimEditorProps {
  className?: string;
}

export const VimEditor: React.FC<VimEditorProps> = ({ className = '' }) => {
  const { gameState, setGameState, currentLevel } = useGame();
  const editorRef = useRef<HTMLDivElement>(null);

  // Handle key events for vim navigation
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    // Prevent default browser behavior for special keys
    if (e.key === 'Escape' || e.key === 'Backspace' || e.key.startsWith('Arrow')) {
      e.preventDefault();
    }

    // Process key based on current mode
    switch (gameState.mode) {
      case VimMode.INSERT:
        if (e.key === 'Escape') {
          // Exit insert mode
          setGameState(prev => ({
            ...prev,
            mode: VimMode.NORMAL,
            insertBuffer: '',
          }));
        } else if (e.key === 'Backspace') {
          // Handle backspace in insert mode
          if (gameState.cursor.x > 0) {
            const newText = [...gameState.text];
            const currentLine = newText[gameState.cursor.y];
            if (currentLine) {
              newText[gameState.cursor.y] = 
                currentLine.substring(0, gameState.cursor.x - 1) + 
                currentLine.substring(gameState.cursor.x);
              
              setGameState(prev => ({
                ...prev,
                text: newText,
                cursor: { 
                  x: Math.max(0, prev.cursor.x - 1), 
                  y: prev.cursor.y 
                },
                insertBuffer: prev.insertBuffer + e.key,
              }));
            }
          }
        } else if (e.key.length === 1) {
          // Insert character
          const newText = [...gameState.text];
          const currentLine = newText[gameState.cursor.y] || '';
          newText[gameState.cursor.y] = 
            currentLine.substring(0, gameState.cursor.x) + 
            e.key + 
            currentLine.substring(gameState.cursor.x);
          
          setGameState(prev => ({
            ...prev,
            text: newText,
            cursor: { 
              x: prev.cursor.x + 1, 
              y: prev.cursor.y 
            },
            insertBuffer: prev.insertBuffer + e.key,
          }));
        }
        break;
        
      case VimMode.NORMAL:
        switch (e.key) {
          case 'i':
            // Enter insert mode
            setGameState(prev => ({
              ...prev,
              mode: VimMode.INSERT,
            }));
            break;
            
          case 'h':
            // Move cursor left
            setGameState(prev => ({
              ...prev,
              cursor: { 
                x: Math.max(0, prev.cursor.x - 1), 
                y: prev.cursor.y 
              },
            }));
            break;
            
          case 'j':
            // Move cursor down
            setGameState(prev => ({
              ...prev,
              cursor: { 
                x: prev.cursor.x, 
                y: Math.min(prev.text.length - 1, prev.cursor.y + 1) 
              },
            }));
            break;
            
          case 'k':
            // Move cursor up
            setGameState(prev => ({
              ...prev,
              cursor: { 
                x: prev.cursor.x, 
                y: Math.max(0, prev.cursor.y - 1) 
              },
            }));
            break;
            
          case 'l':
            // Move cursor right
            const currentLineLength = gameState.text[gameState.cursor.y]?.length || 0;
            setGameState(prev => ({
              ...prev,
              cursor: { 
                x: Math.min(currentLineLength, prev.cursor.x + 1), 
                y: prev.cursor.y 
              },
            }));
            break;
            
          case 'x':
            // Delete character under cursor
            const lineToDeleteFrom = gameState.text[gameState.cursor.y];
            if (lineToDeleteFrom && gameState.cursor.x < lineToDeleteFrom.length) {
              const newText = [...gameState.text];
              newText[gameState.cursor.y] = 
                lineToDeleteFrom.substring(0, gameState.cursor.x) + 
                lineToDeleteFrom.substring(gameState.cursor.x + 1);
              
              setGameState(prev => ({
                ...prev,
                text: newText,
              }));
            }
            break;
            
          case ':':
            // Enter command mode
            setGameState(prev => ({
              ...prev,
              mode: VimMode.COMMAND,
              commandBuffer: '',
              commandPrefix: ':',
            }));
            break;
        }
        break;
        
      case VimMode.COMMAND:
        if (e.key === 'Escape') {
          // Exit command mode
          setGameState(prev => ({
            ...prev,
            mode: VimMode.NORMAL,
            commandBuffer: '',
            commandPrefix: undefined,
          }));
        } else if (e.key === 'Enter') {
          // Process command
          if (gameState.commandBuffer === 'wq') {
            // Save and quit - for now just return to normal mode
            setGameState(prev => ({
              ...prev,
              mode: VimMode.NORMAL,
              commandBuffer: '',
              commandPrefix: undefined,
            }));
          } else if (gameState.commandBuffer === 'q') {
            // Quit - for now just return to normal mode
            setGameState(prev => ({
              ...prev,
              mode: VimMode.NORMAL,
              commandBuffer: '',
              commandPrefix: undefined,
            }));
          } else {
            // Unknown command
            setGameState(prev => ({
              ...prev,
              mode: VimMode.NORMAL,
              commandBuffer: '',
              commandPrefix: undefined,
              message: 'E492: Not an editor command: ' + prev.commandBuffer,
            }));
          }
        } else if (e.key === 'Backspace') {
          // Delete character from command buffer
          setGameState(prev => ({
            ...prev,
            commandBuffer: prev.commandBuffer.slice(0, -1),
          }));
        } else if (e.key.length === 1) {
          // Add character to command buffer
          setGameState(prev => ({
            ...prev,
            commandBuffer: prev.commandBuffer + e.key,
          }));
        }
        break;
    }
  }, [gameState, setGameState]);

  // Focus the editor when component mounts
  useEffect(() => {
    if (editorRef.current) {
      editorRef.current.focus();
    }
  }, []);

  // Render the text content with cursor
  const renderTextContent = () => {
    if (!currentLevel) return null;
    
    return currentLevel.initialText.map((line, lineIndex) => {
      const isCursorLine = lineIndex === gameState.cursor.y;
      
      // Render each character with special handling for cursor position
      const chars = line.split('');
      const lineContent = chars.map((char, charIndex) => {
        const isCursorPos = isCursorLine && charIndex === gameState.cursor.x;
        
        return (
          <span 
            key={`${lineIndex}-${charIndex}`}
            className={isCursorPos ? 'bg-white text-black' : ''}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        );
      });
      
      // Add cursor at end of line if applicable
      if (isCursorLine && gameState.cursor.x >= line.length) {
        lineContent.push(
          <span 
            key={`${lineIndex}-cursor-end`}
            className="bg-white text-black"
          >
            &#9608;
          </span>
        );
      }
      
      return (
        <div key={lineIndex} className="whitespace-pre">
          {lineContent}
        </div>
      );
    });
  };

  return (
    <div 
      ref={editorRef}
      tabIndex={0}
      className={`bg-black text-green-400 font-mono text-sm p-4 h-full outline-none ${className}`}
      onKeyDown={handleKeyDown}
    >
      <div className="flex justify-between items-center mb-2">
        <ModeIndicator mode={gameState.mode} />
        <div className="text-xs text-gray-500">
          {gameState.cursor.y + 1},{gameState.cursor.x + 1}
        </div>
      </div>
      
      <div className="overflow-auto h-full">
        {renderTextContent()}
      </div>
      
      {/* Command line display */}
      {gameState.mode === VimMode.COMMAND && (
        <div className="fixed bottom-0 left-0 right-0 bg-gray-900 text-white p-2 font-mono text-sm border-t border-gray-700">
          {gameState.commandPrefix}
          {gameState.commandBuffer}
          <span className="ml-1 animate-pulse">█</span>
        </div>
      )}
    </div>
  );
};

export default VimEditor;