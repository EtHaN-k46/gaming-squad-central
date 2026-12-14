import { describe, it, expect } from 'vitest';
import { BRAND } from '@/lib/brand';

describe('BRAND (Nitara V1.0 autumn)', () => {
  it('uses exact autumn strata and heat hexes', () => {
    expect(BRAND.colors.soil).toBe('#09090B');
    expect(BRAND.colors.bedrock).toBe('#141416');
    expect(BRAND.colors.stratum).toBe('#1E1E22');
    expect(BRAND.colors.ember).toBe('#DC2626');
    expect(BRAND.colors.clay).toBe('#F97316');
    expect(BRAND.colors.taproot).toBe('#7F1D1D');
    expect(BRAND.colors.ash).toBe('#FAFAFA');
    expect(BRAND.colors.loam).toBe('#A1A1AA');
    expect(BRAND.colors.dust).toBe('#52525B');
    expect(BRAND.colors.line).toBe('#27272A');
  });

  it('uses Archivo, Inter, and IBM Plex Mono', () => {
    expect(BRAND.fonts.display).toBe('Archivo');
    expect(BRAND.fonts.body).toBe('Inter');
    expect(BRAND.fonts.mono).toBe('IBM Plex Mono');
  });

  it('uses NTA designation codes', () => {
    expect(BRAND.divisions.valorant).toBe('NTA—VAL');
    expect(BRAND.divisions.apex).toBe('NTA—APX');
  });

  it('uses brand-guide CTA copy', () => {
    expect(BRAND.voice.primaryCta).toBe('JOIN THE ROOTS');
    expect(BRAND.voice.secondaryCta).toBe('VIEW BRANCHES');
    expect(BRAND.voice.checkInChip).toBe('CHECK-IN OPEN · T−5');
    expect(BRAND.voice.vettedChip).toBe('ROOTED · VETTED MEMBER');
  });
});
