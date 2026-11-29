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
  tertiary: "#46f1ff"
  tertiary-container: "#46f1ff"
  on-tertiary: "#00363a"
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

<!-- impeccable:design-map -->
Name: Neovim Protocol: 2015
Colors: primary: primary #00ff41; secondary: secondary #ffd393; tertiary: tertiary #46f1ff; neutral: surface #1f0e18; error: error #ffb4ab; primary: primary-fixed #72ff70 (+10 more in the sidecar)
Fonts: Space Grotesk (display, headline, label); Inter (body); Fira Code (mono)
Spacing: s-2 8px, s-3 12px, s-4 16px, s-6 24px, s-8 32px
Radius: square 0px
North Star: "The CRT mission terminal"
Campaign Progress: Case file records evidence from each Mission Submission; players review it in the Mission Debrief.
Don't:
- Don't make the player memorize the briefing or wait for a transmission to finish before using the controls.
- Don't add permanent screen motion, duplicate CRT layers, or animate button labels.
- Don't let the objectives, help, or a message consume the entire buffer viewport.
Do:
- Do keep Tab access and a visible focus indicator for every action outside the editing buffer.
- Do reserve the full transmission frame before typing and allow vertical scrolling on short screens.
- Do pair color with text or a state marker for progress and errors.

## Color Roles

The game uses semantic color coding to distinguish system actors and status:

- **Primary (Green):** Rook, the active editor, authorized operations. Used for active objectives, completed task highlights, and the player's primary actions.
- **Secondary (Amber):** Supporting actions, optional reveals, and warnings. Used for secondary buttons, hint disclosures, and warning states.
- **Tertiary (Cyan):** Echo, recovered transmissions, system communication, and keyboard focus. Used for transmission titles, focus indicators, and connection status.
- **Neutral (Wine-black):** Instructions, evidence, and supporting information. Used for body text, borders, and neutral displays.
- **Error (Red):** Failures and rejected operations. Used for error messages and failed operation feedback.
Map: src/index.css
Map: GLOSSARY.md
Map: src/components/ui/Button.tsx
Map: src/components/ui/StoryPanel.tsx
Map: src/components/ui/CharacterPortrait.tsx
Map: src/components/narrative/MissionIntro.tsx
Map: src/components/vim/EditorPanels.tsx
Map: src/components/screens/PlayingScreen.tsx
Full: .impeccable/design-full.md (read a section when you need its detail)

## Effect layers

The shared CRT shell adds two presentation-only gradients in `.crt-texture`: scanlines `rgb(0 0 0 / 14%)` on a 4px pitch and an RGB split `rgb(255 0 0 / 4%)`, `rgb(0 255 0 / 1%)`, `rgb(0 0 255 / 4%)` on a 3px pitch. The overlay sits above content with `pointer-events: none`; contrast is measured with it applied, and these values are not part of the component palette.
