import type { ChapterConfig, CameraState, WorldState } from './chapters';

export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function damp(current: number, target: number, lambda: number, dt: number): number {
  return current + (target - current) * (1 - Math.exp(-lambda * dt));
}

function chapterScrollSpan(chapter: ChapterConfig, viewportHeight: number): number {
  return chapter.scrollWeight * viewportHeight;
}

export function progressFromScroll(
  scrollY: number,
  chapters: ChapterConfig[],
  containerTop: number
): number {
  const vh = window.innerHeight;
  const totalWeight = chapters.reduce((sum, c) => sum + c.scrollWeight, 0);
  const totalScrollable = totalWeight * vh - vh;
  if (totalScrollable <= 0) return 0;

  const adjustedScroll = scrollY - containerTop;
  return Math.max(0, Math.min(1, adjustedScroll / totalScrollable));
}

export function segmentState(
  progress: number,
  chapters: ChapterConfig[]
): {
  index: number;
  t: number;
  a: ChapterConfig;
  b: ChapterConfig;
} {
  const totalWeight = chapters.reduce((sum, c) => sum + c.scrollWeight, 0);
  let accumulated = 0;
  const target = progress * totalWeight;

  for (let i = 0; i < chapters.length; i++) {
    const weight = chapters[i].scrollWeight;
    if (target <= accumulated + weight || i === chapters.length - 1) {
      const localT = weight > 0 ? (target - accumulated) / weight : 0;
      const clampedT = Math.max(0, Math.min(1, localT));
      const bIndex = Math.min(i + 1, chapters.length - 1);
      return {
        index: i,
        t: clampedT,
        a: chapters[i],
        b: chapters[bIndex],
      };
    }
    accumulated += weight;
  }

  const last = chapters[chapters.length - 1];
  return { index: chapters.length - 1, t: 0, a: last, b: last };
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpTuple(
  a: [number, number, number],
  b: [number, number, number],
  t: number
): [number, number, number] {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
}

export function resolveCamera(
  chapter: ChapterConfig,
  isMobile: boolean
): CameraState {
  if (!isMobile || !chapter.mobileCamera) return chapter.camera;
  return {
    position: chapter.mobileCamera.position ?? chapter.camera.position,
    target: chapter.mobileCamera.target ?? chapter.camera.target,
    fov: chapter.mobileCamera.fov ?? chapter.camera.fov,
  };
}

export function interpolateCamera(
  a: ChapterConfig,
  b: ChapterConfig,
  t: number,
  isMobile: boolean
): CameraState {
  const camA = resolveCamera(a, isMobile);
  const camB = resolveCamera(b, isMobile);
  return {
    position: lerpTuple(camA.position, camB.position, t),
    target: lerpTuple(camA.target, camB.target, t),
    fov: lerp(camA.fov, camB.fov, t),
  };
}

export function interpolateWorld(a: WorldState, b: WorldState, t: number): WorldState {
  return {
    valLight: lerp(a.valLight, b.valLight, t),
    apexLight: lerp(a.apexLight, b.apexLight, t),
    fogDensity: lerp(a.fogDensity, b.fogDensity, t),
    gridIntensity: lerp(a.gridIntensity, b.gridIntensity, t),
    particleRate: lerp(a.particleRate, b.particleRate, t),
  };
}
