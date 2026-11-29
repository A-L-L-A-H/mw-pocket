import { RIOT_PALETTE } from "@moonwitness/design-tokens/riot-palette";

const RIOT_DARK = RIOT_PALETTE.dark;

/**
 * React Native bridge for the canonical RIOT palette.
 * CSS shadow tokens are intentionally not exposed here because RN expects
 * platform-specific shadow props rather than CSS shadow strings.
 */
export const RIOT_COLORS = {
  canvas: RIOT_DARK.paper,
  surface: RIOT_DARK.paperRaised,
  surfaceElevated: RIOT_DARK.muted,
  border: RIOT_DARK.inkSoft,
  riotCrimson: RIOT_DARK.accent,
  sovereignGold: RIOT_DARK.primary,
  radarCyan: RIOT_DARK.cyanReadable,
  emerald: RIOT_DARK.cyanReadable,
  textPrimary: RIOT_DARK.ink,
  textSecondary: RIOT_DARK.inkSoft,
  textMuted: RIOT_DARK.inkFaint,
  warning: RIOT_DARK.yellowReadable,
  danger: RIOT_DARK.magentaReadable,
} as const;

export const RIOT_SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
} as const;

export const RIOT_RADIUS = {
  sm: 6,
  md: 10,
  lg: 14,
  pill: 999,
} as const;
