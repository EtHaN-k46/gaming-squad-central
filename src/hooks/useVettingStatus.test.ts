import { renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useVettingStatus } from '@/hooks/useVettingStatus';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';

vi.mock('@/contexts/AuthContext', () => ({
  useAuth: vi.fn(),
}));

vi.mock('@/integrations/supabase/client', () => ({
  supabase: {
    from: vi.fn(),
  },
}));

const mockUseAuth = vi.mocked(useAuth);
const mockFrom = vi.mocked(supabase.from);

const authStub = {
  session: null,
  loading: false,
  signUp: vi.fn(),
  signIn: vi.fn(),
  signOut: vi.fn(),
};

function mockProfileQuery(result: Promise<{ data: { vetting_status: string } | null; error: { message: string } | null }>) {
  const maybeSingle = vi.fn().mockReturnValue(result);
  mockFrom.mockReturnValue({
    select: vi.fn().mockReturnValue({
      eq: vi.fn().mockReturnValue({
        maybeSingle,
      }),
    }),
  } as never);
  return maybeSingle;
}

describe('useVettingStatus', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns not vetted when there is no user', async () => {
    mockUseAuth.mockReturnValue({ ...authStub, user: null, loading: false });

    const { result } = renderHook(() => useVettingStatus());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.isVetted).toBe(false);
    expect(result.current.vettingStatus).toBeNull();
    expect(mockFrom).not.toHaveBeenCalled();
  });

  it('sets isVetted when profiles.vetting_status is approved', async () => {
    mockUseAuth.mockReturnValue({
      ...authStub,
      user: { id: 'user-1' } as never,
      loading: false,
    });
    mockProfileQuery(Promise.resolve({ data: { vetting_status: 'approved' }, error: null }));

    const { result } = renderHook(() => useVettingStatus());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.isVetted).toBe(true);
    expect(result.current.vettingStatus).toBe('approved');
  });

  it('treats a fetch error as pending', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    mockUseAuth.mockReturnValue({
      ...authStub,
      user: { id: 'user-1' } as never,
      loading: false,
    });
    mockProfileQuery(Promise.resolve({ data: null, error: { message: 'fail' } }));

    const { result } = renderHook(() => useVettingStatus());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.isVetted).toBe(false);
    expect(result.current.vettingStatus).toBe('pending');
    warn.mockRestore();
  });

  it('does not update state after unmount', async () => {
    mockUseAuth.mockReturnValue({
      ...authStub,
      user: { id: 'user-1' } as never,
      loading: false,
    });

    let resolveQuery: (value: { data: { vetting_status: string }; error: null }) => void = () => undefined;
    mockProfileQuery(
      new Promise((resolve) => {
        resolveQuery = resolve;
      })
    );

    const { unmount } = renderHook(() => useVettingStatus());
    unmount();

    resolveQuery({ data: { vetting_status: 'approved' }, error: null });
    await Promise.resolve();
  });
});
