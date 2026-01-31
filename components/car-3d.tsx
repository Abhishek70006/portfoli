"use client";

import { useRef, useEffect, useState } from "react";
import * as THREE from "three";

interface Car3DProps {
  scrollProgress: number;
}

export function Car3D({ scrollProgress }: Car3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<THREE.Group | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    const camera = new THREE.PerspectiveCamera(
      75,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000,
    );
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

    renderer.setSize(
      containerRef.current.clientWidth,
      containerRef.current.clientHeight,
    );
    renderer.setClearColor(0x000000, 0);
    containerRef.current.appendChild(renderer.domElement);

    camera.position.set(0, 2, 8);
    camera.lookAt(0, 0, 0);

    // Create car group
    const carGroup = new THREE.Group();
    carRef.current = carGroup;
    scene.add(carGroup);

    // Car body (main chassis)
    const bodyGeometry = new THREE.BoxGeometry(2, 1, 4);
    const bodyMaterial = new THREE.MeshPhongMaterial({
      color: 0xff0000,
      emissive: 0x440000,
      shininess: 100,
    });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.position.y = 0.5;
    body.castShadow = true;
    carGroup.add(body);

    // Car top/cabin
    const cabinGeometry = new THREE.BoxGeometry(1.6, 0.8, 1.5);
    const cabinMaterial = new THREE.MeshPhongMaterial({
      color: 0xcc0000,
      emissive: 0x330000,
      shininess: 90,
    });
    const cabin = new THREE.Mesh(cabinGeometry, cabinMaterial);
    cabin.position.set(0, 1.4, -0.3);
    cabin.castShadow = true;
    carGroup.add(cabin);

    // Wheels
    const wheelGeometry = new THREE.CylinderGeometry(0.5, 0.5, 0.4, 16);
    const wheelMaterial = new THREE.MeshPhongMaterial({
      color: 0x222222,
      emissive: 0x000000,
      shininess: 30,
    });

    const wheelPositions = [
      [-0.8, 0.5, 1],
      [0.8, 0.5, 1],
      [-0.8, 0.5, -1],
      [0.8, 0.5, -1],
    ];

    wheelPositions.forEach((pos) => {
      const wheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(pos[0], pos[1], pos[2]);
      wheel.castShadow = true;
      carGroup.add(wheel);
    });

    // Windows (transparent)
    const windowGeometry = new THREE.PlaneGeometry(1.4, 0.6);
    const windowMaterial = new THREE.MeshPhongMaterial({
      color: 0x4488ff,
      emissive: 0x001155,
      transparent: true,
      opacity: 0.6,
      shininess: 120,
    });

    const window1 = new THREE.Mesh(windowGeometry, windowMaterial);
    window1.position.set(0, 1.6, 0.3);
    carGroup.add(window1);

    const window2 = new THREE.Mesh(windowGeometry, windowMaterial);
    window2.position.set(0, 1.6, -0.8);
    carGroup.add(window2);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 10, 10);
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    const pointLight = new THREE.PointLight(0xff0000, 0.5, 50);
    pointLight.position.set(0, 2, 0);
    scene.add(pointLight);

    // Animation loop
    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      // Rotate wheels based on car movement
      carGroup.children.forEach((child, idx) => {
        if (idx >= 3 && idx <= 6) {
          // Wheels
          child.rotation.x += 0.02;
        }
      });

      // Slight bobbing animation
      const bounce = Math.sin(Date.now() * 0.003) * 0.1;
      carGroup.position.y = bounce;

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

  // Update car position based on scroll
  useEffect(() => {
    if (!carRef.current) return;

    // Move car horizontally and vertically based on scroll
    const maxDistance = 20;
    const moveX = (scrollProgress - 0.5) * maxDistance * 2;
    const moveZ = scrollProgress * 15;

    carRef.current.position.x = moveX;
    carRef.current.position.z = -moveZ;

    // Tilt car slightly based on direction
    const tiltAngle = (scrollProgress - 0.5) * 0.3;
    carRef.current.rotation.z = tiltAngle;
  }, [scrollProgress]);

  return (
    <div
      ref={containerRef}
      className="w-full h-screen flex items-center justify-center bg-gradient-to-b from-slate-900 via-blue-900 to-slate-950"
    />
  );
}
