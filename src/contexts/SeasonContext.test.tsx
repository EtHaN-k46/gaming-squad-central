import { renderHook, act } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { SeasonProvider, useSeason } from '@/contexts/SeasonContext';

const STORAGE_KEY = 'ntg-season';

describe('SeasonContext', () => {
  beforeEach(() => {
    window.localStorage.clear();
    delete document.documentElement.dataset.season;
  });

  it('defaults to autumn and stamps documentElement when no stored preference exists', () => {
    const { result } = renderHook(() => useSeason(), { wrapper: SeasonProvider });

    expect(result.current.season).toBe('autumn');
    expect(document.documentElement.dataset.season).toBe('autumn');
  });

  it('reads a previously stored season on mount', () => {
    window.localStorage.setItem(STORAGE_KEY, 'winter');

    const { result } = renderHook(() => useSeason(), { wrapper: SeasonProvider });

    expect(result.current.season).toBe('winter');
    expect(document.documentElement.dataset.season).toBe('winter');
  });

  it('falls back to autumn for an invalid stored value', () => {
    window.localStorage.setItem(STORAGE_KEY, 'halloween');

    const { result } = renderHook(() => useSeason(), { wrapper: SeasonProvider });

    expect(result.current.season).toBe('autumn');
  });

  it('setSeason updates state, documentElement, and localStorage', () => {
    const { result } = renderHook(() => useSeason(), { wrapper: SeasonProvider });

    act(() => {
      result.current.setSeason('spring');
    });

    expect(result.current.season).toBe('spring');
    expect(document.documentElement.dataset.season).toBe('spring');
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe('spring');
  });

  it('throws when useSeason is called outside a SeasonProvider', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => renderHook(() => useSeason())).toThrow(
      'useSeason must be used within a SeasonProvider'
    );
    consoleError.mockRestore();
  });
});
