import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { HeroMaterialMode } from '../context/OpticalContext';

interface HeroMonolith3DProps {
  mode: HeroMaterialMode;
  refractionStrength: number;
}

/**
 * Interactive 3D optical glass sculpture built with Three.js MeshPhysicalMaterial.
 * Uses a tiny procedural PMREM studio environment (zero external HDR download),
 * DPR clamped to 1.5, drag-to-orbit + gentle pointer tilt, and automatic
 * offscreen/hidden-tab loop pausing.
 */
export default function HeroMonolith3D({ mode, refractionStrength }: HeroMonolith3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<HeroMaterialMode>(mode);
  const strengthRef = useRef<number>(refractionStrength);

  modeRef.current = mode;
  strengthRef.current = refractionStrength;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return; // Graceful fallback to WebP hero monolith plate beneath
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 16 / 8.2, 0.1, 40);
    camera.position.set(0, 0.1, 6.4);

    // Procedural Studio Softbox Environment (0 KB network overhead)
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x181c24);

    const addPanel = (color: number, pos: [number, number, number], size: [number, number, number]) => {
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(size[0], size[1], size[2]),
        new THREE.MeshBasicMaterial({ color })
      );
      mesh.position.set(pos[0], pos[1], pos[2]);
      envScene.add(mesh);
    };
    addPanel(0xffffff, [0, 5, 2], [12, 0.3, 6]);
    addPanel(0xbae6fd, [-6, 1, 1], [0.3, 8, 8]);
    addPanel(0xfde6d8, [6, 0.5, 2], [0.3, 8, 8]);
    addPanel(0x7dd3fc, [0, -5, -2], [10, 0.3, 6]);
    addPanel(0xe06a4f, [3.5, -2.5, -5], [5, 3, 0.3]);

    const envRT = pmrem.fromScene(envScene, 0.04);
    scene.environment = envRT.texture;
    pmrem.dispose();

    // Lighting rig
    const ambient = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfffaf2, 2.2);
    keyLight.position.set(4.5, 5.5, 4.5);
    scene.add(keyLight);

    const rimCyan = new THREE.PointLight(0x7dd3fc, 22, 18);
    rimCyan.position.set(-4.2, 1.8, 2.8);
    scene.add(rimCyan);

    const rimWarm = new THREE.PointLight(0xc84b31, 16, 18);
    rimWarm.position.set(4.0, -1.4, 2.5);
    scene.add(rimWarm);

    // Master glass sculpture group
    const group = new THREE.Group();
    scene.add(group);

    // Primary optical glass material
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0.06,
      roughness: 0.06,
      transmission: 0.92,
      thickness: 1.5,
      ior: 1.48,
      reflectivity: 0.95,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      iridescence: 0.38,
      iridescenceIOR: 1.32,
      attenuationColor: new THREE.Color(0xbae6fd),
      attenuationDistance: 2.8,
      transparent: true,
      opacity: 0.96,
    });

    // Core inner precision prism
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f1218,
      metalness: 0.85,
      roughness: 0.14,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      emissive: new THREE.Color(0x132836),
      emissiveIntensity: 0.35,
    });

    // Outer crystalline torus knot sculpture (smooth refractive ribs)
    const torusGeo = new THREE.TorusKnotGeometry(1.12, 0.31, 144, 24, 2, 3);
    const torusMesh = new THREE.Mesh(torusGeo, glassMat);
    group.add(torusMesh);

    // Suspended inner faceted octahedron core
    const coreGeo = new THREE.OctahedronGeometry(0.58, 0);
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    // Three floating optical glass satellite prisms
    const satGeo = new THREE.OctahedronGeometry(0.22, 0);
    const satMat = glassMat.clone();
    satMat.thickness = 0.8;
    const satellites: THREE.Mesh[] = [];
    const satConfigs = [
      { radius: 2.35, y: 0.65, speed: 0.52, phase: 0.0 },
      { radius: 2.15, y: -0.58, speed: -0.41, phase: 2.1 },
      { radius: 2.55, y: 0.12, speed: 0.34, phase: 4.2 },
    ];
    satConfigs.forEach((cfg) => {
      const m = new THREE.Mesh(satGeo, satMat);
      m.position.set(Math.cos(cfg.phase) * cfg.radius, cfg.y, Math.sin(cfg.phase) * 0.9);
      satellites.push(m);
      group.add(m);
    });

    // Thin metallic orbital hairline ring
    const ringGeo = new THREE.TorusGeometry(2.05, 0.008, 12, 120);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.9,
      roughness: 0.18,
      transparent: true,
      opacity: 0.45,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI * 0.38;
    ringMesh.rotation.y = Math.PI * 0.12;
    group.add(ringMesh);

    // Pointer & drag interaction state
    let pointerX = 0;
    let pointerY = 0;
    let dragActive = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragRotY = 0.35;
    let dragRotX = -0.14;
    let velX = 0;
    let velY = 0;
    let isVisible = true;
    let rafId: number | null = null;
    const clock = new THREE.Clock();

    function applyMaterialPreset(currentMode: HeroMaterialMode, strength: number) {
      const s = Math.max(0.25, strength / 100);
      if (currentMode === 'daylight') {
        glassMat.color.setHex(0xffffff);
        glassMat.attenuationColor.setHex(0xd8eef9);
        glassMat.metalness = 0.05;
        glassMat.roughness = 0.06;
        glassMat.iridescence = 0.32 * s;
        glassMat.thickness = 1.4 * s;
        coreMat.color.setHex(0x1f2124);
        coreMat.emissive.setHex(0x2a140e);
        coreMat.emissiveIntensity = 0.25;
        ringMat.color.setHex(0x181818);
        ringMat.opacity = 0.32;
        rimCyan.intensity = 18 * s;
        rimWarm.intensity = 14 * s;
        renderer.toneMappingExposure = 1.12;
      } else if (currentMode === 'prism') {
        glassMat.color.setHex(0xf4fbff);
        glassMat.attenuationColor.setHex(0x7dd3fc);
        glassMat.metalness = 0.04;
        glassMat.roughness = 0.03;
        glassMat.iridescence = 1.0 * s;
        glassMat.thickness = 2.1 * s;
        coreMat.color.setHex(0x7dd3fc);
        coreMat.emissive.setHex(0xc84b31);
        coreMat.emissiveIntensity = 0.45;
        ringMat.color.setHex(0x7dd3fc);
        ringMat.opacity = 0.55;
        rimCyan.intensity = 30 * s;
        rimWarm.intensity = 22 * s;
        renderer.toneMappingExposure = 1.24;
      } else {
        glassMat.color.setHex(0x1c222d);
        glassMat.attenuationColor.setHex(0x7dd3fc);
        glassMat.metalness = 0.28;
        glassMat.roughness = 0.08;
        glassMat.iridescence = 0.65 * s;
        glassMat.thickness = 1.8 * s;
        coreMat.color.setHex(0xe2f3ff);
        coreMat.emissive.setHex(0x38bdf8);
        coreMat.emissiveIntensity = 0.55;
        ringMat.color.setHex(0xbae6fd);
        ringMat.opacity = 0.48;
        rimCyan.intensity = 36 * s;
        rimWarm.intensity = 26 * s;
        renderer.toneMappingExposure = 1.3;
      }
      satMat.color.copy(glassMat.color);
      satMat.iridescence = glassMat.iridescence;
      satMat.roughness = glassMat.roughness;
      satMat.metalness = glassMat.metalness;
    }

    function resize() {
      if (!container) return;
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
    }

    function renderLoop() {
      if (!isVisible || document.hidden) {
        rafId = null;
        return;
      }

      const t = prefersReduced ? 0 : clock.getElapsedTime();
      applyMaterialPreset(modeRef.current, strengthRef.current);

      if (!dragActive) {
        velX *= 0.94;
        velY *= 0.94;
        dragRotY += velX;
        dragRotX += velY;
      }

      const targetY = dragRotY + pointerX * 0.28 + t * 0.14;
      const targetX = dragRotX + pointerY * 0.16 + Math.sin(t * 0.45) * 0.08;

      group.rotation.y += (targetY - group.rotation.y) * 0.075;
      group.rotation.x += (targetX - group.rotation.x) * 0.075;
      group.position.y = Math.sin(t * 0.72) * 0.09;

      coreMesh.rotation.y = -t * 0.45;
      coreMesh.rotation.x = t * 0.3;
      ringMesh.rotation.z = t * 0.12;

      satellites.forEach((sat, idx) => {
        const cfg = satConfigs[idx];
        const a = t * cfg.speed + cfg.phase;
        sat.position.set(
          Math.cos(a) * cfg.radius,
          cfg.y + Math.sin(t * 0.9 + idx) * 0.16,
          Math.sin(a) * 1.15
        );
        sat.rotation.x = t * 0.5 + idx;
        sat.rotation.y = t * 0.65;
      });

      renderer.render(scene, camera);

      if (!prefersReduced) {
        rafId = requestAnimationFrame(renderLoop);
      } else {
        rafId = null;
      }
    }

    const startLoop = () => {
      if (!rafId && isVisible && !document.hidden) {
        rafId = requestAnimationFrame(renderLoop);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;

      if (dragActive) {
        const dx = (e.clientX - dragStartX) * 0.0065;
        const dy = (e.clientY - dragStartY) * 0.0045;
        dragRotY += dx;
        dragRotX = Math.max(-0.8, Math.min(0.8, dragRotX + dy));
        velX = dx * 0.55;
        velY = dy * 0.55;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      dragActive = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      container.setPointerCapture?.(e.pointerId);
    };

    const onPointerUp = () => {
      dragActive = false;
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
    };

    const obs = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
        if (isVisible) startLoop();
      },
      { threshold: 0.04 }
    );
    obs.observe(container);

    const onVis = () => {
      if (!document.hidden && isVisible) startLoop();
    };

    resize();
    renderLoop();
    window.addEventListener('resize', resize, { passive: true });
    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    document.addEventListener('visibilitychange', onVis);
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      obs.disconnect();
      window.removeEventListener('resize', resize);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('visibilitychange', onVis);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      torusGeo.dispose();
      coreGeo.dispose();
      satGeo.dispose();
      ringGeo.dispose();
      glassMat.dispose();
      coreMat.dispose();
      satMat.dispose();
      ringMat.dispose();
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="hero-three-canvas"
      aria-label="Interactive 3D optical glass sculpture — drag to rotate"
      role="img"
    />
  );
}
