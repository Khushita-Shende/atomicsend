"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function ArtifactScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Dimensions
    const width = container.clientWidth || 500;
    const height = container.clientHeight || 600;

    // Scene
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x08090f, 0.15);

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 1.2, 7.5);
    camera.lookAt(0, 0.8, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    // Container Group for Parallax
    const artifactGroup = new THREE.Group();
    scene.add(artifactGroup);

    // --- 1. MONOLITH BASE ---
    // Hexagonal Monolith (Cylinder with 6 segments)
    const baseGeo = new THREE.CylinderGeometry(1.0, 1.1, 2.6, 6, 1);
    
    // Obsidian Metallic Material
    const baseMat = new THREE.MeshStandardMaterial({
      color: 0x0c0e15,
      roughness: 0.18,
      metalness: 0.9,
      bumpScale: 0.05,
    });
    const monolith = new THREE.Mesh(baseGeo, baseMat);
    monolith.position.y = -0.4;
    monolith.castShadow = true;
    monolith.receiveShadow = true;
    artifactGroup.add(monolith);

    // Glowing Neon Circuit Lines overlay
    // We create a slightly expanded wireframe version or edges
    const edges = new THREE.EdgesGeometry(baseGeo);
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x00b4ff,
      transparent: true,
      opacity: 0.8,
    });
    const glowLines = new THREE.LineSegments(edges, lineMat);
    glowLines.scale.set(1.005, 1.005, 1.005);
    monolith.add(glowLines);

    // Additional carved glowing triangles/circuits on monolith faces
    const circuitGroup = new THREE.Group();
    monolith.add(circuitGroup);

    // Add some custom glowing panels to make it look carved/techy
    const paneMat = new THREE.MeshBasicMaterial({
      color: 0x00b4ff,
      transparent: true,
      opacity: 0.6,
    });
    
    const paneGeo = new THREE.PlaneGeometry(0.3, 0.8);
    for (let i = 0; i < 6; i++) {
      const angle = (i * Math.PI) / 3;
      const pane = new THREE.Mesh(paneGeo, paneMat);
      pane.position.set(Math.sin(angle) * 0.95, 0.1, Math.cos(angle) * 0.95);
      pane.rotation.y = angle;
      circuitGroup.add(pane);
    }

    // --- 2. FLOATING CRYSTALS ---
    const crystals: THREE.Mesh[] = [];
    const crystalCount = 7;
    const crystalGroup = new THREE.Group();
    artifactGroup.add(crystalGroup);

    // Premium physical glass/sapphire material
    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: 0x6c9fff,
      roughness: 0.05,
      metalness: 0.1,
      transmission: 0.9, // glass effect
      thickness: 1.0,
      ior: 1.5,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      transparent: true,
      opacity: 0.9,
    });

    const crystalAngles = [0, 1.1, 2.2, 3.1, 4.3, 5.2, 6.0];
    const crystalHeights = [1.2, 1.5, 1.3, 1.7, 1.4, 1.9, 1.6];
    const crystalRadii = [0.4, 0.5, 0.35, 0.45, 0.6, 0.3, 0.5];

    for (let i = 0; i < crystalCount; i++) {
      // Hexagonal bipyramids/octahedrons of varying sizes
      const size = 0.15 + Math.random() * 0.12;
      const cryGeo = new THREE.OctahedronGeometry(size, 0);
      const crystal = new THREE.Mesh(cryGeo, crystalMat);
      
      const angle = crystalAngles[i];
      const r = crystalRadii[i];
      crystal.position.set(
        Math.sin(angle) * r,
        crystalHeights[i],
        Math.cos(angle) * r
      );
      
      // Random rotation
      crystal.rotation.set(Math.random() * 2, Math.random() * 2, Math.random() * 2);
      
      crystalGroup.add(crystal);
      crystals.push(crystal);
    }

    // --- 3. ATOM ORBIT SYMBOL ---
    const atomGroup = new THREE.Group();
    atomGroup.position.y = 2.6; // Position at the top of the stack
    artifactGroup.add(atomGroup);

    // Glowing core sphere
    const atomCoreGeo = new THREE.SphereGeometry(0.16, 16, 16);
    const atomCoreMat = new THREE.MeshBasicMaterial({ color: 0xe8f4ff });
    const atomCore = new THREE.Mesh(atomCoreGeo, atomCoreMat);
    atomGroup.add(atomCore);

    // Orbit rings
    const ringGroup = new THREE.Group();
    atomGroup.add(ringGroup);

    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x00b4ff,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.7,
    });

    const rings: THREE.Mesh[] = [];
    const ringRotations = [
      [Math.PI / 2, Math.PI / 6, 0],
      [Math.PI / 2, -Math.PI / 6, 0],
      [0, Math.PI / 2, Math.PI / 4],
    ];

    for (let i = 0; i < 3; i++) {
      const ringGeo = new THREE.TorusGeometry(0.55, 0.015, 8, 64);
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.set(ringRotations[i][0], ringRotations[i][1], ringRotations[i][2]);
      ringGroup.add(ring);
      rings.push(ring);
    }

    // --- 4. LIGHTS ---
    const ambientLight = new THREE.AmbientLight(0x0f1220, 1.2);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x6c9fff, 2.5);
    dirLight.position.set(5, 5, 2);
    scene.add(dirLight);

    // Pulsing point light inside/under crystals
    const pulseLight = new THREE.PointLight(0x00b4ff, 4.0, 10);
    pulseLight.position.set(0, 1.0, 0);
    artifactGroup.add(pulseLight);

    // Soft white spotlight to highlight monolith surfaces
    const spotlight = new THREE.SpotLight(0xa8d8ff, 3);
    spotlight.position.set(0, 4, 3);
    spotlight.angle = Math.PI / 4;
    spotlight.penumbra = 0.5;
    scene.add(spotlight);

    // --- 5. REFLECTIVE SCI-FI FLOOR ---
    const floorGrid = new THREE.GridHelper(20, 30, 0x00b4ff, 0x0f1220);
    floorGrid.position.y = -2.1;
    // Fade out lines at outer radius
    const gridMat = floorGrid.material as THREE.Material;
    gridMat.transparent = true;
    gridMat.opacity = 0.2;
    scene.add(floorGrid);

    // Dark base plane representing a solid floor
    const floorGeo = new THREE.PlaneGeometry(30, 30);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x08090f,
      roughness: 0.1,
      metalness: 0.95,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -2.11;
    floor.receiveShadow = true;
    scene.add(floor);

    setLoading(false);

    // --- 6. MOUSE PARALLAX CONTROLS ---
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      mouseX = (x / rect.width) * 2 - 1;
      mouseY = (y / rect.height) * 2 - 1;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // --- 7. ANIMATION LOOP ---
    const clock = new THREE.Clock();
    let animationId: number;

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      // 1. Rotate base slightly
      monolith.rotation.y = elapsedTime * 0.04;

      // 2. Pulse Neon carved lines overlay (sine wave)
      const pulseOpacity = 0.5 + Math.sin(elapsedTime * 2.5) * 0.35;
      lineMat.opacity = pulseOpacity;
      paneMat.opacity = pulseOpacity * 0.6;
      pulseLight.intensity = 3.5 + Math.sin(elapsedTime * 2.5) * 1.5;

      // 3. Floating crystals logic
      crystals.forEach((crystal, index) => {
        // Floating motion
        const speed = 0.5 + index * 0.1;
        const amplitude = 0.08;
        crystal.position.y = crystalHeights[index] + Math.sin(elapsedTime * speed) * amplitude;
        
        // Spin crystals
        crystal.rotation.x += 0.003;
        crystal.rotation.y += 0.005;
      });

      // 4. Spin Atom Orbit Symbol
      atomGroup.rotation.y = elapsedTime * 0.25;
      ringGroup.rotation.x = elapsedTime * 0.15;
      ringGroup.rotation.y = elapsedTime * 0.1;

      // 5. Mouse Parallax (smooth interpolation - lerp)
      targetX = mouseX * 0.18;
      targetY = mouseY * 0.12;

      artifactGroup.rotation.y += (targetX - artifactGroup.rotation.y) * 0.05;
      artifactGroup.rotation.x += (targetY - artifactGroup.rotation.x) * 0.05;

      // Render
      renderer.render(scene, camera);
      animationId = requestAnimationFrame(animate);
    };

    animate();

    // --- 8. RESIZE HANDLING ---
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    // Clean up
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      
      // Dispose Geometries/Materials to prevent memory leaks
      baseGeo.dispose();
      baseMat.dispose();
      edges.dispose();
      lineMat.dispose();
      paneGeo.dispose();
      paneMat.dispose();
      crystalMat.dispose();
      atomCoreGeo.dispose();
      atomCoreMat.dispose();
      ringMat.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      floorGrid.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-[500px] md:h-[650px] flex items-center justify-center">
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center text-sm font-mono text-[#00b4ff]/40">
          Syncing WebGL Layer...
        </div>
      )}
      <div ref={containerRef} className="w-full h-full" />
    </div>
  );
}
