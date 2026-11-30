import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface HeroEmblem3DProps {
  logoUrl?: string;
}

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export default function HeroEmblem3D({ logoUrl = '/logo.webp' }: HeroEmblem3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglReady] = useState(supportsWebGL);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !webglReady) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = container.clientWidth || 168;
    renderer.setPixelRatio(dpr);
    renderer.setSize(size, size);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
    camera.position.set(0, 0, 5.1);

    // ── Studio Lighting (cool platinum + deep midnight navy) ──
    const hemi = new THREE.HemisphereLight(0xe2e8f0, 0x050d24, 1.15);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xf8fafc, 2.4);
    keyLight.position.set(3.2, 4.0, 4.5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x94a3b8, 1.1);
    fillLight.position.set(-3.8, -1.5, 3.0);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0x64748b, 1.6);
    rimLight.position.set(0, 2.5, -4.0);
    scene.add(rimLight);

    // ── Root assembly ──
    const root = new THREE.Group();
    scene.add(root);

    // 1. Brushed-titanium coin body
    const radius = 1.12;
    const thickness = 0.14;
    const bodyGeo = new THREE.CylinderGeometry(radius, radius, thickness, 64, 1);
    bodyGeo.rotateX(Math.PI / 2);

    const metalMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.92,
      roughness: 0.24,
    });
    const bodyMesh = new THREE.Mesh(bodyGeo, metalMat);
    root.add(bodyMesh);

    // 2. Beveled chrome outer rim (front & back)
    const rimGeo = new THREE.TorusGeometry(radius, 0.042, 24, 80);
    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xdbe4f0,
      metalness: 0.96,
      roughness: 0.16,
    });
    const frontRim = new THREE.Mesh(rimGeo, chromeMat);
    frontRim.position.z = thickness / 2 - 0.015;
    root.add(frontRim);

    const backRim = new THREE.Mesh(rimGeo, chromeMat);
    backRim.position.z = -(thickness / 2 - 0.015);
    root.add(backRim);

    // 3. Textured KR emblem discs (front & back)
    const loader = new THREE.TextureLoader();
    const logoTex = loader.load(logoUrl);
    logoTex.colorSpace = THREE.SRGBColorSpace;
    logoTex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

    const faceGeo = new THREE.CircleGeometry(radius - 0.02, 64);
    const faceMat = new THREE.MeshStandardMaterial({
      map: logoTex,
      metalness: 0.35,
      roughness: 0.32,
    });

    const frontFace = new THREE.Mesh(faceGeo, faceMat);
    frontFace.position.z = thickness / 2 + 0.002;
    root.add(frontFace);

    const backFace = new THREE.Mesh(faceGeo, faceMat);
    backFace.rotation.y = Math.PI;
    backFace.position.z = -(thickness / 2 + 0.002);
    root.add(backFace);

    // 4. Precision orbiting brushed-silver gimbal ring
    const orbitRingGeo = new THREE.TorusGeometry(1.44, 0.016, 16, 96);
    const orbitRingMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      metalness: 0.95,
      roughness: 0.18,
      transparent: true,
      opacity: 0.72,
    });
    const orbitRing = new THREE.Mesh(orbitRingGeo, orbitRingMat);
    orbitRing.rotation.x = Math.PI * 0.36;
    orbitRing.rotation.y = -Math.PI * 0.12;
    scene.add(orbitRing);

    // ── Interaction State ──
    let targetTiltX = 0;
    let targetTiltY = 0;
    let dragSpinY = 0;
    let dragSpinX = 0;
    let velocityY = 0;
    let velocityX = 0;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let isVisible = true;
    let rafId = 0;

    const onWindowPointerMove = (e: PointerEvent) => {
      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        velocityY = dx * 0.012;
        velocityX = dy * 0.008;
        dragSpinY += velocityY;
        dragSpinX = Math.max(-0.55, Math.min(0.55, dragSpinX + velocityX));
        return;
      }
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetTiltY = nx * 0.28; // ~±16 deg
      targetTiltX = ny * 0.2;
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      velocityX = 0;
      velocityY = 0;
      container.setAttribute('data-dragging', 'true');
    };

    const onPointerUp = () => {
      if (!isDragging) return;
      isDragging = false;
      container.removeAttribute('data-dragging');
    };

    const ro = new ResizeObserver(() => {
      const next = container.clientWidth || 168;
      renderer.setSize(next, next);
    });
    ro.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    window.addEventListener('pointermove', onWindowPointerMove, { passive: true });
    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);

    // ── Render Loop ──
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();

      if (!isDragging) {
        dragSpinY += velocityY;
        dragSpinX = Math.max(-0.55, Math.min(0.55, dragSpinX + velocityX));
        velocityY *= 0.94;
        velocityX *= 0.92;
        dragSpinX *= 0.96;
      }

      const idleFloatY = Math.sin(t * 1.4) * 0.055;
      const idleSwayY = Math.sin(t * 0.65) * 0.14;
      const idleSwayX = Math.cos(t * 0.5) * 0.05;

      const desiredY = targetTiltY + dragSpinY + idleSwayY;
      const desiredX = targetTiltX + dragSpinX + idleSwayX;

      root.rotation.y += (desiredY - root.rotation.y) * 0.08;
      root.rotation.x += (desiredX - root.rotation.x) * 0.08;
      root.position.y = idleFloatY;

      orbitRing.rotation.z = t * 0.22;
      orbitRing.rotation.x = Math.PI * 0.36 + root.rotation.x * 0.45;
      orbitRing.rotation.y = -Math.PI * 0.12 + root.rotation.y * 0.35;
      orbitRing.position.y = idleFloatY * 0.6;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onWindowPointerMove);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);

      bodyGeo.dispose();
      rimGeo.dispose();
      faceGeo.dispose();
      orbitRingGeo.dispose();
      metalMat.dispose();
      chromeMat.dispose();
      faceMat.dispose();
      orbitRingMat.dispose();
      logoTex.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [logoUrl, webglReady]);

  if (!webglReady) {
    return (
      <div className="hero-logo-ring">
        <img
          src={logoUrl}
          alt="Krypton Dev emblem"
          className="hero-logo-img"
          width={108}
          height={108}
          fetchPriority="high"
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="hero-emblem-3d"
      role="img"
      aria-label="Interactive 3D Krypton Dev metallic emblem — drag to spin"
      title="Drag to spin"
    />
  );
}
