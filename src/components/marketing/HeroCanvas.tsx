import { lazy, Suspense, useSyncExternalStore } from 'react';

const HeroCanvasScene = lazy(() => import('./HeroCanvasScene'));

function subscribeReducedMotion(onStoreChange: () => void) {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', onStoreChange);
  return () => mq.removeEventListener('change', onStoreChange);
}

function getReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getServerReducedMotion() {
  return false;
}

const HeroCanvas = () => {
  const reduced = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getServerReducedMotion
  );

  if (reduced) {
    return (
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% 20%, color-mix(in srgb, var(--brand-bedrock) 70%, transparent), transparent 55%), var(--brand-soil)',
        }}
        aria-hidden="true"
      />
    );
  }

  return (
    <Suspense
      fallback={
        <div
          className="absolute inset-0 pointer-events-none bg-brand-soil"
          aria-hidden="true"
        />
      }
    >
      <HeroCanvasScene />
    </Suspense>
  );
};

export default HeroCanvas;
