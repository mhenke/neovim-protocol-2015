---
version: alpha
name: "Neovim Protocol: 2015"
description: "A keyboard-first CRT mission terminal for learning Neovim."
colors:
  primary: "#00ff41"
  primary-fixed: "#72ff70"
  on-primary: "#003907"
  secondary: "#ffd393"
  secondary-container: "#fdaf00"
  on-secondary: "#432c00"
  tertiary-container: "#46f1ff"
  surface: "#1f0e18"
  surface-container-lowest: "#190913"
  surface-container-low: "#281620"
  surface-container: "#2c1a24"
  surface-container-high: "#37242f"
  on-surface: "#fadae9"
  on-surface-variant: "#b9ccb2"
  outline: "#84967e"
  error: "#ffb4ab"
typography:
  display:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.1em"
  headline:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: "2.25rem"
    letterSpacing: "0.1em"
  body:
    fontFamily: "Inter, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    letterSpacing: "0.1em"
  mono:
    fontFamily: "Fira Code, monospace"
  mono-compact:
    fontFamily: "Fira Code, monospace"
    fontSize: "0.875rem"
  compact-ui:
    fontSize: "0.75rem"
    lineHeight: "1rem"
rounded:
  square: "0px"
spacing:
  s-2: "8px"
  s-3: "12px"
  s-4: "16px"
  s-6: "24px"
  s-8: "32px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.square}"
  button-primary-hover:
    backgroundColor: "{colors.primary-fixed}"
    textColor: "{colors.on-primary}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.secondary}"
    typography: "{typography.label}"
    rounded: "{rounded.square}"
  button-secondary-hover:
    backgroundColor: "{colors.secondary-container}"
    textColor: "{colors.on-secondary}"
  story-panel:
    backgroundColor: "{colors.surface-container-high}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.square}"
    padding: "{spacing.s-6}"
  transmission-title-cyan:
    backgroundColor: "{colors.surface-container-high}"
    textColor: "{colors.tertiary-container}"
  character-portrait-initial:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.primary}"
    rounded: "{rounded.square}"
  command-prompt:
    backgroundColor: "{colors.surface-container-lowest}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.square}"
  editor-gutter:
    backgroundColor: "{colors.surface-container-lowest}"
    textColor: "{colors.outline}"
  editor-gutter-active:
    backgroundColor: "{colors.surface-container-high}"
    textColor: "{colors.primary}"
  mission-objectives:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.square}"
    padding: "{spacing.s-3}"
  mission-objectives-hint:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-variant}"
  mission-message:
    backgroundColor: "{colors.surface-container-low}"
    textColor: "{colors.error}"
---

# Design System: Neovim Protocol: 2015

## Overview

**Creative North Star: "The CRT mission terminal"**

The boot and story screens read like a terminal receiving a transmission. Phosphor titles set the scene; quiet prose carries the information. The editor is denser: the buffer, objectives, and Vim feedback stay readable while the player works.

**Key Characteristics:**

- Static scanlines over warm, dark surfaces.
- Square panels and clear keyboard focus.
- Story animation never gates the text or the next action.

## Colors

The runtime palette lives in `src/index.css`. The portable `primary` token maps to the runtime’s `--primary-container`.

- **Primary:** Phosphor green for forward actions, the active editor, and completed objectives. The button ink is dark green, not white.
- **Secondary:** Amber outlines and labels distinguish supporting actions, such as revealing a transmission or opening the command reference.
- **Tertiary:** Cyan identifies transmission titles and keyboard focus. Focus and objective feedback also have non-color cues.
- **Neutral:** Wine-black for the shell, darker plum for Vim chrome, and higher plum for story panels. Use rose-white for body text and soft sage for hints and borders. Use salmon for failures and pair it with text that names the problem.

## Typography

Space Grotesk carries titles and interface labels. Inter carries narrative, instructions, and objective descriptions. Fira Code identifies commands, editable buffers, and position readouts. The fonts share one stylesheet request; retain the generic family fallbacks.

The boot title grows from 30 to 36 to 48 px. Story and mission headings are generally 24 px on narrow screens and 30 px at the portrait breakpoint. Keep wider letter spacing on terminal titles and uppercase controls, not on explanatory prose.

At heights of 360 px or less, use the compact monospace step for editor text and the compact UI step for objective headings and message strips. Keep the objective descriptions at their normal size.

## Layout

- **Boot and story:** Center a full-width frame capped at 48 rem. Briefings and mission debriefs cap at 42 rem. The shell scrolls vertically when the frame does not fit. When focusing the action would scroll past opening text, start at the heading instead; Tab reaches the action.
- **Transmission text:** Put full text in the layout from the first frame. The visual typing layer overlays it without changing the frame’s width or height. At 768 px, character portraits can sit beside the text; below that, they stack above it.
- **Editor:** Objectives scroll independently above the buffer on narrow screens and sit beside it from 1024 px. At heights of 360 px or less, use the side rail only when the viewport is at least 32 rem wide. Give every pane at least 8 rem of height. Stack help above the active file, and let the workspace scroll vertically if both panes and surrounding UI do not fit. Long code lines may scroll horizontally inside their pane, never at page level.

## Elevation & Depth

Use tonal fills and thin borders rather than card shadows. The green title glow is phosphor decoration, not elevation. The static CRT texture is a single pointer-transparent layer; it does not move, flicker, or dim the entire shell.

## Shapes

Panels, controls, and portrait tiles are rectangular (0 px corner radius). Use thin full-perimeter outlines for objectives and transmission frames; a short solid rule breaks the heading from its content. Buttons keep a minimum 44 px height. The cyan button focus outline sits 2 px outside the control.

## Motion & Micro-interaction

Play the title glitch once on entry (650 ms, `ease-out`) and keep scanlines static. Reveal one character every 30 ms in the visual layer only. Reserve space for the full text before typing and keep the next action available. **Reveal transmission** shows the full text without moving focus or advancing the mission. On objective completion, the signal intercept strip plays a single `260ms ease-out` background pulse.

With `prefers-reduced-motion: reduce`, show transmissions immediately, omit the title glitch and intercept pulse, and keep the editor caret steady.

## Voice & Content Strategy

Keep transmissions terse and in-world. Use plain sentences for instructions, uppercase for terminal headings and button labels, and verb phrases that name the action, such as **Reveal transmission**.

Use **mission**, **objective**, and **help window** as defined in `GLOSSARY.md`. Preserve the existing `MISSION` display prefix. Write commands literally (`:help rook`, `:w`) and name the key that runs them (**Enter**). Error feedback should say what stopped progress and what the player can do next.

## Components

- **Buttons** (`src/components/ui/Button.tsx`): Use one green action to move forward and an amber outline for a supporting action. Shared buttons use 12 px vertical and 24 px horizontal padding and work with Enter and Space once focused.
- **Story panel** (`src/components/ui/StoryPanel.tsx`): Use a single screen heading and a readable paragraph measure. In `src/components/ui/CharacterPortrait.tsx`, use a square crop for an image or a green initial when there is no image.
- **Briefing** (`src/components/narrative/LevelIntro.tsx`): Lead with the objective and a first action. The first mission's help task uses `:help rook`, then Enter. Keep the longer command reference optional and the relevant key hint next to each objective in the editor. Offer untimed play as a secondary action on timed briefings.
- **Objectives, intercept, and feedback** (`src/components/vim/EditorPanels.tsx`, `src/components/screens/PlayingScreen.tsx`): Display `[ ]` or `[x]` and expose the corresponding incomplete or complete state. Highlight the active objective with an amber outline and `ACTIVE OBJECTIVE` label. Show decoded task fragments below the panes, with a separate, persistent polite live region for completion announcements. Keep the keystroke budget in the footer and announce only the low-budget warning, not individual keys, cursor moves, or time ticks.
- **Vim prompt and gutter** (`src/components/vim/VimEditor.tsx`): Keep the command prefix and input in the active pane. Use sage line numbers in the recessed gutter and green on raised plum for the active line number. Name the focused field for the action it serves (**Vim command**, **Vim search**, or **Vim prompt**). A transient notification does not switch modes or take over the command field.

## Do's and Don'ts

### Do

- **Do** keep Tab access and a visible focus indicator for every action outside the editing buffer.
- **Do** reserve the full transmission frame before typing and allow vertical scrolling on short screens.
- **Do** pair color with text or a state marker for progress and errors.

### Don't

- **Don't** make the player memorize the briefing or wait for a transmission to finish before using the controls.
- **Don't** add permanent screen motion, duplicate CRT layers, or animate button labels.
- **Don't** let the objectives, help, or a message consume the entire buffer viewport.
