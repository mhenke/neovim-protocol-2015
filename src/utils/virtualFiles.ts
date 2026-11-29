type FileError = { kind: 'error'; message: string };
type FileReadResult = { kind: 'success'; text: string } | FileError;
type FileQuitResult = { kind: 'success' } | FileError;

interface QuitOptions {
  force?: boolean;
  includeHidden?: boolean;
}

interface VirtualFilesSnapshot {
  saved: Record<string, string>;
  buffers: Record<string, string>;
}

/** Saved virtual files and the unsaved buffers left behind by :e. */
export class VirtualFiles {
  private readonly saved: Map<string, string>;
  private readonly buffers = new Map<string, string>();

  constructor(files: Record<string, string>) {
    this.saved = new Map(Object.entries(files));
  }

  static from(snapshot: VirtualFilesSnapshot): VirtualFiles {
    const files = new VirtualFiles(snapshot.saved);
    for (const [name, text] of Object.entries(snapshot.buffers)) files.buffers.set(name, text);
    return files;
  }

  snapshot(): VirtualFilesSnapshot {
    return {
      saved: Object.fromEntries(this.saved),
      buffers: Object.fromEntries(this.buffers),
    };
  }

  read(name: string): FileReadResult {
    const text = this.buffers.get(name) ?? this.saved.get(name);
    return text === undefined
      ? { kind: 'error', message: `E484: Can't open file ${name}` }
      : { kind: 'success', text };
  }

  open({ name, currentName, currentText }: { name: string; currentName: string; currentText: string }): FileReadResult {
    const result = this.read(name);
    if (result.kind === 'error') return result;
    if (name === currentName) return { kind: 'success', text: currentText };
    this.buffers.set(currentName, currentText);
    return result;
  }

  write(name: string, text: string): void {
    this.saved.set(name, text);
    this.buffers.delete(name);
  }

  canQuit(name: string, text: string, options: QuitOptions = {}): FileQuitResult {
    if (options.force) return { kind: 'success' };
    if (this.isDirty(name, text) || (options.includeHidden && this.hasHiddenDirty(name))) {
      return { kind: 'error', message: 'E37: No write since last change' };
    }
    return { kind: 'success' };
  }

  discard(name: string): void {
    this.buffers.delete(name);
  }

  private isDirty(name: string, text: string): boolean {
    return text !== this.saved.get(name);
  }

  private hasHiddenDirty(currentName: string): boolean {
    for (const [name, text] of this.buffers) {
      if (name !== currentName && this.isDirty(name, text)) return true;
    }
    return false;
  }
}
