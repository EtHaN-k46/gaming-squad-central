import { useRef, type ReactNode } from 'react';
import ScrollWorldCanvas from './scrollWorld/ScrollWorldCanvas';
import { getChaptersForRoute } from './scrollWorld/chapters';
import { prefersReducedMotion } from './scrollWorld/conductor';

interface ScrollWorldLayoutProps {
  route: 'home' | 'about';
  children: ReactNode;
}

const ScrollWorldLayout = ({ route, children }: ScrollWorldLayoutProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const chapters = getChaptersForRoute(route);
  const reduced = prefersReducedMotion();

  return (
    <div ref={containerRef} className="relative bg-zinc-950">
      {reduced ? (
        <div
          className="fixed inset-0 pointer-events-none"
          style={{
            zIndex: 0,
            background:
              'radial-gradient(ellipse 80% 50% at 50% 20%, hsl(0 72% 51% / 0.12), transparent 55%), #09090b',
          }}
          aria-hidden="true"
        />
      ) : (
        <ScrollWorldCanvas chapters={chapters} containerRef={containerRef} />
      )}
      <div className="relative" style={{ zIndex: 10 }}>{children}</div>
    </div>
  );
};

export default ScrollWorldLayout;
