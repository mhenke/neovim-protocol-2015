# Neovim simulator boundaries

CodeMirror with Vim bindings owns the document, selection, command line, Normal motions, and edit history. Check a disputed key against the [Neovim user manual](https://neovim.io/doc/user/) and the actual browser editor before changing integration code. The game provides a concise read-only help window rather than shipping Neovim's full help system: `:help` opens the local main contents, while `:help rook` jumps to Rook's field note. `:helpc` and `:q` close that split.

The mission filesystem lives in `src/utils/virtualFiles.ts` and resets when the mission ends. `:e` parks unsaved text when switching virtual files and preserves live edits when reopening the same file. Unlike Neovim's shared buffers, the simulator supports only one open window per virtual file; opening it in another window is rejected to avoid conflicting edits. Close the secondary window before quitting the mission. A plain `:q` refuses unwritten changes, including hidden buffers when quitting the mission; `:q!` bypasses that file check. Quitting the main window still requires confirmation because leaving discards campaign progress and the next run starts at Mission 1. `:q` in help closes only the manual, immediately.

The game status follows CodeMirror's mode and command-prompt transitions. Open a colon prompt to see Command mode; Escape closes it without executing the command. Notifications such as “1 lines yanked” do not change modes. Visual mode reports Vim’s inclusive cursor position.

The browser-safe split commands are Neovim's `:wincmd h` and `:wincmd l` for left and right. A browser may reserve `Ctrl+w` to close the tab, so no objective requires that chord.

## Writes and evidence

`:w` writes an in-memory file; submission is a game rule, not Neovim behavior. An early write is a real save even when the mission cannot advance. `:wq` writes then uses the simulator's quit routing. [Technical validation](TASK_VALIDATION.md) owns progression, not the Vim adapter.