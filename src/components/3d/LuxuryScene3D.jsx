import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * LuxuryScene3D
 * Lightweight, high-performance interactive 3D ambient canvas using Three.js.
 * Renders an architectural floating golden wireframe prism and interactive luxury
 * ambient particles that tilt and respond to cursor movement with smooth 3D parallax.
 */
export default function LuxuryScene3D({ className = '', style = {} }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let animationFrameId;
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 500;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.z = 24;

    // 2. WebGL Renderer with transparency & antialiasing
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0); // Transparent
    container.appendChild(renderer.domElement);

    // 3. Floating Architectural Geometric Polyhedron (Wireframe Luxury Gold)
    const polyGeo = new THREE.IcosahedronGeometry(7, 1);
    const wireframeGeo = new THREE.WireframeGeometry(polyGeo);
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0xD4AF37, // Champagne Gold
      transparent: true,
      opacity: 0.28,
      linewidth: 1
    });
    const wireframeMesh = new THREE.LineSegments(wireframeGeo, lineMaterial);
    scene.add(wireframeMesh);

    // Inner subtle glowing core
    const innerGeo = new THREE.OctahedronGeometry(3.5, 0);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x10B981, // Emerald Green accent
      wireframe: true,
      transparent: true,
      opacity: 0.22
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    scene.add(innerMesh);

    // 4. Ambient Luxury Floating Particles
    const particleCount = 140;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 45;
      positions[i3 + 1] = (Math.random() - 0.5) * 30;
      positions[i3 + 2] = (Math.random() - 0.5) * 35;
      scales[i] = Math.random() * 2 + 1;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const particleMaterial = new THREE.PointsMaterial({
      color: 0xF3E5AB, // Soft Warm Gold
      size: 0.18,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // 5. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xD4AF37, 1.2);
    dirLight.position.set(10, 15, 10);
    scene.add(dirLight);

    // 6. Interactive Mouse Parallax Tracking
    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const clientX = e.clientX - rect.left;
      const clientY = e.clientY - rect.top;
      targetX = (clientX / width - 0.5) * 5;
      targetY = (clientY / height - 0.5) * 3;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    // 7. Resize Observer
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth || window.innerWidth;
      const newHeight = container.clientHeight || 500;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    // 8. Animation Loop
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Gentle continuous rotation
      wireframeMesh.rotation.y = elapsedTime * 0.08;
      wireframeMesh.rotation.x = Math.sin(elapsedTime * 0.05) * 0.15;

      innerMesh.rotation.y = -elapsedTime * 0.12;
      innerMesh.rotation.z = Math.cos(elapsedTime * 0.08) * 0.2;

      particles.rotation.y = elapsedTime * 0.02;

      // Smooth parallax camera lerp
      mouseX += (targetX - mouseX) * 0.04;
      mouseY += (targetY - mouseY) * 0.04;

      camera.position.x = mouseX;
      camera.position.y = -mouseY;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    };

    animate();

    // 9. Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);

      if (container && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      polyGeo.dispose();
      wireframeGeo.dispose();
      lineMaterial.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={`luxury-three-canvas-container ${className}`}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 2,
        overflow: 'hidden',
        ...style
      }}
      aria-hidden="true"
    />
  );
}
