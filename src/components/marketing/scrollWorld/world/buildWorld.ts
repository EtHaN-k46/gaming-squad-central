import * as THREE from 'three';
import { WORLD_PARAMS } from './params';

export interface WorldState {
  valLight: number;
  apexLight: number;
  fogDensity: number;
  gridIntensity: number;
  particleRate: number;
}

export const HERO_WORLD_STATE: WorldState = {
  valLight: 0.35,
  apexLight: 0.1,
  fogDensity: 0.035,
  gridIntensity: 0.4,
  particleRate: 0.45,
};

export interface WorldHandles {
  valLight: THREE.PointLight;
  apexLight: THREE.PointLight;
  gridMaterial: THREE.LineBasicMaterial;
  particles: THREE.Points;
  fog: THREE.Fog;
  dispose: () => void;
}

export function buildWorld(scene: THREE.Scene): WorldHandles {
  scene.background = new THREE.Color(0x09090b);

  const fog = new THREE.Fog(WORLD_PARAMS.fogColor, 8, 28);
  scene.fog = fog;

  const ambient = new THREE.AmbientLight(0xffffff, WORLD_PARAMS.ambientIntensity);
  scene.add(ambient);

  const valLight = new THREE.PointLight(WORLD_PARAMS.valColor, 0, 30);
  valLight.position.set(-6, 4, 2);
  scene.add(valLight);

  const apexLight = new THREE.PointLight(WORLD_PARAMS.apexColor, 0, 30);
  apexLight.position.set(6, 3.5, 2);
  scene.add(apexLight);

  const gridGeo = new THREE.GridHelper(
    WORLD_PARAMS.gridSize,
    WORLD_PARAMS.gridDivisions,
    0x3f3f46,
    0x27272a
  );
  gridGeo.position.y = WORLD_PARAMS.floorY;
  const gridMaterial = gridGeo.material as THREE.LineBasicMaterial;
  gridMaterial.transparent = true;
  gridMaterial.opacity = 0.4;
  scene.add(gridGeo);

  const latticeGeo = new THREE.BufferGeometry();
  const latticePoints: number[] = [];
  for (let i = -8; i <= 8; i += 2) {
    latticePoints.push(i, 0.2, -8, i, 0.2, 8);
    latticePoints.push(-8, 0.2, i, 8, 0.2, i);
  }
  latticeGeo.setAttribute('position', new THREE.Float32BufferAttribute(latticePoints, 3));
  const latticeMat = new THREE.LineBasicMaterial({
    color: 0x52525b,
    transparent: true,
    opacity: 0.15,
  });
  const lattice = new THREE.LineSegments(latticeGeo, latticeMat);
  scene.add(lattice);

  const particlePositions = new Float32Array(WORLD_PARAMS.particleCount * 3);
  for (let i = 0; i < WORLD_PARAMS.particleCount; i++) {
    const i3 = i * 3;
    particlePositions[i3] = (Math.random() - 0.5) * 20;
    particlePositions[i3 + 1] = Math.random() * 8 + 0.5;
    particlePositions[i3 + 2] = (Math.random() - 0.5) * 20;
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
  const particleMat = new THREE.PointsMaterial({
    color: 0xfafafa,
    size: 0.06,
    transparent: true,
    opacity: 0.35,
    depthWrite: false,
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  const ringGeo = new THREE.RingGeometry(3.5, 3.7, 48);
  const ringMat = new THREE.MeshBasicMaterial({
    color: WORLD_PARAMS.valColor,
    transparent: true,
    opacity: 0.12,
    side: THREE.DoubleSide,
  });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = WORLD_PARAMS.floorY + 0.02;
  scene.add(ring);

  const dispose = () => {
    gridGeo.dispose();
    gridMaterial.dispose();
    latticeGeo.dispose();
    latticeMat.dispose();
    particleGeo.dispose();
    particleMat.dispose();
    ringGeo.dispose();
    ringMat.dispose();
  };

  return { valLight, apexLight, gridMaterial, particles, fog, dispose };
}

export function applyWorldState(handles: WorldHandles, state: WorldState): void {
  handles.valLight.intensity = state.valLight * 2.2;
  handles.apexLight.intensity = state.apexLight * 2.2;
  handles.fog.near = 6 + state.fogDensity * 40;
  handles.fog.far = 22 + state.fogDensity * 30;
  handles.gridMaterial.opacity = 0.15 + state.gridIntensity * 0.55;
  const particleMat = handles.particles.material as THREE.PointsMaterial;
  particleMat.opacity = 0.1 + state.particleRate * 0.45;
}
