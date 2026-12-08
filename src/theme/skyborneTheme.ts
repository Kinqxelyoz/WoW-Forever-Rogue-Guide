export const SKYBORNE_PALETTE = {
  deepNightIndigo: '#040714',
  zephrasNavy: '#0A1128',
  abyssalSlate: '#0E1734',
  obsidianVoid: '#020308',
  starlightWhite: '#F8FAFC',
  silverMist: '#CBD5E1',
  skyCyan: '#38BDF8',
  shadowViolet: '#8B5CF6',
  venomEmerald: '#34D399',
  amberWarning: '#FBBF24',
  crimsonAlert: '#F87171',
} as const;

export type SkyborneColorToken = keyof typeof SKYBORNE_PALETTE;

/**
 * Strict 60fps surface utility classes.
 * NEVER include backdrop-blur-md or heavy translucent blur layers on scrolling cards.
 */
export const SKYBORNE_SURFACES = {
  appShell: 'min-h-screen bg-[#040714] text-[#F8FAFC] antialiased selection:bg-[#38BDF8]/30 selection:text-[#F8FAFC]',
  topNav: 'sticky top-0 z-30 border-b border-[#38BDF8]/20 bg-[#0A1128]',
  card: 'rounded-xl border border-[#38BDF8]/20 bg-[#0E1734] shadow-lg shadow-black/40',
  cardHighlight: 'rounded-xl border border-[#8B5CF6]/40 bg-[#0E1734] shadow-lg shadow-black/40',
  insetBox: 'rounded-lg border border-slate-700/70 bg-[#020308]',
  codeBlock: 'rounded-lg border border-[#38BDF8]/25 bg-[#020308] font-mono text-xs text-[#CBD5E1]',
  spoilerLocked: 'rounded-xl border border-[#8B5CF6]/45 bg-[#0A1128]',
} as const;

export const SKYBORNE_BADGES = {
  cyan: 'border border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[#38BDF8]',
  violet: 'border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#CBD5E1]',
  emerald: 'border border-[#34D399]/40 bg-[#34D399]/10 text-[#34D399]',
  warning: 'border border-amber-400/40 bg-amber-400/10 text-amber-300',
  danger: 'border border-rose-400/40 bg-rose-400/10 text-rose-300',
} as const;