import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import HeroCanvas from '@/components/marketing/HeroCanvas';

vi.mock('@/components/marketing/HeroCanvasScene', () => ({
  default: () => <canvas data-testid="hero-scene" />,
}));

function stubMatchMedia(matches: boolean) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: (query: string) => ({
      matches,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => {},
    }),
  });
}

describe('HeroCanvas', () => {
  afterEach(() => {
    stubMatchMedia(false);
  });

  it('renders a static poster when reduced motion is preferred', () => {
    stubMatchMedia(true);
    const { container } = render(<HeroCanvas />);

    expect(screen.queryByTestId('hero-scene')).not.toBeInTheDocument();
    const poster = container.querySelector('[aria-hidden="true"]');
    expect(poster).toBeTruthy();
    expect(poster?.className).toContain('absolute');
    expect(poster?.className).toContain('inset-0');
  });

  it('lazy-loads the WebGL scene when motion is allowed', async () => {
    stubMatchMedia(false);
    render(<HeroCanvas />);

    expect(await screen.findByTestId('hero-scene')).toBeInTheDocument();
  });
});
