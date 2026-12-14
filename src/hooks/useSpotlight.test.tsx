import { render, cleanup } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useSpotlight } from '@/hooks/useSpotlight';

function TestCard() {
  const ref = useSpotlight<HTMLDivElement>();
  return <div ref={ref} data-testid="card" />;
}

function mockMatchMedia(overrides: Record<string, boolean>) {
  vi.spyOn(window, 'matchMedia').mockImplementation(
    (query: string) =>
      ({
        matches: overrides[query] ?? false,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
      }) as unknown as MediaQueryList
  );
}

function moveTo(el: HTMLElement, clientX: number, clientY: number) {
  el.dispatchEvent(new MouseEvent('pointermove', { clientX, clientY, bubbles: true }));
}

describe('useSpotlight', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('does not track pointer when the device lacks a fine hover pointer', () => {
    mockMatchMedia({ '(hover: hover) and (pointer: fine)': false });
    const { getByTestId } = render(<TestCard />);
    const card = getByTestId('card');

    moveTo(card, 10, 10);

    expect(card.style.getPropertyValue('--spot-x')).toBe('');
  });

  it('does not track pointer under prefers-reduced-motion', () => {
    mockMatchMedia({
      '(hover: hover) and (pointer: fine)': true,
      '(prefers-reduced-motion: reduce)': true,
    });
    const { getByTestId } = render(<TestCard />);
    const card = getByTestId('card');

    moveTo(card, 10, 10);

    expect(card.style.getPropertyValue('--spot-x')).toBe('');
  });

  it('updates --spot-x/--spot-y CSS vars on pointer move for fine-pointer devices', async () => {
    mockMatchMedia({ '(hover: hover) and (pointer: fine)': true });
    const { getByTestId } = render(<TestCard />);
    const card = getByTestId('card');
    vi.spyOn(card, 'getBoundingClientRect').mockReturnValue({
      left: 0,
      top: 0,
      right: 100,
      bottom: 100,
      width: 100,
      height: 100,
      x: 0,
      y: 0,
      toJSON: () => {},
    });

    moveTo(card, 25, 40);
    await new Promise((resolve) => requestAnimationFrame(resolve));

    expect(card.style.getPropertyValue('--spot-x')).toBe('25px');
    expect(card.style.getPropertyValue('--spot-y')).toBe('40px');
  });

  it('removes the pointermove listener on unmount without throwing', () => {
    mockMatchMedia({ '(hover: hover) and (pointer: fine)': true });
    const { getByTestId, unmount } = render(<TestCard />);
    const card = getByTestId('card');

    expect(() => {
      unmount();
      moveTo(card, 5, 5);
    }).not.toThrow();
  });
});
