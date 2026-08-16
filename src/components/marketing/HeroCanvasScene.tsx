import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { applyWorldState, buildWorld, HERO_WORLD_STATE } from './scrollWorld/world/buildWorld';

const STATIC_CAMERA = {
  position: [0, 4.5, 14] as [number, number, number],
  target: [0, 1.5, 0] as [number, number, number],
  fov: 42,
};

const HeroCanvasScene = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });

    const isMobile = window.innerWidth < 768;
    const maxDpr = isMobile ? 1.5 : 2;

    const setSize = () => {
      const { width, height } = container.getBoundingClientRect();
      const mobile = window.innerWidth < 768;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.5 : 2));
      renderer.setSize(Math.max(width, 1), Math.max(height, 1));
      camera.aspect = Math.max(width, 1) / Math.max(height, 1);
      camera.updateProjectionMatrix();
    };

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      STATIC_CAMERA.fov,
      1,
      0.1,
      100
    );
    const worldHandles = buildWorld(scene);
    applyWorldState(worldHandles, HERO_WORLD_STATE);

    camera.position.set(...STATIC_CAMERA.position);
    camera.lookAt(new THREE.Vector3(...STATIC_CAMERA.target));

    setSize();

    let rafId = 0;
    let lastTime = performance.now();
    let intersecting = true;
    let running = document.visibilityState !== 'hidden';
    let drift = 0;

    const syncRunning = () => {
      const shouldRun = document.visibilityState !== 'hidden' && intersecting;
      if (shouldRun && !running) {
        running = true;
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      } else if (!shouldRun) {
        running = false;
      }
    };

    const onResize = () => setSize();

    const onVisibility = () => {
      syncRunning();
    };

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        intersecting = entry.isIntersecting;
        syncRunning();
      },
      { threshold: 0 }
    );

    intersectionObserver.observe(container);

    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibility);

    const tick = (now: number) => {
      if (!running) return;
      const dt = Math.min((now - lastTime) / 1000, 1 / 30);
      lastTime = now;

      drift += dt * 0.08;
      const orbitRadius = 0.35;
      camera.position.x = STATIC_CAMERA.position[0] + Math.sin(drift) * orbitRadius;
      camera.position.z = STATIC_CAMERA.position[2] + Math.cos(drift) * orbitRadius * 0.5;
      camera.lookAt(new THREE.Vector3(...STATIC_CAMERA.target));

      worldHandles.particles.rotation.y += dt * 0.015;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      running = false;
      cancelAnimationFrame(rafId);
      intersectionObserver.disconnect();
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      worldHandles.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <canvas ref={canvasRef} className="w-full h-full pointer-events-none" />
    </div>
  );
};

export default HeroCanvasScene;
