import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Multi-Zone Cinematic 3D WebGL Environment:
 * - Zone 1 (Hero): Emerald glass planet + dual Emerald/Crimson orbital rings
 * - Zone 2 (About/Skills): Floating metallic silver & deep emerald 3D geometric structures
 * - Zone 3 (Projects/Experience): Clean deep-space particles so screenshots stay crisp
 * - Zone 4 (Services/Contact): Architectural orbital halo
 * Optimized: capped DPR (<= 1.25), 280 particles, disabled on mobile & reduced-motion.
 */
export default function ThreeScene3D() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isSmallScreen = window.innerWidth <= 768;
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (isSmallScreen || prefersReducedMotion) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'default' });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 120);
    camera.position.set(0, 0, 24);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Cinematic Lighting (Emerald + Crimson + Cool Silver Rim)
    const ambientLight = new THREE.AmbientLight(0xd4d4d8, 0.45);
    scene.add(ambientLight);

    const emeraldLight = new THREE.PointLight(0x00ff70, 28, 45);
    emeraldLight.position.set(10, 6, 10);
    scene.add(emeraldLight);

    const crimsonLight = new THREE.PointLight(0xff173d, 22, 42);
    crimsonLight.position.set(-10, -5, 8);
    scene.add(crimsonLight);

    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    // --- ZONE 1: HERO EMERALD GLASS PLANET + DUAL ORBITAL RINGS ---
    const heroGroup = new THREE.Group();
    heroGroup.position.set(7.6, 0.8, -4);
    masterGroup.add(heroGroup);

    const planetGeo = new THREE.SphereGeometry(3.6, 28, 22);
    const planetMat = new THREE.MeshStandardMaterial({
      color: 0x003b26,
      emissive: 0x002818,
      metalness: 0.72,
      roughness: 0.22,
      transparent: true,
      opacity: 0.85,
    });
    const planetMesh = new THREE.Mesh(planetGeo, planetMat);
    heroGroup.add(planetMesh);

    const planetWireGeo = new THREE.SphereGeometry(3.68, 20, 14);
    const planetWireMat = new THREE.MeshBasicMaterial({
      color: 0x00ff70,
      wireframe: true,
      transparent: true,
      opacity: 0.12,
    });
    heroGroup.add(new THREE.Mesh(planetWireGeo, planetWireMat));

    const emeraldRingGeo = new THREE.TorusGeometry(5.6, 0.045, 10, 72);
    const emeraldRingMat = new THREE.MeshStandardMaterial({
      color: 0x00ff70,
      emissive: 0x00ff70,
      emissiveIntensity: 0.5,
      metalness: 0.8,
      roughness: 0.2,
      transparent: true,
      opacity: 0.55,
    });
    const emeraldRing = new THREE.Mesh(emeraldRingGeo, emeraldRingMat);
    emeraldRing.rotation.x = Math.PI / 3;
    heroGroup.add(emeraldRing);

    const crimsonRingGeo = new THREE.TorusGeometry(6.6, 0.035, 10, 72);
    const crimsonRingMat = new THREE.MeshStandardMaterial({
      color: 0xff173d,
      emissive: 0xff173d,
      emissiveIntensity: 0.45,
      metalness: 0.85,
      roughness: 0.25,
      transparent: true,
      opacity: 0.45,
    });
    const crimsonRing = new THREE.Mesh(crimsonRingGeo, crimsonRingMat);
    crimsonRing.rotation.x = -Math.PI / 3.5;
    crimsonRing.rotation.y = Math.PI / 5;
    heroGroup.add(crimsonRing);

    // --- ZONE 2: FLOATING METALLIC GEOMETRIC STRUCTURES (About / Skills) ---
    const midGroup = new THREE.Group();
    masterGroup.add(midGroup);

    const silverMat = new THREE.MeshStandardMaterial({
      color: 0xd4d4d8,
      metalness: 0.88,
      roughness: 0.2,
      transparent: true,
      opacity: 0,
    });

    const emeraldMetalMat = new THREE.MeshStandardMaterial({
      color: 0x003b26,
      emissive: 0x00ff70,
      emissiveIntensity: 0.12,
      metalness: 0.8,
      roughness: 0.25,
      transparent: true,
      opacity: 0,
    });

    const octaGeo = new THREE.OctahedronGeometry(1.7, 0);
    const octa = new THREE.Mesh(octaGeo, silverMat);
    octa.position.set(-9.5, 2.2, -5);
    midGroup.add(octa);

    const knotGeo = new THREE.TorusKnotGeometry(1.3, 0.34, 64, 12);
    const knot = new THREE.Mesh(knotGeo, emeraldMetalMat);
    knot.position.set(9.2, -2.0, -6);
    midGroup.add(knot);

    // --- ZONE 4: CLOSING ORBITAL HALO (Services / Contact) ---
    const closingGroup = new THREE.Group();
    closingGroup.position.set(0, -1.5, -8);
    masterGroup.add(closingGroup);

    const haloGeo = new THREE.TorusGeometry(6.8, 0.04, 10, 80);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0x00ff70,
      transparent: true,
      opacity: 0,
    });
    const halo = new THREE.Mesh(haloGeo, haloMat);
    halo.rotation.x = Math.PI / 2.4;
    closingGroup.add(halo);

    // --- ATMOSPHERIC PARTICLES ---
    const count = 280;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cEmerald = new THREE.Color('#00FF70');
    const cCrimson = new THREE.Color('#FF173D');
    const cSilver = new THREE.Color('#E4E4E7');

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      pos[i3] = (Math.random() - 0.5) * 42;
      pos[i3 + 1] = (Math.random() - 0.5) * 30;
      pos[i3 + 2] = (Math.random() - 0.5) * 24 - 4;
      const r = Math.random();
      const c = r < 0.5 ? cEmerald : r < 0.7 ? cCrimson : cSilver;
      col[i3] = c.r;
      col[i3 + 1] = c.g;
      col[i3 + 2] = c.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.085,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    masterGroup.add(particles);

    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };
    let targetScroll = 0;
    let currentScroll = 0;

    const onMouseMove = (e) => {
      targetMouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      targetScroll = Math.min(1, Math.max(0, window.scrollY / max));
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    onScroll();
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    let frameId;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.05;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.05;
      currentScroll += (targetScroll - currentScroll) * 0.08;

      masterGroup.rotation.y = currentMouse.x * 0.07;
      masterGroup.rotation.x = -currentMouse.y * 0.05;

      // Zone 1 fade (0.0 -> 0.22)
      const z1 = Math.max(0, 1 - currentScroll * 4.8);
      heroGroup.visible = z1 > 0.02;
      heroGroup.position.y = 0.8 + currentScroll * 16;
      planetMat.opacity = 0.85 * z1;
      planetWireMat.opacity = 0.12 * z1;
      emeraldRingMat.opacity = 0.55 * z1;
      crimsonRingMat.opacity = 0.45 * z1;
      planetMesh.rotation.y = t * 0.12;
      emeraldRing.rotation.z = t * 0.2;
      crimsonRing.rotation.z = -t * 0.16;

      // Zone 2 fade (0.14 -> 0.52)
      const z2 = Math.max(0, Math.sin(Math.min(1, Math.max(0, (currentScroll - 0.12) / 0.42)) * Math.PI));
      midGroup.visible = z2 > 0.02;
      silverMat.opacity = 0.65 * z2;
      emeraldMetalMat.opacity = 0.7 * z2;
      octa.rotation.x = t * 0.22 + currentScroll * 4;
      octa.rotation.y = t * 0.28;
      knot.rotation.x = -t * 0.18;
      knot.rotation.y = t * 0.24 + currentScroll * 3;

      // Zone 4 fade (Contact section has its own dedicated ContactScene3D)
      const z4 = Math.max(0, Math.sin(Math.min(1, Math.max(0, (currentScroll - 0.62) / 0.24)) * Math.PI));
      closingGroup.visible = z4 > 0.02;
      haloMat.opacity = 0.18 * z4;
      halo.rotation.z = t * 0.14;

      particles.rotation.y = t * 0.015;
      camera.position.y = -currentScroll * 2.5;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      planetGeo.dispose();
      planetMat.dispose();
      planetWireGeo.dispose();
      planetWireMat.dispose();
      emeraldRingGeo.dispose();
      emeraldRingMat.dispose();
      crimsonRingGeo.dispose();
      crimsonRingMat.dispose();
      octaGeo.dispose();
      knotGeo.dispose();
      silverMat.dispose();
      emeraldMetalMat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      pGeo.dispose();
      pMat.dispose();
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
