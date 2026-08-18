import { describe, it, expect } from 'vitest';
import { DEFAULT_SEASON, SEASON_ORDER, SEASONS, isSeasonId } from '@/lib/seasons';

describe('SEASONS (Nitara V1.0 Section 2)', () => {
  it('defines exactly four seasons in doc order', () => {
    expect(SEASON_ORDER).toEqual(['autumn', 'spring', 'summer', 'winter']);
    expect(Object.keys(SEASONS)).toHaveLength(4);
  });

  it('defaults to autumn, matching the current --brand-action/--brand-depth tokens', () => {
    expect(DEFAULT_SEASON).toBe('autumn');
    expect(SEASONS.autumn.action).toBe('#DC2626');
    expect(SEASONS.autumn.depth).toBe('#7F1D1D');
  });

  it('uses the exact hex pairs documented for each season', () => {
    expect(SEASONS.spring).toEqual({ label: 'Spring', action: '#4ADE80', depth: '#14532D' });
    expect(SEASONS.summer).toEqual({ label: 'Summer', action: '#FACC15', depth: '#92400E' });
    expect(SEASONS.winter).toEqual({ label: 'Winter', action: '#38BDF8', depth: '#1E3A5F' });
  });

  it('every hex value is a valid 6-digit hex code', () => {
    const hexPattern = /^#[0-9A-F]{6}$/;
    Object.values(SEASONS).forEach((season) => {
      expect(season.action).toMatch(hexPattern);
      expect(season.depth).toMatch(hexPattern);
    });
  });

  it('isSeasonId narrows valid season strings only', () => {
    expect(isSeasonId('autumn')).toBe(true);
    expect(isSeasonId('winter')).toBe(true);
    expect(isSeasonId('halloween')).toBe(false);
    expect(isSeasonId('')).toBe(false);
  });
});
