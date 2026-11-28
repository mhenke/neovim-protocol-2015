type FileReadResult =
  | { ok: true; text: string }
  | { ok: false; message: string };

type FileQuitResult =
  | { ok: true }
  | { ok: false; message: string };

interface QuitOptions {
  force?: boolean;
  includeHidden?: boolean;
}

/** Saved virtual files and the unsaved buffers left behind by :e. */
export class VirtualFiles {
  private readonly saved: Map<string, string>;
  private readonly buffers = new Map<string, string>();

  constructor(files: Record<string, string>) {
    this.saved = new Map(Object.entries(files));
  }

  read(name: string): FileReadResult {
    const text = this.buffers.get(name) ?? this.saved.get(name);
    return text === undefined
      ? { ok: false, message: `E484: Can't open file ${name}` }
      : { ok: true, text };
  }

  open(name: string, currentName: string, currentText: string): FileReadResult {
    const result = this.read(name);
    if (result.ok) this.buffers.set(currentName, currentText);
    return result;
  }

  write(name: string, text: string): void {
    this.saved.set(name, text);
    this.buffers.delete(name);
  }

  canQuit(name: string, text: string, options: QuitOptions = {}): FileQuitResult {
    const dirty = this.isDirty(name, text);
    const hiddenDirty = options.includeHidden && this.hasHiddenDirty(name);
    return !options.force && (dirty || hiddenDirty)
      ? { ok: false, message: 'E37: No write since last change' }
      : { ok: true };
  }

  discard(name: string): void {
    this.buffers.delete(name);
  }

  private isDirty(name: string, text: string): boolean {
    return text !== this.saved.get(name);
  }

  private hasHiddenDirty(currentName: string): boolean {
    return [...this.buffers].some(([name, text]) => name !== currentName && this.isDirty(name, text));
  }
}
