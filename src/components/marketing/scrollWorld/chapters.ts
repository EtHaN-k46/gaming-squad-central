export type HomeChapterId =
  | 'arrival'
  | 'divisions'
  | 'ops'
  | 'preview'
  | 'community';

export type AboutChapterId = 'mission' | 'structure' | 'leadership' | 'join';

export type ChapterId = HomeChapterId | AboutChapterId;

export interface WorldState {
  valLight: number;
  apexLight: number;
  fogDensity: number;
  gridIntensity: number;
  particleRate: number;
}

export interface CameraState {
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
}

export interface ChapterConfig {
  id: ChapterId;
  scrollWeight: number;
  camera: CameraState;
  mobileCamera?: Partial<CameraState>;
  world: WorldState;
  layout: 'split' | 'bento' | 'strip' | 'center' | 'cards' | 'stack';
}

const defaultWorld: WorldState = {
  valLight: 0.2,
  apexLight: 0.1,
  fogDensity: 0.035,
  gridIntensity: 0.4,
  particleRate: 0.3,
};

export const HOME_CHAPTERS: ChapterConfig[] = [
  {
    id: 'arrival',
    scrollWeight: 1.4,
    layout: 'split',
    camera: {
      position: [0, 4.5, 14],
      target: [0, 1.5, 0],
      fov: 42,
    },
    mobileCamera: { position: [0, 5.5, 18], fov: 48 },
    world: { ...defaultWorld, valLight: 0.35, particleRate: 0.45 },
  },
  {
    id: 'divisions',
    scrollWeight: 1.2,
    layout: 'bento',
    camera: {
      position: [-3.5, 3.2, 10],
      target: [-1, 1.2, 0],
      fov: 40,
    },
    mobileCamera: { position: [0, 4, 14], fov: 46 },
    world: { ...defaultWorld, valLight: 0.85, apexLight: 0.15, fogDensity: 0.04 },
  },
  {
    id: 'ops',
    scrollWeight: 1.0,
    layout: 'strip',
    camera: {
      position: [2, 3.8, 9],
      target: [0, 0.8, -2],
      fov: 38,
    },
    world: {
      valLight: 0.25,
      apexLight: 0.25,
      fogDensity: 0.03,
      gridIntensity: 0.9,
      particleRate: 0.2,
    },
  },
  {
    id: 'preview',
    scrollWeight: 0.9,
    layout: 'center',
    camera: {
      position: [0, 2.8, 7],
      target: [0, 1, -4],
      fov: 36,
    },
    world: {
      valLight: 0.3,
      apexLight: 0.2,
      fogDensity: 0.028,
      gridIntensity: 0.7,
      particleRate: 0.35,
    },
  },
  {
    id: 'community',
    scrollWeight: 0.8,
    layout: 'center',
    camera: {
      position: [0, 6, 16],
      target: [0, 0, 0],
      fov: 44,
    },
    world: {
      valLight: 0.4,
      apexLight: 0.35,
      fogDensity: 0.045,
      gridIntensity: 0.35,
      particleRate: 0.15,
    },
  },
];

export const ABOUT_CHAPTERS: ChapterConfig[] = [
  {
    id: 'mission',
    scrollWeight: 1.2,
    layout: 'stack',
    camera: {
      position: [0, 3.5, 8],
      target: [0, 2, 0],
      fov: 38,
    },
    world: { ...defaultWorld, valLight: 0.3, fogDensity: 0.032 },
  },
  {
    id: 'structure',
    scrollWeight: 1.0,
    layout: 'cards',
    camera: {
      position: [-2.5, 3, 9],
      target: [0, 1, 0],
      fov: 40,
    },
    world: { ...defaultWorld, valLight: 0.7, apexLight: 0.65, fogDensity: 0.038 },
  },
  {
    id: 'leadership',
    scrollWeight: 1.3,
    layout: 'cards',
    camera: {
      position: [2.5, 2.8, 7.5],
      target: [0, 1.2, 0],
      fov: 37,
    },
    world: {
      valLight: 0.5,
      apexLight: 0.5,
      fogDensity: 0.03,
      gridIntensity: 0.25,
      particleRate: 0.2,
    },
  },
  {
    id: 'join',
    scrollWeight: 0.8,
    layout: 'center',
    camera: {
      position: [0, 5, 15],
      target: [0, 0.5, 0],
      fov: 43,
    },
    world: {
      valLight: 0.45,
      apexLight: 0.3,
      fogDensity: 0.042,
      gridIntensity: 0.3,
      particleRate: 0.25,
    },
  },
];

export function getChaptersForRoute(route: 'home' | 'about'): ChapterConfig[] {
  return route === 'home' ? HOME_CHAPTERS : ABOUT_CHAPTERS;
}
