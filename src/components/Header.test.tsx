import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import Header from '@/components/Header';
import { useAuth } from '@/contexts/AuthContext';
import { useVettingStatus } from '@/hooks/useVettingStatus';
import { MVP_DIVISIONS } from '@/lib/divisions';

vi.mock('@/contexts/AuthContext', () => ({
  useAuth: vi.fn(),
}));

vi.mock('@/hooks/useVettingStatus', () => ({
  useVettingStatus: vi.fn(),
}));

vi.mock('@/hooks/use-toast', () => ({
  useToast: () => ({ toast: vi.fn() }),
}));

const mockUseAuth = vi.mocked(useAuth);
const mockUseVettingStatus = vi.mocked(useVettingStatus);

const authStub = {
  session: null,
  loading: false,
  signUp: vi.fn(),
  signIn: vi.fn(),
  signOut: vi.fn(),
};

function renderHeader() {
  return render(
    <MemoryRouter>
      <Header />
    </MemoryRouter>
  );
}

describe('Header', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('hides ops links when the visitor is not vetted', () => {
    mockUseAuth.mockReturnValue({ ...authStub, user: { id: 'user-1' } as never });
    mockUseVettingStatus.mockReturnValue({
      vettingStatus: 'pending',
      isVetted: false,
      loading: false,
    });

    renderHeader();

    expect(screen.queryByRole('link', { name: 'Dashboard' })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Calendar' })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Attendance' })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Players' })).not.toBeInTheDocument();
  });

  it('shows ops links when the user is vetted', () => {
    mockUseAuth.mockReturnValue({ ...authStub, user: { id: 'user-1' } as never });
    mockUseVettingStatus.mockReturnValue({
      vettingStatus: 'approved',
      isVetted: true,
      loading: false,
    });

    renderHeader();

    expect(screen.getByRole('link', { name: 'Dashboard' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Calendar' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Attendance' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Players' })).toBeInTheDocument();
  });

  it('lists only MVP divisions in the Games menu', () => {
    mockUseAuth.mockReturnValue({ ...authStub, user: null });
    mockUseVettingStatus.mockReturnValue({
      vettingStatus: null,
      isVetted: false,
      loading: false,
    });

    renderHeader();
    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }));

    for (const division of MVP_DIVISIONS) {
      expect(screen.getByRole('link', { name: division.name })).toBeInTheDocument();
    }

    expect(screen.queryByRole('link', { name: 'Siege X' })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Call of Duty' })).not.toBeInTheDocument();
  });
});
