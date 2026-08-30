import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HeroSceneProps {
  reducedMotion?: boolean;
}

export const HeroScene: React.FC<HeroSceneProps> = ({ reducedMotion = false }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    // Master Group
    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    // 1. Central Abstract Core: Icosahedron Wireframe & Dark Metallic Inner Core
    const coreGroup = new THREE.Group();
    masterGroup.add(coreGroup);

    // Dark metallic multifaceted inner core
    const innerGeom = new THREE.IcosahedronGeometry(1.4, 2);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x111115,
      metalness: 0.95,
      roughness: 0.15,
      wireframe: false,
    });
    const innerMesh = new THREE.Mesh(innerGeom, innerMat);
    coreGroup.add(innerMesh);

    // Translucent outer wireframe lattice representing structured code & digital geometry
    const wireGeom = new THREE.IcosahedronGeometry(1.85, 3);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x6366f1,
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    });
    const wireMesh = new THREE.Mesh(wireGeom, wireMat);
    coreGroup.add(wireMesh);

    // 2. Orbital Rings & Abstract Interface Elements
    const ringGroup = new THREE.Group();
    masterGroup.add(ringGroup);

    // Ring 1 (Electric Violet metallic ring)
    const ring1Geom = new THREE.TorusGeometry(2.4, 0.018, 16, 100);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0x4f46e5,
      metalness: 0.9,
      roughness: 0.1,
      emissive: 0x312e81,
      emissiveIntensity: 0.3,
    });
    const ring1 = new THREE.Mesh(ring1Geom, ring1Mat);
    ring1.rotation.x = Math.PI / 3;
    ringGroup.add(ring1);

    // Ring 2 (Outer faint interface orbital)
    const ring2Geom = new THREE.TorusGeometry(3.1, 0.012, 16, 120);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0xa5b4fc,
      transparent: true,
      opacity: 0.25,
    });
    const ring2 = new THREE.Mesh(ring2Geom, ring2Mat);
    ring2.rotation.y = Math.PI / 4;
    ring2.rotation.x = -Math.PI / 6;
    ringGroup.add(ring2);

    // Ring 3 (Segmented Data Ring)
    const ring3Geom = new THREE.TorusGeometry(2.8, 0.008, 16, 80);
    const ring3Mat = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.2,
      wireframe: true,
    });
    const ring3 = new THREE.Mesh(ring3Geom, ring3Mat);
    ring3.rotation.z = Math.PI / 5;
    ringGroup.add(ring3);

    // 3. Floating Node Clusters (representing neural/AI nodes & digital modules)
    const nodeCount = 36;
    const nodeGeom = new THREE.OctahedronGeometry(0.06, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xe0e7ff,
      emissive: 0x6366f1,
      emissiveIntensity: 0.8,
      metalness: 0.8,
      roughness: 0.2,
    });

    const nodesInstanced = new THREE.InstancedMesh(nodeGeom, nodeMat, nodeCount);
    const dummy = new THREE.Object3D();
    const nodePositions: { x: number; y: number; z: number; speed: number; phase: number }[] = [];

    for (let i = 0; i < nodeCount; i++) {
      const radius = 2.1 + Math.random() * 1.6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);

      nodePositions.push({
        x,
        y,
        z,
        speed: 0.2 + Math.random() * 0.4,
        phase: Math.random() * Math.PI * 2,
      });

      dummy.position.set(x, y, z);
      dummy.scale.setScalar(0.7 + Math.random() * 0.8);
      dummy.updateMatrix();
      nodesInstanced.setMatrixAt(i, dummy.matrix);
    }
    nodesInstanced.instanceMatrix.needsUpdate = true;
    masterGroup.add(nodesInstanced);

    // 4. Subtle Digital Particles (Starfield / Data flux)
    const particleCount = 700;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleScales = new Float32Array(particleCount);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 14;
      particlePositions[i + 1] = (Math.random() - 0.5) * 12;
      particlePositions[i + 2] = (Math.random() - 0.5) * 8;
      particleScales[i / 3] = Math.random() * 0.03 + 0.01;
    }

    const particleGeom = new THREE.BufferGeometry();
    particleGeom.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xc7d2fe,
      size: 0.028,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeom, particleMat);
    scene.add(particles);

    // 5. Lighting Setup: Sophisticated, moody, focused on metallic highlights
    const ambientLight = new THREE.AmbientLight(0x0f1118, 1.2);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0x818cf8, 3.5);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x4338ca, 2.8);
    rimLight.position.set(-5, -3, -2);
    scene.add(rimLight);

    const mouseLight = new THREE.PointLight(0x6366f1, 2.5, 10);
    mouseLight.position.set(0, 0, 4);
    scene.add(mouseLight);

    // Mouse Tracking & Smooth Interpolation
    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Handle Resize
    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse interpolation (LERP)
      if (!reducedMotion) {
        currentX += (mouseX - currentX) * 0.04;
        currentY += (mouseY - currentY) * 0.04;
      } else {
        currentX = 0;
        currentY = 0;
      }

      // Group rotation & gentle drift
      masterGroup.rotation.y = elapsedTime * 0.12 + currentX * 0.45;
      masterGroup.rotation.x = Math.sin(elapsedTime * 0.08) * 0.15 - currentY * 0.35;
      masterGroup.position.x = currentX * 0.6;
      masterGroup.position.y = -currentY * 0.4;

      // Individual element rotations
      innerMesh.rotation.y -= 0.003;
      innerMesh.rotation.z += 0.002;

      wireMesh.rotation.y += 0.004;
      wireMesh.rotation.x -= 0.003;

      ring1.rotation.z += 0.006;
      ring2.rotation.z -= 0.004;
      ring3.rotation.x += 0.005;

      // Update instanced nodes subtle pulsation
      for (let i = 0; i < nodeCount; i++) {
        const p = nodePositions[i];
        const scale = (0.8 + Math.sin(elapsedTime * p.speed + p.phase) * 0.25);
        dummy.position.set(p.x, p.y, p.z);
        dummy.scale.setScalar(scale);
        dummy.updateMatrix();
        nodesInstanced.setMatrixAt(i, dummy.matrix);
      }
      nodesInstanced.instanceMatrix.needsUpdate = true;

      // Subtle particle rotation
      particles.rotation.y = -elapsedTime * 0.02;
      particles.rotation.x = elapsedTime * 0.01;

      // Dynamic mouse light positioning
      mouseLight.position.x = currentX * 4;
      mouseLight.position.y = -currentY * 3;

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);

      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }

      innerGeom.dispose();
      innerMat.dispose();
      wireGeom.dispose();
      wireMat.dispose();
      ring1Geom.dispose();
      ring1Mat.dispose();
      ring2Geom.dispose();
      ring2Mat.dispose();
      ring3Geom.dispose();
      ring3Mat.dispose();
      nodeGeom.dispose();
      nodeMat.dispose();
      particleGeom.dispose();
      particleMat.dispose();
      renderer.dispose();
    };
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden opacity-80 md:opacity-90"
      aria-hidden="true"
    />
  );
};
