import { useEffect, useRef, type RefObject } from 'react';
import * as THREE from 'three';
import type { ChapterConfig } from './chapters';
import {
  damp,
  interpolateCamera,
  interpolateWorld,
  prefersReducedMotion,
  progressFromScroll,
  segmentState,
} from './conductor';
import { buildWorld, applyWorldState } from './world/buildWorld';

interface ScrollWorldCanvasProps {
  chapters: ChapterConfig[];
  containerRef: RefObject<HTMLElement | null>;
}

const ScrollWorldCanvas = ({ chapters, containerRef }: ScrollWorldCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rigRef = useRef({ target: 0, smooth: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || prefersReducedMotion()) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });

    const isMobile = window.innerWidth < 768;
    const maxDpr = isMobile ? 1.5 : 2;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, maxDpr));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
    const worldHandles = buildWorld(scene);

    let rafId = 0;
    let lastTime = performance.now();
    let running = true;

    const updateTarget = () => {
      const top = container.getBoundingClientRect().top + window.scrollY;
      rigRef.current.target = progressFromScroll(window.scrollY, chapters, top);
    };

    const onScroll = () => updateTarget();
    const onResize = () => {
      const mobile = window.innerWidth < 768;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.5 : 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
    };

    const onVisibility = () => {
      running = document.visibilityState !== 'hidden';
      if (running) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibility);
    updateTarget();

    const tick = (now: number) => {
      if (!running) return;
      const dt = Math.min((now - lastTime) / 1000, 1 / 30);
      lastTime = now;

      const rig = rigRef.current;
      rig.smooth = damp(rig.smooth, rig.target, 5.2, dt);

      const mobile = window.innerWidth < 768;
      const { a, b, t } = segmentState(rig.smooth, chapters);
      const cam = interpolateCamera(a, b, t, mobile);
      const worldState = interpolateWorld(a.world, b.world, t);

      camera.position.set(...cam.position);
      camera.fov = cam.fov;
      camera.updateProjectionMatrix();
      camera.lookAt(new THREE.Vector3(...cam.target));

      applyWorldState(worldHandles, worldState);

      const particlePositions = worldHandles.particles.geometry.attributes.position;
      if (particlePositions) {
        worldHandles.particles.rotation.y += dt * 0.02 * worldState.particleRate;
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      worldHandles.dispose();
      renderer.dispose();
    };
  }, [chapters, containerRef]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    />
  );
};

export default ScrollWorldCanvas;
