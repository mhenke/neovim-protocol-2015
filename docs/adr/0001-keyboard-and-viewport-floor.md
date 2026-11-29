# ADR-0001: Require a hardware keyboard and a 1024 px viewport for the editor view

**Status**: Accepted
**Date**: 2026-11-29
**Deciders**: @mhenke

## Context

Neovim Protocol: 2015 teaches Neovim editing by making the player perform real edits.
That premise constrains the input device and the layout:

- Editing is keyboard-only. The curriculum teaches Normal/Insert/Visual modes, `dd`,
  `x`, `r`, `yy`/`p`, `:w`, `:e`, `:help`, and Ex commands. There is no pointer or
  touch equivalent that transfers to Neovim.
- The editor view composes a buffer, a guidance panel, and a status bar. Below a
  comfortable width the guidance panel and buffer crush each other and the text
  becomes unreadable.
- The game was reachable at any width and on any device. The question was whether a
  degraded layout should be the product, or whether an honest refusal is better.

## Decision Drivers

- **Learning transfer** is the product's success measure (PRODUCT.md, principle 1).
  Touch input teaches nothing about Neovim.
- **Do not present a broken layout.** A crushed editor is worse than an honest
  refusal, because the player cannot tell their mistake from a layout failure.
- **Cinematic surfaces stay reachable.** Briefing, debrief, landing, and chapter
  complete are single-column narrative; a zoomed or low-vision player must still
  reach the story and the refusal explanation.

## Decision

1. **Hardware keyboard required.** The game binds actions to keys a soft keyboard
   cannot send reliably. Because no media feature reports whether a hardware
   keyboard is attached, the game probes `(hover: none) and (pointer: coarse)` as
   a best-effort proxy and shows a product notice when it matches. The proxy
   over-blocks iPadOS with peripherals and under-blocks a touch monitor without a
   keyboard; it is a guardrail against phones, not a precise capability test.
2. **Editor view requires 1024 CSS px.** Below it, a product notice explains the
   width requirement. Width is measured exactly. Cinematic surfaces are exempt, so
   a zoomed player gets the story, then the notice.
3. **Both notices are product messages**, per GLOSSARY.md: they speak for the
   product about the player's real device, and must not adopt the in-fiction
   terminal voice.
4. **Touch gate is static.** `index.html` hides `#root` on touch-primary devices
   and shows a static notice; `main.tsx` skips mounting React so boot timers,
   typewriter, and audio never start behind it.
5. **Width gate is React-level.** `App.tsx` gates the `PLAYING` view behind
   `useAtFloor()` so cinematic surfaces stay reachable below the floor.

## Consequences

### Positive

- The editor composition is intact wherever the game is playable.
- Narrow windows no longer render a silently broken layout.
- Zoomed and low-vision players still reach the story and the refusal explanation.

### Negative

- Every touch-primary device is refused regardless of attached keyboard.
- A desktop window narrower than 1024 px cannot play the editor, where it
  previously could (poorly).
- WCAG 1.4.10 (Reflow) is not met for the editor view at 320 CSS px; the
  two-dimensional-layout exception applies to a documented editor composition.

### Risks

- The keyboard probe is a proxy and is wrong in both directions. Revisit if
  browsers begin reporting attached keyboards accurately.

## Implementation

- `src/hooks/useViewportFloor.ts` — `useAtFloor`, `useTouchOnly`, `useEditorView`.
- `src/components/ui/RequirementNotice.tsx` — React-level width notice.
- `src/main.tsx` — touch gate, skips mounting on touch-primary devices.
- `index.html` — CSS touch gate and static keyboard notice.
- `src/App.tsx` — gates the `PLAYING` view behind `useAtFloor()`.
- Cinematic surfaces (`LANDING`, `BRIEFING`, `SUCCESS`, `CHAPTER_COMPLETE`,
  `GAMEOVER`) are not gated.

## References

- Adapted from `yazi-quest` ADR-0001.
- `PRODUCT.md` — Capabilities and Constraints.
- `GLOSSARY.md` — Product message.
