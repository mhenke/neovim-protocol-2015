// src/utils/fsHelpers.ts
export const fsHelpers = {
  insertTextAtCursor: (text: string, content: string, cursorPosition: number): string => {
    return content.slice(0, cursorPosition) + text + content.slice(cursorPosition);
  },
  
  deleteTextAtCursor: (content: string, cursorPosition: string, count: number = 1): string => {
    const pos = parseInt(cursorPosition);
    return content.slice(0, pos) + content.slice(pos + count);
  },
  
  moveCursor: (cursorPosition: number, direction: 'left' | 'right' | 'up' | 'down', content: string, lines: string[]): number => {
    // Simplified implementation for basic cursor movement
    switch (direction) {
      case 'left':
        return Math.max(0, cursorPosition - 1);
      case 'right':
        return Math.min(content.length, cursorPosition + 1);
      default:
        return cursorPosition;
    }
  },
  
  getCurrentLine: (content: string, cursorPosition: number): string => {
    const lines = content.split('\n');
    let position = 0;
    for (const line of lines) {
      if (position + line.length >= cursorPosition) {
        return line;
      }
      position += line.length + 1; // +1 for newline
    }
    return lines[lines.length - 1] || '';
  },
  
  getLineStartPosition: (content: string, cursorPosition: number): number => {
    const beforeCursor = content.substring(0, cursorPosition);
    const lastNewline = beforeCursor.lastIndexOf('\n');
    return lastNewline === -1 ? 0 : lastNewline + 1;
  }
};