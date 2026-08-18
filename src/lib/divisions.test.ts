import { describe, it, expect } from 'vitest';
import { BRAND } from '@/lib/brand';
import {
  MVP_DIVISIONS,
  MVP_DIVISION_BY_NAME,
  MVP_DIVISION_BY_SLUG,
  DEPRECATED_DIVISION_ROUTES,
  ORG_TIMEZONE,
} from '@/lib/divisions';

describe('MVP divisions (DEC-007)', () => {
  it('includes exactly Valorant and Apex Legends', () => {
    expect(MVP_DIVISIONS).toHaveLength(2);
    expect(MVP_DIVISIONS.map((d) => d.slug)).toEqual(['valorant', 'apex-legends']);
  });

  it('uses roster presets 5 / 3', () => {
    expect(MVP_DIVISION_BY_SLUG.valorant.defaultRosterSize).toBe(5);
    expect(MVP_DIVISION_BY_SLUG['apex-legends'].defaultRosterSize).toBe(3);
  });

  it('matches brand heat hexes', () => {
    expect(MVP_DIVISION_BY_SLUG.valorant.colorHex).toBe(BRAND.colors.ember);
    expect(MVP_DIVISION_BY_SLUG['apex-legends'].colorHex).toBe(BRAND.colors.clay);
    expect(MVP_DIVISION_BY_SLUG.valorant.colorHex).toBe('#DC2626');
    expect(MVP_DIVISION_BY_SLUG['apex-legends'].colorHex).toBe('#F97316');
  });

  it('uses NTA codes that match BRAND', () => {
    expect(MVP_DIVISION_BY_SLUG.valorant.code).toBe(BRAND.divisions.valorant);
    expect(MVP_DIVISION_BY_SLUG['apex-legends'].code).toBe(BRAND.divisions.apex);
  });

  it('looks up by name', () => {
    expect(MVP_DIVISION_BY_NAME.Valorant.slug).toBe('valorant');
    expect(MVP_DIVISION_BY_NAME['Apex Legends'].slug).toBe('apex-legends');
  });

  it('uses Africa/Johannesburg', () => {
    expect(ORG_TIMEZONE).toBe('Africa/Johannesburg');
  });

  it('keeps deprecated division routes', () => {
    expect(DEPRECATED_DIVISION_ROUTES.map((r) => r.path)).toEqual([
      '/call-of-duty',
      '/call-of-duty-mobile',
      '/siege-x',
    ]);
  });
});
