"use client";

import { useRef, useEffect } from "react";
import * as THREE from "three";

interface Particle {
  mesh: THREE.Mesh;
  velocity: THREE.Vector3;
  targetPosition: THREE.Vector3;
}

export function ThreeDModel() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      2000,
    );
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

    renderer.setSize(
      containerRef.current.clientWidth,
      containerRef.current.clientHeight,
    );
    renderer.setClearColor(0x000000, 0);
    containerRef.current.appendChild(renderer.domElement);

    camera.position.z = 30;

    // Create particle system (tech network)
    const particlesCount = 40;
    const particles: Particle[] = [];
    const particleGeometry = new THREE.IcosahedronGeometry(0.4, 1);
    const particleMaterial = new THREE.MeshPhongMaterial({
      color: 0x3b82f6,
      emissive: 0x1e40af,
      shininess: 100,
    });

    // Create particle mesh
    for (let i = 0; i < particlesCount; i++) {
      const particle = new THREE.Mesh(particleGeometry, particleMaterial);
      const x = (Math.random() - 0.5) * 80;
      const y = (Math.random() - 0.5) * 80;
      const z = (Math.random() - 0.5) * 80;

      particle.position.set(x, y, z);
      particle.scale.set(
        Math.random() * 0.8 + 0.4,
        Math.random() * 0.8 + 0.4,
        Math.random() * 0.8 + 0.4,
      );
      scene.add(particle);

      particles.push({
        mesh: particle,
        velocity: new THREE.Vector3(
          (Math.random() - 0.5) * 0.5,
          (Math.random() - 0.5) * 0.5,
          (Math.random() - 0.5) * 0.5,
        ),
        targetPosition: new THREE.Vector3(x, y, z),
      });
    }

    // Create lines connecting particles
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x0ea5e9,
      transparent: true,
      opacity: 0.3,
    });

    // Main rotating core cube
    const coreGeometry = new THREE.OctahedronGeometry(2, 2);
    const coreMaterial = new THREE.MeshPhongMaterial({
      color: 0x06b6d4,
      emissive: 0x0ea5e9,
      shininess: 100,
      wireframe: false,
    });
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
    scene.add(coreMesh);

    // Core wireframe
    const coreWireGeometry = new THREE.OctahedronGeometry(2.1, 2);
    const coreWireMaterial = new THREE.MeshBasicMaterial({
      wireframe: true,
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.4,
    });
    const coreWireMesh = new THREE.Mesh(coreWireGeometry, coreWireMaterial);
    scene.add(coreWireMesh);

    // Lighting
    const light1 = new THREE.PointLight(0x3b82f6, 1.5, 100);
    light1.position.set(20, 20, 20);
    scene.add(light1);

    const light2 = new THREE.PointLight(0x0ea5e9, 1, 100);
    light2.position.set(-20, -20, 20);
    scene.add(light2);

    const light3 = new THREE.PointLight(0x06b6d4, 0.8, 100);
    light3.position.set(0, 20, -20);
    scene.add(light3);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);

    // Animation loop
    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      // Rotate core
      coreMesh.rotation.x += 0.003;
      coreMesh.rotation.y += 0.005;
      coreMesh.rotation.z += 0.002;
      coreWireMesh.rotation.x += 0.003;
      coreWireMesh.rotation.y += 0.005;
      coreWireMesh.rotation.z += 0.002;

      // Update particles
      particles.forEach((particle, idx) => {
        // Gentle orbital motion around core
        const angle = (Date.now() * 0.00001 + idx * 0.15) % (Math.PI * 2);
        const radius = 25 + Math.sin(Date.now() * 0.0005 + idx) * 5;
        particle.targetPosition.x = Math.cos(angle) * radius;
        particle.targetPosition.y = Math.sin(angle * 0.7) * radius * 0.5;
        particle.targetPosition.z = Math.sin(angle) * radius * 0.7;

        // Smooth movement towards target
        particle.mesh.position.lerp(particle.targetPosition, 0.05);
        particle.mesh.rotation.x += 0.003;
        particle.mesh.rotation.y += 0.005;

        // Gentle pulse effect
        const scale = 0.6 + Math.sin(Date.now() * 0.002 + idx) * 0.2;
        particle.mesh.scale.set(scale, scale, scale);
      });

      renderer.render(scene, camera);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      if (!containerRef.current) return;
      const width = containerRef.current.clientWidth;
      const height = containerRef.current.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
      containerRef.current?.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-screen flex items-center justify-center"
    />
  );
}
