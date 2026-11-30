# ADR-0002: URL parameters for mission selection and skip intro

**Status**: Accepted
**Date**: 2026-11-30
**Deciders**: @mhenke

## Context

Neovim Protocol: 2015 had no URL-based state initialization. Every session started at
Mission 1's landing screen. This made it hard to:
- Jump to a specific mission for testing or review.
- Skip the intro for repeated playthroughs.
- Share a link to a specific mission state.

Yazi Quest already uses URL query parameters (`?lvl=`, `?ep=`, `?intro=`, `?tasks=`,
`?startAtTask=`, `?debug=`, `?scenario=`) for the same purposes. The pattern is
proven and familiar.

## Decision

Adopt URL query parameters for mission selection and intro skipping, following
Yazi Quest's convention:

1. **Mission selection:** `?mission=N`, `?level=N`, `?lvl=N`, or `?m=N` (1-based)
   jumps to mission N. `?ep=N` or `?episode=N` jumps to the first mission of
   chapter N.
2. **Skip intro:** `?intro=false`, `?skipIntro=true`, or `?skip=true` skips the
   briefing and goes straight to the editor.
3. **Task overrides:** `?tasks=all` or `?tasks=1,2` marks tasks complete;
   `?startAtTask=N` starts at task N. Useful for testing.
4. **Debug:** `?debug=true` is parsed (reserved for future use).

URL params override the saved session when present. Without params, the saved
session (or Mission 1) is used as before.

## Consequences

### Positive
- Developers and testers can jump to any mission via URL.
- Repeated playthroughs can skip the intro.
- Task overrides enable testing specific mission states.
- Consistent with Yazi Quest's established pattern.

### Negative
- URL params bypass the normal progression flow. A player could jump to Mission 15
  without completing earlier missions. This is acceptable for a dev/test tool;
  production playthroughs won't use params.

### Risks
- If URL params are shared publicly, players could skip content. Mitigate by
  documenting params as dev/test tools in README, not as player features.

## Implementation

- `src/utils/urlParams.ts` — `parseUrlParams()` returns `{ missionIndex, skipIntro, debug, tasks, startAtTask }`.
- `src/contexts/GameContext.tsx` — reads URL params on mount; overrides saved session when present.

## References

- Adapted from `yazi-quest` `src/hooks/initialState.ts` (`resolveTargetLevelIndex`, `initialCompletedTasks`).
- `docs/adr/0001-keyboard-and-viewport-floor.md` — previous ADR.