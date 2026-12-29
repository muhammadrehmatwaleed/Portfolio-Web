import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Hardware-accelerated 3D WebGL scene with a continuous scroll-scrubbed
 * Catmull-Rom camera flight path inspired by lets-scroll, plus mouse parallax
 * and floating 3D geometric waypoints for each portfolio section.
 */
export default function ThreeBackground() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'default' });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050505, 0.022);

    const camera = new THREE.PerspectiveCamera(
      58,
      window.innerWidth / window.innerHeight,
      0.1,
      140
    );

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Master group for mouse parallax
    const parallaxGroup = new THREE.Group();
    scene.add(parallaxGroup);

    // 1. Continuous 3D Camera Flight Path (7 waypoints across Z-depth)
    const flightCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.4, 24),
      new THREE.Vector3(2.8, 1.2, 12),
      new THREE.Vector3(-2.6, -0.4, 0),
      new THREE.Vector3(2.2, 0.8, -12),
      new THREE.Vector3(-2.0, -0.8, -24),
      new THREE.Vector3(1.8, 0.5, -36),
      new THREE.Vector3(0, 0.0, -48),
    ]);

    const lookAtCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 10),
      new THREE.Vector3(1.5, 0.5, -2),
      new THREE.Vector3(-1.2, -0.2, -14),
      new THREE.Vector3(1.0, 0.4, -26),
      new THREE.Vector3(-1.0, -0.4, -38),
      new THREE.Vector3(0.8, 0.2, -50),
      new THREE.Vector3(0, 0, -64),
    ]);

    // 2. Deep 3D Particle Starfield along the entire flight corridor
    const particleCount = 420;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const emerald = new THREE.Color('#00E676');
    const mint = new THREE.Color('#10B981');
    const silver = new THREE.Color('#D4D4D8');

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 44;
      positions[i3 + 1] = (Math.random() - 0.5) * 30;
      positions[i3 + 2] = 28 - Math.random() * 96;

      const paletteChoice = Math.random();
      const c = paletteChoice < 0.48 ? emerald : paletteChoice < 0.78 ? mint : silver;
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.09,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    parallaxGroup.add(particles);

    // 3. 3D Waypoint Landmarks along the flight path
    const meshesToDispose = [];
    const landmarkConfigs = [
      { type: 'ico', pos: [6.2, 1.0, 10], scale: 2.8, color: 0x00e676, opacity: 0.09 },
      { type: 'ring', pos: [6.2, 1.0, 10], scale: 4.2, color: 0x00ff87, opacity: 0.1 },
      { type: 'knot', pos: [-6.0, -1.2, -2], scale: 1.5, color: 0x10b981, opacity: 0.07 },
      { type: 'octa', pos: [5.5, 1.4, -15], scale: 2.2, color: 0x00e676, opacity: 0.08 },
      { type: 'ring', pos: [-5.2, -0.6, -27], scale: 3.6, color: 0x22c55e, opacity: 0.09 },
      { type: 'ico', pos: [5.0, 0.8, -40], scale: 2.5, color: 0x00e676, opacity: 0.08 },
      { type: 'knot', pos: [-4.5, 0.2, -52], scale: 1.8, color: 0x00ff87, opacity: 0.07 },
    ];

    const landmarks = landmarkConfigs.map((cfg) => {
      let geo;
      if (cfg.type === 'ico') geo = new THREE.IcosahedronGeometry(1, 1);
      else if (cfg.type === 'knot') geo = new THREE.TorusKnotGeometry(1, 0.28, 72, 12);
      else if (cfg.type === 'octa') geo = new THREE.OctahedronGeometry(1, 0);
      else geo = new THREE.TorusGeometry(1, 0.025, 10, 72);

      const mat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        wireframe: cfg.type !== 'ring',
        transparent: true,
        opacity: cfg.opacity,
      });

      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(...cfg.pos);
      mesh.scale.setScalar(cfg.scale);
      parallaxGroup.add(mesh);
      meshesToDispose.push({ geo, mat });
      return { mesh, baseY: cfg.pos[1], speed: 0.12 + Math.random() * 0.1 };
    });

    // Mouse & Scroll tracking (smooth lerp like lets-scroll's scrub engine)
    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };
    let targetScroll = 0;
    let currentScroll = 0;

    const updateTargetScroll = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      targetScroll = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const handleMouseMove = (e) => {
      targetMouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    updateTargetScroll();
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', updateTargetScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    let frameId;
    const clock = new THREE.Clock();
    const camPos = new THREE.Vector3();
    const lookTarget = new THREE.Vector3();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        currentScroll += (targetScroll - currentScroll) * 0.08;
        currentMouse.x += (targetMouse.x - currentMouse.x) * 0.05;
        currentMouse.y += (targetMouse.y - currentMouse.y) * 0.05;

        flightCurve.getPointAt(currentScroll, camPos);
        lookAtCurve.getPointAt(currentScroll, lookTarget);

        camera.position.set(
          camPos.x + currentMouse.x * 0.9,
          camPos.y - currentMouse.y * 0.6,
          camPos.z
        );
        camera.lookAt(
          lookTarget.x + currentMouse.x * 0.35,
          lookTarget.y - currentMouse.y * 0.25,
          lookTarget.z
        );

        particles.rotation.z = elapsed * 0.015;

        landmarks.forEach((item, idx) => {
          item.mesh.rotation.x = elapsed * item.speed * (idx % 2 === 0 ? 1 : -1);
          item.mesh.rotation.y = elapsed * item.speed * 1.2;
          item.mesh.position.y = item.baseY + Math.sin(elapsed * 0.7 + idx) * 0.35;
        });
      } else {
        flightCurve.getPointAt(0, camPos);
        lookAtCurve.getPointAt(0, lookTarget);
        camera.position.copy(camPos);
        camera.lookAt(lookTarget);
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', updateTargetScroll);
      window.removeEventListener('resize', handleResize);
      particleGeo.dispose();
      particleMat.dispose();
      meshesToDispose.forEach(({ geo, mat }) => {
        geo.dispose();
        mat.dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 opacity-95"
    />
  );
}
