# Neovim screenshot sources

Gallery: <https://neovim.io/screenshots/>. The gallery warns that its examples may use unreleased features, third-party UIs, plugins, or custom configuration; they are not necessarily default Neovim.

| Local image | Direct source | Gallery attribution |
| --- | --- | --- |
| `statuscolumn0.12.png` | <https://neovim.io/images/showcase/statuscolumn0.12.png> | None specified. |
| `lsp-help.png` | <https://neovim.io/images/showcase/lsp-help.png> | None specified. |
| `telescope_helptags.png` | <https://neovim.io/images/showcase/telescope_helptags.png> | Courtesy of @sunjon. |
| `nvim-qt.png` | <https://neovim.io/images/showcase/nvim-qt.png> | Courtesy of @equalsraf. |
| `user-startup-cropped.png` | User-supplied `/tmp/orca-paste-1795819009549-4a45f3d0-21fc-4406-9966-d3ab42a0d8c8.png`; not from the gallery. | User-supplied; no attribution or license specified. The top 29-pixel desktop status bar was cropped, preserving the full Neovim window. |

The gallery and its [source](https://github.com/neovim/neovim.github.io/blob/master/content/screenshots.md) do not specify an image-specific license. The [website repository has an MIT license](https://github.com/neovim/neovim.github.io/blob/master/LICENSE), but it does not explicitly say whether that license covers these screenshots; no image reuse rights are inferred here.

## Default startup reference

The [official startup documentation](https://neovim.io/doc/user/starting/) says that, without a filename or other input/target, Neovim starts with an empty unnamed buffer. The [intro message](https://neovim.io/doc/user/starting/#%3Aintro) disappears on redraw, `:intro` displays it again, and the `I` flag in `'shortmess'` suppresses it on startup. [`--clean`](https://neovim.io/doc/user/starting/#--clean) mimics a fresh install while still loading built-in plugins. These default-startup facts are distinct from the potentially customized gallery examples above.
