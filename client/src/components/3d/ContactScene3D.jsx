import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Viewport-aware Three.js 3D Contact Environment:
 * - Emerald glass planet with wireframe lattice
 * - Dual Crimson (#FF173D) & Emerald (#00FF70) orbital rings
 * - Floating metallic silver geometric polyhedra & 140 atmospheric particles
 * - Pauses rendering automatically when scrolled out of view via IntersectionObserver
 * - Disabled on mobile (<= 768px) and prefers-reduced-motion
 */
export default function ContactScene3D() {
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
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 22);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Volumetric-style Point & Ambient Lighting
    scene.add(new THREE.AmbientLight(0xd4d4d8, 0.4));

    const emeraldLight = new THREE.PointLight(0x00ff70, 32, 48);
    emeraldLight.position.set(-10, 7, 10);
    scene.add(emeraldLight);

    const crimsonLight = new THREE.PointLight(0xff173d, 26, 44);
    crimsonLight.position.set(11, -5, 9);
    scene.add(crimsonLight);

    const root = new THREE.Group();
    scene.add(root);

    // Emerald Glass Planet (positioned right-upper behind Contact hero)
    const planetGroup = new THREE.Group();
    planetGroup.position.set(7.5, 3.2, -5);
    root.add(planetGroup);

    const planetGeo = new THREE.SphereGeometry(3.2, 26, 20);
    const planetMat = new THREE.MeshStandardMaterial({
      color: 0x003b26,
      emissive: 0x002214,
      metalness: 0.78,
      roughness: 0.18,
      transparent: true,
      opacity: 0.88,
    });
    const planet = new THREE.Mesh(planetGeo, planetMat);
    planetGroup.add(planet);

    const wireGeo = new THREE.SphereGeometry(3.26, 18, 12);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x00ff70,
      wireframe: true,
      transparent: true,
      opacity: 0.11,
    });
    planetGroup.add(new THREE.Mesh(wireGeo, wireMat));

    // Crimson & Emerald Orbital Rings
    const crimsonRingGeo = new THREE.TorusGeometry(5.2, 0.04, 10, 72);
    const crimsonRingMat = new THREE.MeshStandardMaterial({
      color: 0xff173d,
      emissive: 0xff173d,
      emissiveIntensity: 0.5,
      metalness: 0.85,
      roughness: 0.2,
      transparent: true,
      opacity: 0.55,
    });
    const crimsonRing = new THREE.Mesh(crimsonRingGeo, crimsonRingMat);
    crimsonRing.rotation.x = Math.PI / 3.1;
    crimsonRing.rotation.y = -Math.PI / 8;
    planetGroup.add(crimsonRing);

    const emeraldRingGeo = new THREE.TorusGeometry(6.1, 0.03, 10, 72);
    const emeraldRingMat = new THREE.MeshStandardMaterial({
      color: 0x00ff70,
      emissive: 0x00ff70,
      emissiveIntensity: 0.45,
      metalness: 0.8,
      roughness: 0.22,
      transparent: true,
      opacity: 0.42,
    });
    const emeraldRing = new THREE.Mesh(emeraldRingGeo, emeraldRingMat);
    emeraldRing.rotation.x = -Math.PI / 2.8;
    planetGroup.add(emeraldRing);

    // Floating Metallic Polyhedra
    const silverMat = new THREE.MeshStandardMaterial({
      color: 0xe4e4e7,
      metalness: 0.9,
      roughness: 0.18,
    });

    const icoGeo = new THREE.IcosahedronGeometry(1.15, 0);
    const ico = new THREE.Mesh(icoGeo, silverMat);
    ico.position.set(-8.8, -1.8, -4);
    root.add(ico);

    const octaGeo = new THREE.OctahedronGeometry(0.95, 0);
    const octa = new THREE.Mesh(octaGeo, silverMat);
    octa.position.set(-6.5, 4.2, -7);
    root.add(octa);

    // Subtle Atmospheric Dust (140 particles)
    const count = 140;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cEmerald = new THREE.Color('#00FF70');
    const cCrimson = new THREE.Color('#FF173D');
    const cSilver = new THREE.Color('#E4E4E7');

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      pos[i3] = (Math.random() - 0.5) * 34;
      pos[i3 + 1] = (Math.random() - 0.5) * 24;
      pos[i3 + 2] = (Math.random() - 0.5) * 18 - 3;
      const r = Math.random();
      const c = r < 0.5 ? cEmerald : r < 0.72 ? cCrimson : cSilver;
      col[i3] = c.r;
      col[i3 + 1] = c.g;
      col[i3 + 2] = c.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.08,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    root.add(particles);

    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };
    let isVisible = false;
    let frameId = null;
    const clock = new THREE.Clock();

    const onMouseMove = (e) => {
      targetMouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const animate = () => {
      if (!isVisible) return;
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.05;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.05;

      root.rotation.y = currentMouse.x * 0.08;
      root.rotation.x = -currentMouse.y * 0.05;

      planet.rotation.y = t * 0.14;
      crimsonRing.rotation.z = t * 0.18;
      emeraldRing.rotation.z = -t * 0.14;

      ico.rotation.x = t * 0.25;
      ico.rotation.y = t * 0.3;
      ico.position.y = -1.8 + Math.sin(t * 0.8) * 0.35;

      octa.rotation.x = -t * 0.22;
      octa.rotation.y = t * 0.28;
      octa.position.y = 4.2 + Math.cos(t * 0.7) * 0.3;

      particles.rotation.y = t * 0.015;

      renderer.render(scene, camera);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          clock.getDelta();
          if (!frameId) animate();
        } else if (frameId) {
          cancelAnimationFrame(frameId);
          frameId = null;
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(container);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('resize', onResize);

    return () => {
      isVisible = false;
      if (frameId) cancelAnimationFrame(frameId);
      observer.disconnect();
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      planetGeo.dispose();
      planetMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      crimsonRingGeo.dispose();
      crimsonRingMat.dispose();
      emeraldRingGeo.dispose();
      emeraldRingMat.dispose();
      icoGeo.dispose();
      octaGeo.dispose();
      silverMat.dispose();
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
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
    />
  );
}
