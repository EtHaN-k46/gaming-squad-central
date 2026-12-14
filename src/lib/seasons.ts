/**
 * Seasonal action/depth tokens per DESIGN-NITARA-BRAND-V1.md Section 2.
 * Branch heat colors (ember, clay) are fixed forever and never appear here.
 */
export type SeasonId = 'autumn' | 'spring' | 'summer' | 'winter';

interface SeasonTokens {
  label: string;
  /** Maps to --brand-action */
  action: string;
  /** Maps to --brand-depth */
  depth: string;
}

export const SEASON_ORDER: SeasonId[] = ['autumn', 'spring', 'summer', 'winter'];

export const SEASONS: Record<SeasonId, SeasonTokens> = {
  autumn: { label: 'Autumn', action: '#DC2626', depth: '#7F1D1D' },
  spring: { label: 'Spring', action: '#4ADE80', depth: '#14532D' },
  summer: { label: 'Summer', action: '#FACC15', depth: '#92400E' },
  winter: { label: 'Winter', action: '#38BDF8', depth: '#1E3A5F' },
};

export const DEFAULT_SEASON: SeasonId = 'autumn';

export function isSeasonId(value: string): value is SeasonId {
  return (SEASON_ORDER as string[]).includes(value);
}
